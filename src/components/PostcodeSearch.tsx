"use client";
import { FormEvent, useState } from "react";
interface Props { onSearch: (postcode:string) => Promise<void>; loading:boolean; loadingText?:string; }
export default function PostcodeSearch({onSearch, loading, loadingText="Searching"}:Props) {
  const [postcode,setPostcode]=useState("");
  function submit(e:FormEvent){e.preventDefault();void onSearch(postcode);}
  return <form onSubmit={submit} className="search-form">
    <label htmlFor="postcode" className="sr-only">Enter a UK postcode</label>
    <span className="search-icon" aria-hidden="true">⌕</span>
    <input id="postcode" value={postcode} onChange={e=>setPostcode(e.target.value)} placeholder="Enter a UK postcode" autoComplete="postal-code" />
    <button type="submit" disabled={loading || !postcode.trim()}>{loading?<><span className="spinner"/>{loadingText}</>:"Find stores"}</button>
  </form>
}
