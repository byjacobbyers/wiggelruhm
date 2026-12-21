/** TTF only — Satori rejects WOFF2. Cache buffers across requests (warm isolates on Edge). */
const ogFont = (url: string) =>
  fetch(url).then((r) => {
    if (!r.ok) throw new Error(`Font fetch ${r.status}`)
    return r.arrayBuffer()
  })

/** Site body + wordmark font (matches --font-sans / Merriweather Sans). */
const merriweatherSans = (file: string) =>
  ogFont(
    `https://raw.githubusercontent.com/SorkinType/Merriweather-Sans/master/fonts/ttf/${file}`
  )

let fontsPromise: Promise<[ArrayBuffer, ArrayBuffer]> | null = null

export async function loadOgFonts(): Promise<
  Array<{ name: string; data: ArrayBuffer; style: 'normal'; weight: 400 | 700 }>
> {
  if (!fontsPromise) {
    fontsPromise = Promise.all([
      merriweatherSans('MerriweatherSans-Regular.ttf'),
      merriweatherSans('MerriweatherSans-Bold.ttf'),
    ])
  }
  try {
    const [regular, bold] = await fontsPromise
    return [
      { name: 'Merriweather Sans', data: regular, style: 'normal', weight: 400 },
      { name: 'Merriweather Sans', data: bold, style: 'normal', weight: 700 },
    ]
  } catch (error) {
    // Reset so the next request retries, and fall back to Satori's default.
    fontsPromise = null
    console.error('OG fonts failed to load:', error)
    return []
  }
}
