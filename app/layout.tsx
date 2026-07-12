import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title:"Dinesh D Digital | AI Marketing Expert", description:"AI marketing, automation and growth consulting for ambitious businesses.", metadataBase:new URL("https://dineshddigital.com"), openGraph:{title:"Dinesh D Digital",description:"AI Marketing That Grows Your Business Faster",type:"website"} };
export default function Layout({children}:{children:React.ReactNode}) { return <html lang="en"><body>{children}</body></html> }
