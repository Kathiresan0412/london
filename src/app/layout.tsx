import type { Metadata } from "next";
import "./globals.css";
export const metadata:Metadata={title:"Premier Store Locator | Christmas Theme",description:"Find Premier shops near you with the festive Premier Store Locator."};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body>{children}</body></html>}
