import { State } from "./State.js"
import { Layout } from "./Layout.js"
import { Location } from "./Location.js"
import { Forecast } from "./Forecast.js"

export class App {
  constructor(mountEl) {
    this.mountEl = mountEl
    this.state = new State()

    this.layout = new Layout({
      onRefresh: () => {},
      onAddCity: () => {}
    })

    this.locations = new Location({
      onSelect: () => {},
      onRemove: () => {}
    })

    this.forecast = new Forecast()
  }

  start() {
    this.mountEl.replaceChildren(this.layout.root)
    this.layout.leftCol.append(this.locations.root)
    this.layout.rightCol.append(this.forecast.root)

    this.locations.render(this.state.locations, this.state.activeId)
    this.forecast.renderEmpty()
  }
}
