export class ButtonComponent {
  constructor(text, className = "", onClick = null, active = true) {
    this.el = document.createElement("button")
    this.el.textContent = text
    this.el.className = `btn ${className}`.trim()
    if (onClick) this.el.addEventListener("click", onClick)
    if (!active) this.el.disabled = true
  }
}
