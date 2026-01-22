'use client';

import { Heart, Mail, Phone, ShoppingCart, User } from "lucide-react";
import { Button } from "../ui/button";

export default function Header() {
    return (
        <header className="flex justify-center w-full bg-violet text-white">
            <section className="flex items-center justify-between w-[95%] sm:w-[68%] gap-4 sm:gap-0">
                <section className="flex items-start sm:items-center gap-2 sm:gap-6 w-fit sm:w-full sm:w-auto">
                    <Button variant="link" className="flex items-center gap-1 sm:gap-2 text-sm w-fit">
                        <Mail className="h-4 w-4" />
                        <span className="hidden lg:block">modernfurniture@gmail.com</span>
                    </Button>
                    <Button variant="link" className="flex items-center gap-1 sm:gap-2 text-sm">
                        <Phone className="h-4 w-4 w-fit" />
                        <span className="hidden sm:block">+91 9876543210</span>
                    </Button>
                </section>

                <section className="flex flex-wrap sm:flex-row items-center gap-1 sm:gap-4 w-fit sm:w-full sm:w-auto justify-start sm:justify-end">
                    <Button variant="text" className="flex items-center gap-1 sm:gap-2 text-sm">
                        <span>Login</span>
                        <User className="h-4 w-4" />
                    </Button>
                    <Button variant="text" className="flex items-center gap-1 sm:gap-2 text-sm">
                        <span>Wishlist</span>
                        <Heart className="h-4 w-4" />
                    </Button>
                    <Button variant="text" className="flex items-center gap-1 sm:gap-2 text-sm">
                        <ShoppingCart className="h-4 w-4" />
                    </Button>
                </section>
            </section>
        </header>
    )
}