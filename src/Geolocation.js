export class Geolocation {
  getCurrentCoords(options = {}) {
    return new Promise((resolve, reject) => {
      if (!navigator.geolocation) {
        reject(new Error("Geolocation not supported"))
        return
      }
      navigator.geolocation.getCurrentPosition(
        pos => {
          resolve({
            latitude: pos.coords.latitude,
            longitude: pos.coords.longitude
          })
        },
        err => {
          const e = new Error(err.message || "Geolocation denied")
          e.code = err.code
          reject(e)
        },
        {
          enableHighAccuracy: true,
          timeout: 8000,
          maximumAge: 0,
          ...options
        }
      )
    })
  }
}
