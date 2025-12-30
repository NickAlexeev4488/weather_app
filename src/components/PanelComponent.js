export class PanelComponent {
  constructor(titleText = "") {
    this.root = document.createElement("section")
    this.root.className = "panel"

    this.header = document.createElement("div")
    this.header.className = "panelHeader"

    this.title = document.createElement("div")
    this.title.className = "panelTitle"
    this.title.textContent = titleText

    this.right = document.createElement("div")
    this.right.className = "actions"

    this.body = document.createElement("div")
    this.body.className = "panelBody"

    this.header.append(this.title, this.right)
    this.root.append(this.header, this.body)
  }
}
