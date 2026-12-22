import type { Metadata } from "next";
import "./globals.css";
import NavigationSplash from "@/components/NavigationSplash";
import ScrollEffects from "@/components/ScrollEffects";
export const metadata: Metadata = {title:"Kiambu National Polytechnic | Skills for Self Reliance",description:"Explore technical and vocational training, programmes and admissions at Kiambu National Polytechnic, established in 1973.",openGraph:{title:"Kiambu National Polytechnic",description:"Make skills your superpower. Explore programmes and admissions at KINAP.",type:"website"}};
export default function RootLayout({children}:Readonly<{children:React.ReactNode}>){return <html lang="en"><body><NavigationSplash/><ScrollEffects/>{children}</body></html>}
