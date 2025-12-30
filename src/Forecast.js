import { PanelComponent } from "./components/PanelComponent.js"
import { TextComponent } from "./components/TextComponent.js"

export class Forecast {
  constructor() {
    const panel = new PanelComponent("Прогноз на 3 дня")
    this.root = panel.root

    this.slot = document.createElement("div")
    panel.body.append(this.slot)
  }

  renderEmpty() {
    this.slot.replaceChildren()
    const t = new TextComponent("Выберите локацию, чтобы увидеть прогноз.", "textMuted")
    this.slot.append(t.el)
  }
}
