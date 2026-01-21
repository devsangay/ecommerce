"use client"

import Link from "next/link"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Search } from "lucide-react"
import MobileNavbar from "./MobileNavbar"

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 bg-white/50 backdrop-blur-md shadow-xs">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-4 py-3">
        {/* Logo */}
        <Link href="/" className="text-[2.125rem] font-bold text-deep-blue">
          ModFurn
        </Link>

        {/* Nav Links */}
        <nav className="hidden md:flex gap-6 font-medium text-deep-blue">
          <Link href="/">Home</Link>
          <Link href="/pages">Pages</Link>
          <Link href="/products">Product</Link>
          <Link href="/blog">Blog</Link>
          <Link href="/shop">Shop</Link>
          <Link href="/contact">Contact</Link>
        </nav>

        {/* Search Bar */}
        <div className="hidden md:flex items-center">
          <Input
            type="text"
            placeholder="Search..."
            className="h-10 w-64 border border-mercury-blue focus:border-mercury-blue rounded-none"
          />
          <Button variant="outline" className="h-10 px-3 rounded-none bg-accent border-none">
            <Search className="w-4 h-4 text-white" />
          </Button>
        </div>

        {/* Mobile Menu Icon */}
        <div className="md:hidden">
          <MobileNavbar />
        </div>
      </div>
    </header>
  )
}
