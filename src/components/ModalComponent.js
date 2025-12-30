export class ModalComponent {
  constructor(titleText = "") {
    this.overlay = document.createElement("div")
    this.overlay.className = "modalOverlay"

    this.modal = document.createElement("div")
    this.modal.className = "modal"

    this.header = document.createElement("div")
    this.header.className = "modalHeader"

    this.title = document.createElement("div")
    this.title.className = "modalTitle"
    this.title.textContent = titleText

    this.body = document.createElement("div")
    this.body.className = "modalBody"

    this.header.append(this.title)
    this.modal.append(this.header, this.body)
    this.overlay.append(this.modal)

    this.overlay.addEventListener("click", e => {
      if (e.target === this.overlay) this.close()
    })
  }

  open() {
    document.body.append(this.overlay)
  }

  close() {
    this.overlay.remove()
  }
}
