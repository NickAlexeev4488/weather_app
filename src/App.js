import { State } from "./State.js"
import { Layout } from "./Layout.js"
import { Location } from "./Location.js"
import { Forecast } from "./Forecast.js"
import { WeatherApi } from "./api/WeatherApi.js"

export class App {
  constructor(mountEl) {
    this.mountEl = mountEl
    this.state = new State()
    this.weatherApi = new WeatherApi()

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

    this.state.locations = [
      {
        id: "test",
        kind: "city",
        title: "Тестовая локация",
        subtitle: "",
        latitude: 59.9386,
        longitude: 30.3141
      }
    ]
    this.state.activeId = "test"

    this.locations.render(this.state.locations, this.state.activeId)
    this.loadForecastForFirst()
  }

  async loadForecastForFirst() {
    this.forecast.renderLoading()
    try {
      const loc = this.state.locations[0]
      const f = await this.weatherApi.getForecast(loc.latitude, loc.longitude)
      this.forecast.renderForecast(f)

      console.log(this.forecast);
      
    } catch (e) {
      console.log(this.forecast);
      const msg = e && e.message ? e.message : "Unknown error"
      const details = e && e.details ? String(e.details).slice(0, 180) : ""
      const text = details ? `${msg}. ${details}` : msg
      this.forecast.renderError(text)
    }
  }
}
