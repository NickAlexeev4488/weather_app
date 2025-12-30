export class Storage {
  constructor(key) {
    this.key = key
  }

  load() {
    try {
      const raw = localStorage.getItem(this.key)
      if (!raw) return null
      const data = JSON.parse(raw)
      if (!data || typeof data !== "object") return null
      return data
    } catch {
      return null
    }
  }

  save(data) {
    try {
      localStorage.setItem(this.key, JSON.stringify(data))
    } catch {
      return
    }
  }

  clear() {
    try {
      localStorage.removeItem(this.key)
    } catch {
      return
    }
  }
}
