export class InputComponent {
  constructor(placeholder = "", value = "") {
    this.el = document.createElement("input")
    this.el.type = "text"
    this.el.className = "input"
    this.el.placeholder = placeholder
    this.el.value = value
  }
}
