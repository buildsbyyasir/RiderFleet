import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";
export const metadata:Metadata={title:"RiderFleet | Workspace",description:"A delivery operations platform for rider assignment, delivery status, proof of delivery, zones, events, and cash-on-delivery reconciliation."};
export default function RootLayout({children}:Readonly<{children:ReactNode}>){return <html lang="en"><body>{children}</body></html>}
