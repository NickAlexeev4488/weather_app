import { PanelComponent } from "./components/PanelComponent.js"
import { ButtonComponent } from "./components/ButtonComponent.js"
import { TextComponent } from "./components/TextComponent.js"
import { ListComponent } from "./components/ListComponent.js"

export class Location {
  constructor({ onSelect, onRemove }) {
    this.onSelect = onSelect
    this.onRemove = onRemove

    const panel = new PanelComponent("Локации")
    this.root = panel.root

    const list = new ListComponent()
    this.list = list.el

    const hint = new TextComponent("Добавьте города и переключайтесь между ними.", "textMuted")

    panel.body.append(this.list, hint.el)
  }

  render(locations, activeId) {
    this.list.replaceChildren()
    locations.forEach(loc => {
      const item = document.createElement("div")
      item.className = "locationItem" + (loc.id === activeId ? " locationItemActive" : "")

      const name = document.createElement("div")
      name.textContent = loc.title

      const right = document.createElement("div")
      if (loc.kind === "city") {
        const rm = new ButtonComponent("Удалить", "btnSmall", e => {
          e.stopPropagation()
          this.onRemove(loc.id)
        })
        right.append(rm.el)
      }

      item.append(name, right)
      item.addEventListener("click", () => this.onSelect(loc.id))
      this.list.append(item)
    })
  }
}
