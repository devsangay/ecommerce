'use client';

import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "@/lib/store";
import { useEffect } from "react";
// import { fetchProducts } from "@/lib/api/shared.api";
import HeroSection from "@/components/home/hero-section";
import FeaturedProducts from "@/components/home/featured-products";

export default function Home() {
  // const dispatch = useDispatch<AppDispatch>();
  // const { products, loading, error } = useSelector((state: RootState) => state.products);

  // useEffect(() => {
  //   dispatch(fetchProducts({}));
  // }, [dispatch])

  // if (loading) return <p>Loading products...</p>;
  // if (error) return <p>Error: {error}</p>;

  // console.log("Products:", products);

  return (
    <section>
      <HeroSection />
      <FeaturedProducts />
      {/* {products.map((product) => ( */}
        {/* <div key={product.id} className="mt-4">
          <h2 className="text-xl font-semibold">{product.name}</h2>
          <p className="text-gray-600">{product.description}</p>
          <p className="text-green-600 font-bold">${product.price}</p>
        </div> */}
      {/* ))} */}
    </section>
  );
}
