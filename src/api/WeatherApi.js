import { HttpClient } from "./HttpClient.js"

export class WeatherApi {
  constructor() {
    this.http = new HttpClient()
    this.base = "https://api.open-meteo.com/v1/forecast"
  }

  async getForecast(latitude, longitude) {
    const url =
      `${this.base}?latitude=${encodeURIComponent(latitude)}&longitude=${encodeURIComponent(longitude)}` +
      `&daily=weathercode,temperature_2m_max,temperature_2m_min` +
      `&timezone=auto`
    const data = await this.http.getJson(url)
    return this.normalizeDays(data)
  }

  normalizeDays(data) {
    const daily = data && data.daily ? data.daily : null
    const t = daily && Array.isArray(daily.time) ? daily.time : []
    const max = daily && Array.isArray(daily.temperature_2m_max) ? daily.temperature_2m_max : []
    const min = daily && Array.isArray(daily.temperature_2m_min) ? daily.temperature_2m_min : []
    const code = daily && Array.isArray(daily.weathercode) ? daily.weathercode : []

    const days = []
    for (let i = 0; i < 8; i += 1) {
      if (!t[i]) break
      days.push({
        date: t[i],
        tempMax: this.toNum(max[i]),
        tempMin: this.toNum(min[i]),
        code: typeof code[i] === "number" ? code[i] : null,
        desc: this.codeToText(code[i])
      })
    }
    return { days }
  }

  toNum(v) {
    const n = Number(v)
    if (Number.isFinite(n)) return n
    return null
  }

  codeToText(code) {
    const c = Number(code)
    if (!Number.isFinite(c)) return "Нет данных"
    switch (c) {
      case 0:
        return "Ясно"
      case 1:
      case 2:
        return "Переменная облачность"
      case 3:
        return "Пасмурно"
      case 45:
      case 48:
        return "Туман"
      case 51:
      case 53:
      case 55:
        return "Морось"
      case 61:
      case 63:
      case 65:
        return "Дождь"
      case 71:
      case 73:
      case 75:
        return "Снег"
      case 80:
      case 81:
      case 82:
        return "Ливень"
      case 95:
        return "Гроза"
      case 96:
      case 99:
        return "Гроза с градом"
      default:
        return "Осадки"
    }
  }

  dayTitle(dateStr, idx) {
    if (idx === 0) return "Сегодня"
    if (idx === 1) return "Завтра"
    try {
      const d = new Date(dateStr)
      const f = new Intl.DateTimeFormat("ru-RU", { weekday: "long", day: "2-digit", month: "2-digit" })
      const s = f.format(d)
      return s.charAt(0).toUpperCase() + s.slice(1)
    } catch {
      return dateStr
    }
  }
}
