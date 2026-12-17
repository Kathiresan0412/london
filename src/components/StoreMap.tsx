"use client";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import L from "leaflet";
import { useEffect } from "react";
import type { Store } from "@/types/store";
import "leaflet/dist/leaflet.css";
const icon = L.divIcon({className:"",html:'<div class="map-pin"><span>⌂</span></div>',iconSize:[38,46],iconAnchor:[19,42],popupAnchor:[0,-39]});
function MapUpdater({center,selected}:{center:[number,number];selected:Store|null}) {
 const map=useMap();
 useEffect(()=>{if(selected?.latitude && selected.longitude) map.flyTo([selected.latitude,selected.longitude],14,{duration:.7}); else map.flyTo(center,selected?12:6,{duration:.7});},[center,map,selected]);
 return null;
}
export default function StoreMap({stores,selectedId,center}:{stores:Store[];selectedId:number|null;center:[number,number]}) {
 const located=stores.filter((s)=>typeof s.latitude==="number"&&typeof s.longitude==="number"&&Number.isFinite(s.latitude)&&Number.isFinite(s.longitude));
 const selected=stores.find(s=>s.id===selectedId)??null;
 return <MapContainer center={center} zoom={6} scrollWheelZoom={false} className="map-canvas">
   <TileLayer attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>' url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"/>
   <MapUpdater center={center} selected={selected}/>
   {located.map(store=><Marker key={store.id} position={[store.latitude!,store.longitude!]} icon={icon}>
    <Popup><div className="map-popup"><strong>{store.name}</strong><span>{store.postcode}</span>{store.phone&&<a href={`tel:${store.phone}`}>{store.phone}</a>}<a target="_blank" rel="noreferrer" href={`https://www.google.com/maps/dir/?api=1&destination=${store.latitude},${store.longitude}`}>Get directions ↗</a></div></Popup>
   </Marker>)}
 </MapContainer>
}
