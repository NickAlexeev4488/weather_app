export class Location {
  constructor({ onSelect, onRemove }) {
    this.onSelect = onSelect
    this.onRemove = onRemove

    this.root = document.createElement("section")
    this.root.className = "panel"

    const header = document.createElement("div")
    header.className = "panelHeader"

    const title = document.createElement("div")
    title.className = "panelTitle"
    title.textContent = "Локации"

    header.append(title)

    const body = document.createElement("div")
    body.className = "panelBody"

    this.list = document.createElement("div")
    this.list.className = "list"

    const hint = document.createElement("div")
    hint.className = "textMuted"
    hint.textContent = "Добавьте города и переключайтесь между ними."

    body.append(this.list, hint)
    this.root.append(header, body)
  }

  render(locations, activeId) {
    this.list.replaceChildren()
    locations.forEach(loc => {
      const item = document.createElement("div")
      item.className = "locationItem" + (loc.id === activeId ? " locationItemActive" : "")
      item.textContent = loc.title
      item.addEventListener("click", () => this.onSelect(loc.id))
      this.list.append(item)
    })
  }
}
