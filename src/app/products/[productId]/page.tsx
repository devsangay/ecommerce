// "use client";

import { createCaller } from "@/trpc/server";
import { notFound } from "next/navigation";
interface Props {
    params: {
        slug: string;
    }
}

export default async function ProductPage({params}: Props) {
    const caller = await createCaller();

    const product = await caller.furniture.getBySlug({
        slug: params.slug
    });

    if (!product) return notFound;
    
    return (
        <div>
            {product?.name}
        </div>
    )
}