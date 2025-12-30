export class Layout {
  constructor({ onRefresh, onAddCity }) {
    this.root = document.createElement("div")
    this.root.className = "container"

    const header = document.createElement("div")
    header.className = "header"

    const title = document.createElement("div")
    title.className = "title"
    title.textContent = "Прогноз погоды"

    const actions = document.createElement("div")
    actions.className = "actions"

    this.refreshBtn = document.createElement("button")
    this.refreshBtn.className = "btn"
    this.refreshBtn.textContent = "Обновить"
    this.refreshBtn.addEventListener("click", onRefresh)

    this.addBtn = document.createElement("button")
    this.addBtn.className = "btn"
    this.addBtn.textContent = "Добавить город"
    this.addBtn.addEventListener("click", onAddCity)

    actions.append(this.refreshBtn, this.addBtn)
    header.append(title, actions)

    const mainGrid = document.createElement("div")
    mainGrid.className = "mainGrid"

    this.leftCol = document.createElement("div")
    this.rightCol = document.createElement("div")

    mainGrid.append(this.leftCol, this.rightCol)
    this.root.append(header, mainGrid)
  }
}
