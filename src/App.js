import { State } from "./State.js"
import { Layout } from "./Layout.js"
import { Location } from "./Location.js"
import { Forecast } from "./Forecast.js"
import { WeatherApi } from "./api/WeatherApi.js"
import { CityFormModal } from "./CityFormModal.js"
import { CitiesApi } from "./api/CitiesApi.js"

export class App {
  constructor(mountEl) {
    this.mountEl = mountEl
    this.state = new State()
    this.weatherApi = new WeatherApi()
    this.citiesApi = new CitiesApi()

    this.layout = new Layout({
      onRefresh: () => {},
      onAddCity: () => this.openAddCityModal()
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
    } catch {
      this.forecast.renderError("Не удалось получить прогноз.")
    }
  }

  openAddCityModal() {
    const modal = new CityFormModal({
      title: "Добавить город",
      primaryActionText: "Добавить",
      onSubmitCity: async city => {
        const loc = {
          id: `city_${Date.now().toString(16)}`,
          kind: "city",
          title: String(city.name),
          subtitle: this.citiesApi.label(city),
          latitude: Number(city.latitude),
          longitude: Number(city.longitude)
        }
        this.state.locations = [loc]
        this.state.activeId = loc.id
        this.locations.render(this.state.locations, this.state.activeId)
        await this.loadForecastForFirst()
      },
      onClose: () => {}
    })
    modal.open()
  }
}
