import type { Store } from "@/types/store";
export default function StoreCard({store,index,onMap}:{store:Store;index:number;onMap:()=>void}) {
 const directions=store.latitude!==null&&store.longitude!==null?`https://www.google.com/maps/dir/?api=1&destination=${store.latitude},${store.longitude}`:`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(store.postcode)}`;
 return <article className="store-card">
  <div className="card-top"><span className="store-number">{String(index+1).padStart(2,"0")}</span><span className="category-pill"><i/> {store.category}</span></div>
  <h3>{store.name}</h3>
  <div className="store-meta"><span className="meta-icon">⌖</span><div><strong>{store.postcode}</strong>{store.address&&<span>{store.address}</span>}</div></div>
  {store.phone&&<div className="store-meta"><span className="meta-icon">⌕</span><a href={`tel:${store.phone}`}>{store.phone}</a></div>}
  {store.openingHours&&<div className="store-meta"><span className="meta-icon">◷</span><span>{store.openingHours}</span></div>}
  <div className="card-actions"><button className="map-button" onClick={onMap}>◎ <span>View on map</span></button><a href={directions} target="_blank" rel="noreferrer" className="directions-button">Directions ↗</a>{store.phone&&<a className="call-button" href={`tel:${store.phone}`} aria-label={`Call ${store.name}`}>☎</a>}</div>
 </article>
}
