import type { Metadata } from "next";
import "./globals.css";
export const metadata:Metadata={title:"Good Grocer | Find your local grocery store",description:"Find grocery stores near you. Search by UK postcode, explore store details and get directions."};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body>{children}</body></html>}
