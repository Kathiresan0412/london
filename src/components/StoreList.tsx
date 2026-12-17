import type { Store } from "@/types/store";
import StoreCard from "@/components/StoreCard";
export default function StoreList({stores,onMap}:{stores:Store[];onMap:(id:number)=>void}) {
 return <div className="store-grid">{stores.map((store,i)=><StoreCard key={store.id} store={store} index={i} onMap={()=>onMap(store.id)}/>)}</div>
}
