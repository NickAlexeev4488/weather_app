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

    const hint = new TextComponent("Можно добавить минимум два дополнительных города и переключаться между локациями.", "textMuted")

    panel.body.append(this.list, hint.el)
  }

  render(locations, activeId) {
    this.list.replaceChildren()
    locations.forEach(loc => {
      const item = document.createElement("div")
      item.className = "locationItem" + (loc.id === activeId ? " locationItemActive" : "")

      const left = document.createElement("div")
      left.style.display = "flex"
      left.style.flexDirection = "column"
      left.style.gap = "2px"
      left.style.minWidth = "0"

      const name = document.createElement("div")
      name.style.fontWeight = "900"
      name.style.fontSize = "14px"
      name.style.whiteSpace = "nowrap"
      name.style.overflow = "hidden"
      name.style.textOverflow = "ellipsis"
      name.textContent = loc.title

      const sub = document.createElement("div")
      sub.className = "textMuted"
      sub.style.whiteSpace = "nowrap"
      sub.style.overflow = "hidden"
      sub.style.textOverflow = "ellipsis"
      sub.textContent = loc.subtitle || ""

      left.append(name, sub)

      const right = document.createElement("div")

      if (loc.kind === "city") {
        const rm = new ButtonComponent("Удалить", "btnSmall", e => {
          e.stopPropagation()
          this.onRemove(loc.id)
        })
        right.append(rm.el)
      }

      item.append(left, right)
      item.addEventListener("click", () => this.onSelect(loc.id))
      this.list.append(item)
    })
  }
}
