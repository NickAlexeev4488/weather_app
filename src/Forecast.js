export class Forecast {
  constructor() {
    this.root = document.createElement("section")
    this.root.className = "panel"

    const header = document.createElement("div")
    header.className = "panelHeader"

    const title = document.createElement("div")
    title.className = "panelTitle"
    title.textContent = "Прогноз на 3 дня"

    header.append(title)

    const body = document.createElement("div")
    body.className = "panelBody"

    this.slot = document.createElement("div")
    body.append(this.slot)

    this.root.append(header, body)
  }

  renderEmpty() {
    this.slot.replaceChildren()
    const t = document.createElement("div")
    t.className = "textMuted"
    t.textContent = "Выберите локацию, чтобы увидеть прогноз."
    this.slot.append(t)
  }
}
