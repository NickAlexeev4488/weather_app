export class SpinnerComponent {
  constructor(text = "Загрузка") {
    this.el = document.createElement("div")
    this.el.className = "badge"

    const sp = document.createElement("div")
    sp.className = "spinner"

    const t = document.createElement("span")
    t.textContent = text

    this.el.append(sp, t)
  }
}
