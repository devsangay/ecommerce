"use client"

import Link from "next/link"
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import { Button } from "@/components/ui/button"
import { Menu } from "lucide-react"

export default function MobileNavbar() {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="ghost" className="md:hidden">
          <Menu className="w-6 h-6" />
        </Button>
      </SheetTrigger>
      <SheetContent side="right" className="bg-white rounded-[8px] py-6 pr-6 pl-10">
        <SheetHeader>
            <SheetTitle className="font-bold mb-4 text-2xl text-deep-blue">
                ModFurn
            </SheetTitle>
        </SheetHeader>
        <nav className="flex flex-col gap-4 font-medium">
          <Link href="/">Home</Link>
          <Link href="/pages">Pages</Link>
          <Link href="/products">Product</Link>
          <Link href="/blog">Blog</Link>
          <Link href="/shop">Shop</Link>
          <Link href="/contact">Contact</Link>
        </nav>
      </SheetContent>
    </Sheet>
  )
}
