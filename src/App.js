import { State } from "./State.js"
import { Layout } from "./Layout.js"
import { Location } from "./Location.js"
import { Forecast } from "./Forecast.js"
import { WeatherApi } from "./api/WeatherApi.js"
import { CityFormModal } from "./CityFormModal.js"
import { CitiesApi } from "./api/CitiesApi.js"
import { Geolocation } from "./Geolocation.js"

export class App {
  constructor(mountEl) {
    this.mountEl = mountEl
    this.state = new State()
    this.weatherApi = new WeatherApi()
    this.citiesApi = new CitiesApi()
    this.geo = new Geolocation()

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

    this.bootstrap()
  }

  async bootstrap() {
    this.locations.render(this.state.locations, this.state.activeId)
    this.forecast.renderEmpty()

    try {
      const coords = await this.geo.getCurrentCoords()
      const geoLoc = {
        id: `geo_${Date.now().toString(16)}`,
        kind: "geo",
        title: "Текущее местоположение",
        subtitle: "",
        latitude: coords.latitude,
        longitude: coords.longitude
      }
      this.state.locations = [geoLoc]
      this.state.activeId = geoLoc.id
      this.locations.render(this.state.locations, this.state.activeId)
      await this.loadForecastByActive()
    } catch {
      const modal = new CityFormModal({
        title: "Выберите город",
        primaryActionText: "Сохранить",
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
          await this.loadForecastByActive()
        },
        onClose: () => {}
      })
      modal.open()
    }
  }

  async loadForecastByActive() {
    const active = this.state.locations.find(l => l.id === this.state.activeId) || null
    if (!active) {
      this.forecast.renderEmpty()
      return
    }
    this.forecast.renderLoading()
    try {
      const f = await this.weatherApi.getForecast(active.latitude, active.longitude)
      this.forecast.renderForecast(f)
    } catch {
      this.forecast.renderError("Не удалось получить прогноз. Проверьте соединение и попробуйте ещё раз.")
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
        await this.loadForecastByActive()
      },
      onClose: () => {}
    })
    modal.open()
  }
}
