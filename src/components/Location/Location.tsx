"use client"
import {Map} from "leaflet"
import { MapContainer, TileLayer } from "react-leaflet"
import "leaflet/dist/leaflet.css"
import { Transition } from "../Transition"
import { MarkerHouse } from "./MarkerHouse"

export function Location() {
const colombiaBounds: [[number, number], [number, number]] = [
  [13.5, -81.8],  // Norte - Oeste
  [-4.5, -66.8], // Sur - Este
]

const centerMarker = (
  position: { lat: number; lng: number },
  fnMap: Map
) => {
  fnMap.setView([position.lat, position.lng], fnMap.getZoom())
}



  return (
    <Transition className="px-4 py-8 md:py-44 md:px-36">
      <h4 className="text-center text-secondary" id="locationn">
        Localización
      </h4>

      <h2 className="max-w-2xl mx-auto my-4 mb-8 text-3xl font-semibold text-center">
        Disponibles en toda Colombia, con la comunidad de propiedades más grande 2025
      </h2>

      <MapContainer
        bounds={colombiaBounds}
        className="h-[700px] rounded-xl"
        scrollWheelZoom={false}
        maxBounds={colombiaBounds}
        maxBoundsViscosity={1}
        minZoom={6}
      >
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution="&copy; OpenStreetMap contributors"
        />
        <MarkerHouse selectMarker={centerMarker}/>
      </MapContainer>
    </Transition>
  )
}
