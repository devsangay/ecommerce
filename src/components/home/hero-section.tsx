"use client"

import * as React from "react"
import Autoplay from "embla-carousel-autoplay"
import Image from "next/image"

import { Card, CardContent } from "@/components/ui/card"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel"
import { Button } from "../ui/button"
import { supabase } from "@/lib/supabase/client"
import { HeroProduct } from "./model/home.model"

export default function HeroSection() {

  const [heroProducts, setHeroProducts] = React.useState<HeroProduct[]>([]);
  const [error, setError] = React.useState<string | null>(null);

  const plugin = React.useRef(
    Autoplay({ delay: 3000, stopOnInteraction: false })
  );

  React.useEffect(() => {
    const fetchHeroProducts = async () => {
      const { data, error } = await supabase
        .from('hero_discount_products').select('*');

      if (error) {
        setError(error.message);
      } else {
        setHeroProducts(data || []);
      }
    }
    fetchHeroProducts();
  }, []);

  if (error) {
    return <div>Error: {error}</div>;
  } else {
    console.log('Hero Products:', heroProducts);
  }

  return (
    <Carousel
      plugins={[plugin.current]}
      className="h-[600px] bg-primary"
      onMouseEnter={plugin.current.stop}
      onMouseLeave={plugin.current.reset}
    >
      <CarouselContent className="h-full">
        {heroProducts.map((product) => (
          <CarouselItem key={product.id} className="h-full">
            <div className="h-full select-none">
              <Card className="h-full py-0 border-0 shadow-none">
                <CardContent className="flex h-full justify-around">
                  <div className="flex items-start justify-center w-[300px] select-none">
                    <Image src="/images/light.png" width={300} height={300} alt="light" />
                  </div>
                  <div className="w-[40%] h-full flex flex-col items-start justify-center gap-4">
                    <p className="text-accent select-none select-none">Best Furniture For Your Castle.....</p>
                    <p className="text-[53px] select-none">New Furniture Collection Trends in 2026</p>
                    <p className="text-sub-text select-none">Discover the 2026 furniture trends that blend sustainability, smart design, and modern comfort for contemporary living spaces.</p>
                    <Button variant="default" className="bg-accent text-white hover:bg-accent/90 cursor-pointer rounded-none">Shop Now</Button>
                  </div>
                  <div className="w-[32%] h-full pr-8">
                    <div className="relative flex items-center h-full">
                      <div className="absolute top-[5%] right-0 size-[500px] bg-pale-purple/35 rounded-full"></div>
                      <div className="absolute bottom-[5%] left-0 size-[500px] bg-pale-purple/35 rounded-full"></div>
                      <div className="absolute top-[15%] right-[5%] size-[150px] bg-sky-blue discount-badge z-10">
                        <span className="text-[24px] select-none">{product.discount_percent}%<br />off</span>
                      </div>
                      <div className="absolute pointer-events-none z-10 left-0 bottom-[6%] w-[480px] h-[480px]">
                        <Image
                          src={product.product_image}
                          alt={product.name}
                          fill
                          className="object-contain select-none"
                        />
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>
    </Carousel>
  )
}
