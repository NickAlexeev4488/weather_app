import { PanelComponent } from "./components/PanelComponent.js"
import { TextComponent } from "./components/TextComponent.js"
import { SpinnerComponent } from "./components/SpinnerComponent.js"
import { WeatherApi } from "./api/WeatherApi.js"

export class Forecast {
  constructor() {
    this.api = new WeatherApi()

    const panel = new PanelComponent("Прогноз на неделю")
    this.root = panel.root

    this.slot = document.createElement("div")
    panel.body.append(this.slot)
  }

  renderLoading() {
    this.slot.replaceChildren()
    const sp = new SpinnerComponent("Загрузка")
    this.slot.append(sp.el)
  }

  renderError(message) {
    this.slot.replaceChildren()
    const e = new TextComponent(message || "Ошибка загрузки", "errorText")
    this.slot.append(e.el)
  }

  renderEmpty() {
    this.slot.replaceChildren()
    const t = new TextComponent("Выберите локацию, чтобы увидеть прогноз.", "textMuted")
    this.slot.append(t.el)
  }

  renderForecast(forecast) {
    this.slot.replaceChildren()
    if (!forecast || !forecast.days || forecast.days.length === 0) {
      this.renderEmpty()
      return
    }

    const grid = document.createElement("div")
    grid.className = "forecastGrid"

    forecast.days.forEach((d, idx) => {
      const card = document.createElement("div")
      card.className = "dayCard"

      const title = document.createElement("div")
      title.className = "dayTitle"
      title.textContent = this.api.dayTitle(d.date, idx)

      const desc = document.createElement("div")
      desc.className = "dayDesc"
      desc.textContent = d.desc || "Нет данных"

      const row = document.createElement("div")
      row.className = "tempRow"

      const max = document.createElement("div")
      max.className = "tempMax"
      max.textContent = this.formatTemp(d.tempMax)

      const min = document.createElement("div")
      min.className = "tempMin"
      min.textContent = `Мин: ${this.formatTemp(d.tempMin)}`

      row.append(max, min)
      card.append(title, desc, row)
      grid.append(card)
    })

    this.slot.append(grid)
  }

  formatTemp(v) {
    if (typeof v !== "number") return "—"
    return `${Math.round(v)}°`
  }
}
