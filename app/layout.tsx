import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "Kiambu National Polytechnic | Skills for Self Reliance", description: "A concept homepage redesign for Kiambu National Polytechnic." };
export default function RootLayout({children}:{children:React.ReactNode}) { return <html lang="en"><body>{children}</body></html>; }
