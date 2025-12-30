import { HttpClient } from "./HttpClient.js"

export class CitiesApi {
  constructor() {
    this.http = new HttpClient()
    this.base = "https://geocoding-api.open-meteo.com/v1/search"
  }

  async search(query, count = 8) {
    const q = String(query || "").trim()
    if (q.length < 2) return []
    const url = `${this.base}?name=${encodeURIComponent(q)}&count=${count}&language=ru&format=json`
    const data = await this.http.getJson(url)
    const results = Array.isArray(data.results) ? data.results : []
    return results.map(r => ({
      name: r.name,
      country: r.country,
      admin1: r.admin1 || "",
      latitude: r.latitude,
      longitude: r.longitude
    }))
  }

  label(city) {
    const parts = []
    if (city.admin1) parts.push(city.admin1)
    if (city.country) parts.push(city.country)
    return parts.join(", ")
  }
}
