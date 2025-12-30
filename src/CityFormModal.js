import { ModalComponent } from "./components/ModalComponent.js"
import { InputComponent } from "./components/InputComponent.js"
import { ButtonComponent } from "./components/ButtonComponent.js"
import { TextComponent } from "./components/TextComponent.js"
import { CitiesApi } from "./api/CitiesApi.js"

export class CityFormModal {
  constructor({ title, primaryActionText, onSubmitCity, onClose }) {
    this.api = new CitiesApi()
    this.onSubmitCity = onSubmitCity
    this.onClose = onClose

    this.modal = new ModalComponent(title)

    this.wrap = document.createElement("div")

    const hint = new TextComponent("Начните вводить название, затем выберите город из списка.", "textMuted")

    this.suggestWrap = document.createElement("div")
    this.suggestWrap.className = "suggestWrap"

    const input = new InputComponent("Город", "")
    this.input = input.el

    this.suggestList = document.createElement("div")
    this.suggestList.className = "suggestList"
    this.suggestList.style.display = "none"

    this.errorSlot = document.createElement("div")

    this.suggestWrap.append(this.input, this.suggestList)

    this.footer = document.createElement("div")
    this.footer.className = "footerRow"

    const cancel = new ButtonComponent("Отмена", "btnGhost", () => this.close())
    this.cancelBtn = cancel.el

    const ok = new ButtonComponent(primaryActionText, "btnPrimary", async () => {
      await this.trySubmit()
    })
    this.okBtn = ok.el

    this.footer.append(this.cancelBtn, this.okBtn)
    this.wrap.append(hint.el, this.suggestWrap, this.errorSlot, this.footer)
    this.modal.body.append(this.wrap)

    this.lastQuery = ""
    this.items = []
    this.selected = null
    this.timer = null

    this.input.addEventListener("input", () => {
      const q = String(this.input.value || "").trim()
      this.selected = null
      this.setError("")
      if (this.timer) clearTimeout(this.timer)
      this.timer = setTimeout(async () => {
        await this.loadSuggest(q)
      }, 250)
    })

    this.input.addEventListener("keydown", async e => {
      if (e.key === "Enter") {
        e.preventDefault()
        await this.trySubmit()
      }
      if (e.key === "Escape") {
        e.preventDefault()
        this.close()
      }
    })
  }

  open() {
    this.modal.open()
    setTimeout(() => this.input.focus(), 0)
  }

  close() {
    this.modal.close()
    if (this.onClose) this.onClose()
  }

  async loadSuggest(q) {
    const query = String(q || "").trim()
    this.lastQuery = query
    if (query.length < 2) {
      this.items = []
      this.renderSuggest([])
      return
    }
    try {
      const res = await this.api.search(query, 8)
      if (this.lastQuery !== query) return
      this.items = res
      this.renderSuggest(res)
    } catch {
      this.items = []
      this.renderSuggest([])
    }
  }

  renderSuggest(cities) {
    this.suggestList.replaceChildren()
    if (!cities || cities.length === 0) {
      this.suggestList.style.display = "none"
      return
    }
    this.suggestList.style.display = "block"

    cities.forEach(city => {
      const it = document.createElement("div")
      it.className = "suggestItem"

      const name = document.createElement("div")
      name.style.fontWeight = "800"
      name.textContent = city.name

      const sub = new TextComponent(this.api.label(city), "textMuted")

      it.append(name, sub.el)
      it.addEventListener("click", () => {
        this.selected = city
        this.input.value = `${city.name}`
        this.suggestList.style.display = "none"
        this.setError("")
      })

      this.suggestList.append(it)
    })
  }

  setError(msg) {
    this.errorSlot.replaceChildren()
    if (!msg) return
    const e = new TextComponent(msg, "errorText")
    this.errorSlot.append(e.el)
  }

  async trySubmit() {
    const q = String(this.input.value || "").trim()
    if (!q) {
      this.setError("Введите название города.")
      return
    }

    if (!this.selected) {
      const match = this.items.find(c => String(c.name).toLowerCase() === q.toLowerCase())
      if (match) this.selected = match
    }

    if (!this.selected) {
      this.setError("Выберите существующий город из списка.")
      return
    }

    this.okBtn.disabled = true
    try {
      await this.onSubmitCity(this.selected)
      this.modal.close()
      if (this.onClose) this.onClose()
    } catch {
      this.setError("Не удалось добавить город.")
    } finally {
      this.okBtn.disabled = false
    }
  }
}
