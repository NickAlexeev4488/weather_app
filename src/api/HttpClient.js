export class HttpClient {
  async getJson(url) {
    const res = await fetch(url)
    if (!res.ok) {
      const text = await res.text().catch(() => "")
      const err = new Error(`HTTP ${res.status}`)
      err.details = text
      throw err
    }
    return res.json()
  }
}
