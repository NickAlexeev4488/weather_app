import { ButtonComponent } from "./components/ButtonComponent.js"

export class Layout {
  constructor({ onRefresh, onAddCity, onReset }) {
    this.root = document.createElement("div")
    this.root.className = "container"

    const header = document.createElement("div")
    header.className = "header"

    const title = document.createElement("div")
    title.className = "title"
    title.textContent = "Прогноз погоды"

    const actions = document.createElement("div")
    actions.className = "actions"

    const refresh = new ButtonComponent("Обновить", "", onRefresh, true)
    const add = new ButtonComponent("Добавить город", "", onAddCity, true)
    const reset = new ButtonComponent("Сбросить", "", onReset, true)
    this.resetBtn = reset.el
    
    this.refreshBtn = refresh.el
    this.addBtn = add.el

    actions.append(this.refreshBtn, this.addBtn, this.resetBtn)
    header.append(title, actions)

    const mainGrid = document.createElement("div")
    mainGrid.className = "mainGrid"

    this.leftCol = document.createElement("div")
    this.rightCol = document.createElement("div")

    mainGrid.append(this.leftCol, this.rightCol)
    this.root.append(header, mainGrid)
  }
}
