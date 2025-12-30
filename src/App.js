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
      onRefresh: () => this.refresh(),
      onAddCity: () => this.openAddCityModal()
    })

    this.locations = new Location({
      onSelect: id => this.onSelectLocation(id),
      onRemove: id => this.onRemoveCity(id)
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
    this.render()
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
      this.render()
      await this.loadForecastByActive()
    } catch {
      const modal = new CityFormModal({
        title: "Выберите город",
        primaryActionText: "Сохранить",
        onSubmitCity: async city => {
          const loc = this.makeCityLocation(city)
          this.state.locations = [loc]
          this.state.activeId = loc.id
          this.render()
          await this.loadForecastByActive()
        },
        onClose: () => {}
      })
      modal.open()
    }
  }

  render() {
    this.locations.render(this.state.locations, this.state.activeId)
    if (!this.state.activeId) this.forecast.renderEmpty()
  }

  makeCityLocation(city) {
    return {
      id: `city_${Date.now().toString(16)}_${Math.random().toString(16).slice(2)}`,
      kind: "city",
      title: String(city.name),
      subtitle: this.citiesApi.label(city),
      latitude: Number(city.latitude),
      longitude: Number(city.longitude)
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

  refresh() {
    this.loadForecastByActive()
  }

  onSelectLocation(id) {
    if (!this.state.locations.some(l => l.id === id)) return
    this.state.activeId = id
    this.render()
    this.loadForecastByActive()
  }

  onRemoveCity(id) {
    const loc = this.state.locations.find(l => l.id === id) || null
    if (!loc || loc.kind !== "city") return

    const next = this.state.locations.filter(l => l.id !== id)
    this.state.locations = next

    if (this.state.activeId === id) {
      this.state.activeId = next.length ? next[0].id : null
    }

    this.render()
    if (this.state.activeId) this.loadForecastByActive()
  }

  isDuplicateCity(city) {
    const n = String(city.name || "").toLowerCase()
    const c = String(city.country || "").toLowerCase()
    return this.state.locations.some(l => {
      if (l.kind !== "city") return false
      const ln = String(l.title || "").toLowerCase()
      const ls = String(l.subtitle || "").toLowerCase()
      const okName = ln === n
      const okCountry = c ? ls.includes(c) : true
      return okName && okCountry
    })
  }

  openAddCityModal() {
    const modal = new CityFormModal({
      title: "Добавить город",
      primaryActionText: "Добавить",
      onSubmitCity: async city => {
        if (this.isDuplicateCity(city)) {
          throw new Error("dup")
        }
        const loc = this.makeCityLocation(city)
        this.state.locations = [...this.state.locations, loc]
        this.state.activeId = loc.id
        this.render()
        await this.loadForecastByActive()
      },
      onClose: () => {}
    })
    modal.open()
  }
}
