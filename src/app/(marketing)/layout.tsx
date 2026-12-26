import { Navbar } from "@/components/layout/navbar";
import React from "react";


export default function MarketingLayout({children,}:Readonly<{children: React.ReactNode}>) {
    return(
        <>
        <Navbar/>
        <main>{children}</main>
        </>
    )
}