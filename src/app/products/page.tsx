"use client";

import { useDispatch, useSelector } from "react-redux";
import { DataTable } from "../../components/common/shared-table/data-table";
import { columns } from "./columns";
import { AppDispatch, RootState } from "@/lib/store";
import { useEffect } from "react";
// import { fetchProducts } from "@/lib/api/shared.api";
import { Button } from "@/components/ui/button";

export default function Products() {
    const dispatch = useDispatch<AppDispatch>();
    // const { products, loading, error } = useSelector((state: RootState) => state.products);

    // useEffect(() => {
    //     dispatch(fetchProducts({}));
    // }, [dispatch])

    // if (loading) return <p>Loading products...</p>;
    // if (error) return <p>Error: {error}</p>;

    return (
        <section className="p-4 w-[90%] mx-auto bg-white">
            <div className="w-full flex justify-between items-center">
                <div>
                    <h2 className="text-[42px] text-dark-indigo font-bold">Products</h2>
                    <p className="text-sub-text">You will see all the products here</p>
                </div>
                <Button variant="default" className="bg-accent text-white hover:bg-accent/90 cursor-pointer rounded-none">Add New Product</Button>
            </div>
            <div className="py-10">
                {/* <DataTable columns={columns} data={products} /> */}
            </div>
        </section>
    )
}   