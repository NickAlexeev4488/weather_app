export class TextComponent {
  constructor(text, className) {
    this.el = document.createElement("div")
    this.el.className = className
    this.el.textContent = text
  }
}
