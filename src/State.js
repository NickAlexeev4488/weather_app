export class State {
  constructor() {
    this.locations = []
    this.activeId = null
    this.forecast = null
    this.ui = {
      loading: false,
      error: null
    }
  }
}
