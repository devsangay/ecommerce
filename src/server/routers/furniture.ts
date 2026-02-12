import prisma from "@/lib/prisma";
import { generateUniqueSlug } from "@/lib/slugify";
import { publicProcedure, router } from "@/trpc/init";
import { z } from "zod";

export const furnitureRouter = router({
    // 1. Hero Section: Products with highest discounts
    getHeroSection: publicProcedure.query(async () => {
        return await prisma.product.findMany({
            where: { discountPercent: { gt: 0 } },
            orderBy: { discountPercent: 'desc' },
            take: 5
        });
    }),

    // 2. Tabbed Section (New Arrival, Best Seller, etc.)
    getProductBySection: publicProcedure
        .input(z.enum(['isNewArrival', 'isBestSeller', 'isFeatured', 'isSpecialOffer']))
        .query(async ({ input }) => {
            return await prisma.product.findMany({
                where: { [input]: true },
                take: 8
            });
        }
    ),

    // 3. Trending & Top Categories
    getTrending: publicProcedure.query(async () => {
        return await prisma.product.findMany({
            where: { isTrending: true },
            take: 5
        });
    }),

    getCategories: publicProcedure.query(async () => {
        return await prisma.category.findMany({
            take: 4
        });
    }),

    // 4. Latest Blogs
    getLatestBlogs: publicProcedure.query(async () => {
        return await prisma.blog.findMany({
            orderBy: { createdAt: 'desc' },
            take: 3
        });
    }),

    // 5. add product
    addProduct: publicProcedure
        .input(
            z.object({
                name: z.string(),
                description: z.string(),
                price: z.number(),
                stock: z.number(),
                categoryId: z.string(),
                discountPercent: z.number().optional(),
                uniqueFeatures: z.record(z.any(), z.any()).optional(),
                images: z.array(
                    z.object({
                        imageUrl: z.string(),
                        altText: z.string()
                    })
                )

            })
        )
        .mutation(async ({ input }) => {
            const slug = await generateUniqueSlug(input.name);

            return await prisma.product.create({
                data: {
                    name: input.name,
                    slug,
                    description: input.description,
                    price: input.price,
                    stock: input.stock,
                    categoryId: input.categoryId,
                    discountPercent: input.discountPercent ?? 0,
                    uniqueFeatures: input.uniqueFeatures ?? {},

                    images: {
                        create: input.images.map((img) => ({
                            imageUrl: img.imageUrl,
                            altText: img.altText,
                        }))
                    }
                },
                include: {
                    images: true
                }
            })
        }
    ),

    // 6. get by slug
    getBySlug: publicProcedure
        .input(z.object({ slug: z.string() }))
        .query(async ({ input }) => {
            return await prisma.product.findUnique({
                where: {slug: input.slug},
                include: {
                    images: true,
                    category: true
                }
            })
        }
    ),

})