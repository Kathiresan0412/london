"use client";
import dynamic from "next/dynamic";
import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import Header from "@/components/Header";
import FixedHolidayDecor from "@/components/FixedHolidayDecor";
import PostcodeSearch from "@/components/PostcodeSearch";
import StoreList from "@/components/StoreList";
import { stores as sourceStores } from "@/lib/stores";
import { normalizePostcode } from "@/lib/postcode";
import { distanceInKm } from "@/lib/distance";
import type { Store } from "@/types/store";
const StoreMap=dynamic(()=>import("@/components/StoreMap"),{ssr:false,loading:()=> <div className="map-loading"><span className="spinner"/>Loading map…</div>});
type Geo={latitude:number;longitude:number;postcode:string};
async function geocode(postcode:string):Promise<Geo>{
 const response=await fetch(`https://api.postcodes.io/postcodes/${encodeURIComponent(postcode)}`,{signal:AbortSignal.timeout(8000)});
 if(!response.ok) throw new Error(response.status===404?"We couldn’t find that postcode. Check it and try again.":"Postcode lookup is temporarily unavailable. Please try again.");
 const data=await response.json();
 if(data.status!==200||!data.result||typeof data.result.latitude!=="number"||typeof data.result.longitude!=="number") throw new Error("We couldn’t find that postcode. Check it and try again.");
 return {latitude:data.result.latitude,longitude:data.result.longitude,postcode:data.result.postcode};
}
export default function Home(){
 const [allStores,setAllStores]=useState<Store[]>(sourceStores);
 const [visibleStores,setVisibleStores]=useState<Store[]>(sourceStores);
 const [loading,setLoading]=useState(false);
 const [locationsReady,setLocationsReady]=useState(false);
 const [message,setMessage]=useState("");
 const [selectedId,setSelectedId]=useState<number|null>(null);
 const [center,setCenter]=useState<[number,number]>([53.1,-4.1]);
 const [searched,setSearched]=useState(false);
 const [locationPrompt,setLocationPrompt]=useState(false);
 useEffect(()=>{let active=true;
  Promise.allSettled(sourceStores.map(async store=>({store,geo:await geocode(store.postcode)}))).then(results=>{
   if(!active)return;
   const resolved=results.map((result,index)=>result.status==="fulfilled"?{...result.value.store,latitude:result.value.geo.latitude,longitude:result.value.geo.longitude}:sourceStores[index]);
   setAllStores(resolved);if(!searched)setVisibleStores(resolved);setLocationsReady(true);
  });
  return()=>{active=false;};
 },[]);
 async function search(value:string){
  const normalized=normalizePostcode(value);
  if(!normalized){setMessage("Enter a valid UK postcode, for example LL34 6UB.");setSearched(true);setVisibleStores([]);setSelectedId(null);return;}
  setLoading(true);setMessage("");
  try{
   const geo=await geocode(normalized);setCenter([geo.latitude,geo.longitude]);setSearched(true);
   const ranked=allStores.map(store=>({...store,distance:store.latitude!==null&&store.longitude!==null?distanceInKm(geo,{latitude:store.latitude,longitude:store.longitude}):Infinity})).filter(store=>Number.isFinite(store.distance)).sort((a,b)=>a.distance-b.distance);
   setVisibleStores(ranked);setSelectedId(null);
   setMessage(ranked.length?`${ranked.length} store${ranked.length===1?"":"s"} found, ordered by distance from ${geo.postcode}.`:"We couldn’t find any stores near that postcode yet.");
  }catch(error){setVisibleStores([]);setSearched(true);setMessage(error instanceof Error?error.message:"Something went wrong. Please try again.");}
  finally{setLoading(false);}
 }
 function useLocation(){
  setLocationPrompt(false);setLoading(true);setMessage("");
  if(!locationsReady){setLoading(false);setMessage("Store locations are still loading. Please try again in a moment.");return;}
  if(!navigator.geolocation){setLoading(false);setMessage("Location isn’t available in this browser. You can search by postcode instead.");return;}
  navigator.geolocation.getCurrentPosition(({coords})=>{
   const origin={latitude:coords.latitude,longitude:coords.longitude};
   const ranked=allStores.map(store=>({...store,distance:store.latitude!==null&&store.longitude!==null?distanceInKm(origin,{latitude:store.latitude,longitude:store.longitude}):Infinity})).filter(store=>Number.isFinite(store.distance)).sort((a,b)=>a.distance-b.distance);
   setCenter([origin.latitude,origin.longitude]);setVisibleStores(ranked);setSelectedId(null);setSearched(true);setLoading(false);
   setMessage(ranked.length?`${ranked.length} stores found, ordered by distance from your location.`:"We couldn’t find any stores near your location yet.");
  },error=>{setLoading(false);setMessage(error.code===1?"Location permission was denied. You can allow it in your browser settings or search by postcode.":"We couldn’t get your location. Please try again or search by postcode.");},{enableHighAccuracy:true,timeout:20000,maximumAge:0});
 }
 const mapCenter=useMemo<[number,number]>(()=>center,[center]);
 const snowflakes=Array.from({length:30},(_,i)=><span key={i} style={{left:`${(i*37)%100}%`,animationDuration:`${9+(i%9)}s`,animationDelay:`-${(i*13)%18}s`,fontSize:`${9+(i%8)}px`}}>❄</span>);
 function focusStore(id:number){setSelectedId(id);const found=allStores.find(s=>s.id===id);if(found?.latitude!==null&&found?.latitude!==undefined&&found.longitude!==null){setCenter([found.latitude,found.longitude]);document.getElementById("map")?.scrollIntoView({behavior:"smooth",block:"center"});}}
 return <main id="top">
  <div className="snowfall" aria-hidden="true">{snowflakes}</div>
  <FixedHolidayDecor/>
  <Header onUseLocation={()=>setLocationPrompt(true)}/>
  {locationPrompt&&<div className="location-backdrop" role="presentation" onMouseDown={e=>{if(e.target===e.currentTarget)setLocationPrompt(false);}}><section className="location-dialog" role="dialog" aria-modal="true" aria-labelledby="location-title"><button className="location-close" aria-label="Close" onClick={()=>setLocationPrompt(false)}>×</button><span className="location-mark" aria-hidden="true">⌖</span><h2 id="location-title">Find shops near you</h2><p>Use your device location to show Premier shops closest to you. Your browser will ask for permission, and your location stays on this device.</p><button className="location-allow" onClick={useLocation}>Use my location</button><button className="location-cancel" onClick={()=>setLocationPrompt(false)}>Maybe later</button></section></div>}
  <section className="hero" id="find"><div className="hero-inner">
   <div className="eyebrow"><span/> YOUR NEIGHBOURHOOD, MADE FRESH</div>
   <h1>Premier shops.<br/><em>Closer to home.</em></h1>
   <p className="hero-copy">Find Premier shops around you. Everyday essentials and friendly local service are just around the corner.</p>
    <div className="search-wrap"><PostcodeSearch onSearch={search} loading={loading||!locationsReady} loadingText={locationsReady?"Searching":"Loading stores"}/><span className="search-hint">Try your postcode to find nearby stores</span>{message&&<p className={`search-message ${message.startsWith("Enter")||message.startsWith("We couldn’t")||message.startsWith("Postcode")?"is-error":""}`} role="status">{message}</p>}</div>
  </div><div className="hero-art" aria-hidden="true"><Image className="hero-art-image" src="/christmas-hero-art.png" alt="" width={796} height={556} priority/></div>
  </section>
  <section className="locator-section"><div className="section-heading"><div><div className="eyebrow dark"><span/> FIND YOUR NEAREST</div><h2>Premier shops, <em>nearby.</em></h2></div><span className="stores-count">{visibleStores.length} {visibleStores.length===1?"store":"stores"}</span></div>
   <div className="map-shell" id="map"><div className="map-label"><span className="map-label-dot"/> STORE MAP</div><StoreMap stores={visibleStores} selectedId={selectedId} center={mapCenter}/><div className="map-note"><span>i</span> {visibleStores.some(s=>s.latitude!==null)?"Tap a marker to see store details":"Store locations appear here when coordinates are available."}</div></div>
   <div className="list-heading"><div><h2>{searched?"Stores near you":"Our stores"}</h2><p>{searched?"Sorted by straight-line distance from your search location.":"Explore your local Premier shops."}</p></div><span className="list-decoration">✳</span></div>
   {visibleStores.length?<StoreList stores={visibleStores} onMap={focusStore}/>:<div className="empty-state"><span className="empty-icon">⌖</span><h3>{searched?"No stores to show just yet":"Finding your local stores"}</h3><p>{searched?message||"Try another postcode to explore nearby." :"Store postcodes are being located. Search above to find the closest ones."}</p></div>}
  </section>
  <section className="about-strip" id="about"><span className="about-symbol">✳</span><div><span className="eyebrow dark">LOCAL SHOPS, LOCAL PEOPLE</span><p>Find your nearby Premier shop for everyday essentials and local service.</p></div><a href="#find">Find a store ↑</a></section>
  <footer><a className="brand footer-brand" href="#top" aria-label="Premier Store Locator home"><img className="premier-logo" src="https://upload.wikimedia.org/wikipedia/commons/8/8f/Premier_Stores_logo.svg" alt="Premier Stores" /></a><span>Local shops, closer to you.</span><span>© {new Date().getFullYear()} Premier Store Locator</span></footer>
 </main>
}
