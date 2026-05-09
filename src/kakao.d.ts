declare namespace kakao {
  namespace maps {
    function load(callback: () => void): void

    class LatLng {
      constructor(lat: number, lng: number)
      getLat(): number
      getLng(): number
    }

    class Map {
      constructor(container: HTMLElement, options: MapOptions)
      setCenter(latlng: LatLng): void
      getCenter(): LatLng
      panTo(latlng: LatLng): void
      setLevel(level: number): void
      getLevel(): number
      addControl(control: unknown, position: ControlPosition): void
    }

    interface MapOptions {
      center: LatLng
      level: number
    }

    class CustomOverlay {
      constructor(options: CustomOverlayOptions)
      setMap(map: Map | null): void
      setPosition(latlng: LatLng): void
    }

    interface CustomOverlayOptions {
      position: LatLng
      content: HTMLElement | string
      xAnchor?: number
      yAnchor?: number
      zIndex?: number
    }

    class Circle {
      constructor(options: CircleOptions)
      setMap(map: Map | null): void
    }

    interface CircleOptions {
      center: LatLng
      radius: number
      strokeWeight?: number
      strokeColor?: string
      strokeOpacity?: number
      fillColor?: string
      fillOpacity?: number
      map?: Map
    }

    const ControlPosition: {
      TOPRIGHT: ControlPosition
      BOTTOMRIGHT: ControlPosition
    }
    type ControlPosition = number

    class ZoomControl {}
  }
}
