export default function Header({onUseLocation}:{onUseLocation:()=>void}){return <header className="site-header"><a className="brand" href="#top" aria-label="Premier Store Locator home"><img className="premier-logo" src="https://upload.wikimedia.org/wikipedia/commons/8/8f/Premier_Stores_logo.svg" alt="Premier Stores" /></a><nav><a href="#find">Find a store</a><a href="#about">About</a></nav>
<button className="header-cta" type="button" onClick={onUseLocation}>Use my location <span>⌖</span></button>
</header>}
