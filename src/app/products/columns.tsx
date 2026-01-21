"use client"

import { CATEGORY_OPTIONS, STATUS_OPTIONS, TAG_OPTIONS } from "@/components/common/model/sahred.constant"
import { Product } from "@/components/common/model/shared.model"
import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { ColumnDef } from "@tanstack/react-table"
import { ArrowUpDown, ChevronDown, MoreHorizontal } from "lucide-react"

export const columns: ColumnDef<Product>[] = [
    // {
    //     id: "select",
    //     header: ({ table }) => (
    //     <Checkbox
    //         checked={
    //         table.getIsAllPageRowsSelected() ||
    //         (table.getIsSomePageRowsSelected() && "indeterminate")
    //         }
    //         onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
    //         aria-label="Select all"
    //     />
    //     ),
    //     cell: ({ row }) => (
    //     <Checkbox
    //         checked={row.getIsSelected()}
    //         onCheckedChange={(value) => row.toggleSelected(!!value)}
    //         aria-label="Select row"
    //     />
    //     ),
    //     enableSorting: false,
    //     enableHiding: false,
    // },
    {
        accessorKey: "image",
        header: "Image",
    },
    {
        accessorKey: "name",
        header: "Name",
    },
    {
        accessorKey: "price",
        header: ({ column }) => {
            return (
                <Button
                    variant="text"
                    className="text-moderate-blue text-[20px] hover:bg-transparent cursor-pointer"
                    onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
                >
                    Price
                    <ArrowUpDown className="ml-2 h-[20px] w-[20px]" />
                </Button>
            )
        },
        cell: ({ row }) => {
            const amount = parseFloat(row.getValue("selling_price"))
            const formatted = new Intl.NumberFormat("en-US", {
                style: "currency",
                currency: "BTN",
            }).format(amount)
        
            return <div>{formatted}</div>
        },
    },
    {
        accessorKey: "selling_price",
        header: ({ column }) => {
            return (
                <Button
                    variant="ghost"
                    className="text-moderate-blue text-[20px] hover:bg-transparent cursor-pointer"
                    onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
                >
                    Selling Price
                    <ArrowUpDown className="ml-2 h-[20px] w-[20px]" />
                </Button>
            )
        },
        cell: ({ row }) => {
            const amount = parseFloat(row.getValue("selling_price"))
            const formatted = new Intl.NumberFormat("en-US", {
                style: "currency",
                currency: "BTN",
            }).format(amount)
        
            return <div>{formatted}</div>
        },
    },
    {
        accessorKey: "created_at",
        header: "Created At",
        cell: ({ row }) => {
            const date = new Date(row.getValue("created_at"))
            return <div>{date.toLocaleDateString()}</div>
        }
    },
    {
        accessorKey: "rating",
        header: "Rating",
    },
    {
        accessorKey: "status",
        header: ({ column }) => {
            const currentFilter = column.getFilterValue() as string | undefined;
            const currentOption = STATUS_OPTIONS.find(opt => opt.value === currentFilter) ?? STATUS_OPTIONS[0];

            return (
                <div className="flex items-center gap-2">
                    <span>Status</span>

                    <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                            <Button variant="text" className="h-8 px-2 border-none bg-mercury-blue text-dark-indigo/20 rounded-none cursor-pointer">
                                {currentOption.label}
                                <ChevronDown className="h-4 w-4 opacity-60" />
                            </Button>
                        </DropdownMenuTrigger>

                        <DropdownMenuContent align="start">
                            {STATUS_OPTIONS.map(({ label, value }) => (
                                <DropdownMenuItem 
                                    key={label} 
                                    className="cursor-pointer"
                                    onClick={() => column.setFilterValue(value)}>
                                    {label}
                                </DropdownMenuItem>
                            ))}
                        </DropdownMenuContent>
                    </DropdownMenu>
                </div>
            );
        },
    },
    {
        accessorKey: "color",
        header: "Colors",
        cell: ({ row }) => {
            const colors = row.getValue("color") as string[] | null
            return (
                <div className="flex space-x-2">
                    {colors ? colors.map((color, index) => (
                        <span key={index} className="px-2 py-1 bg-gray-200 text-gray-800">{color}</span>
                    )) : <span>No colors</span>}
                </div>
            )
        }
    },
    {
        accessorKey: "tags",
        header: ({ column }) => {
            const currentFilter = column.getFilterValue() as string | undefined;
            const currentOption = TAG_OPTIONS.find(opt => opt.value === currentFilter) ?? TAG_OPTIONS[0];

            return (
                <div className="flex items-center gap-2">
                    <span>Tags</span>

                    <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                            <Button variant="text" className="h-8 px-2 border-none bg-mercury-blue text-dark-indigo/20 rounded-none cursor-pointer">
                                {currentOption.label}
                                <ChevronDown className="h-4 w-4 opacity-60" />
                            </Button>
                        </DropdownMenuTrigger>

                        <DropdownMenuContent align="start">
                            {TAG_OPTIONS.map(({ label, value }) => (
                                <DropdownMenuItem 
                                    key={label} 
                                    className="cursor-pointer"
                                    onClick={() => column.setFilterValue(value)}>
                                    {label}
                                </DropdownMenuItem>
                            ))}
                        </DropdownMenuContent>
                    </DropdownMenu>
                </div>
            );
        },
        cell: ({ row }) => {
            const tags = row.getValue("tags") as string[] | null
            return (
                <div className="flex flex-wrap gap-2">
                    {tags ? tags.map((tag, index) => (
                        <span 
                            key={index} 
                            className="rounded-full bg-blue-100 px-3 py-1 text-sm font-medium text-blue-800"
                        >
                            {tag}
                        </span>
                    )) : <span>No tags</span>}
                </div>
            )
        }
    },
    {
        accessorKey: "categories",
        header: ({ column }) => {
            const currentFilter = column.getFilterValue() as string | undefined;
            const currentOption = CATEGORY_OPTIONS.find(opt => opt.value === currentFilter) ?? CATEGORY_OPTIONS[0];

            return (
                <div className="flex items-center gap-2">
                    <span>Categories</span>

                    <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                            <Button variant="text" className="h-8 px-2 border-none bg-mercury-blue text-dark-indigo/20 rounded-none cursor-pointer">
                                {currentOption.label}
                                <ChevronDown className="h-4 w-4 opacity-60" />
                            </Button>
                        </DropdownMenuTrigger>

                        <DropdownMenuContent align="start">
                            {CATEGORY_OPTIONS.map(({ label, value }) => (
                                <DropdownMenuItem 
                                    key={label} 
                                    className="cursor-pointer"
                                    onClick={() => column.setFilterValue(value)}>
                                    {label}
                                </DropdownMenuItem>
                            ))}
                        </DropdownMenuContent>
                    </DropdownMenu>
                </div>
            );
        },
        cell: ({ row }) => {
            const categories = row.getValue("categories") as string[] | null
            return (
                <div className="flex flex-wrap gap-2">
                    {categories ? categories.map((category, index) => (
                        <span 
                            key={index} 
                            className="rounded-full bg-green-100 px-3 py-1 text-sm font-medium text-green-800"
                        >
                            {category}
                        </span>
                    )) : <span>No categories</span>}
                </div>
            )
        }
    },
    {
        id: "actions",
        cell: ({ row }) => {
        const payment = row.original
    
        return (
            <DropdownMenu>
                <DropdownMenuTrigger asChild>
                    <Button variant="ghost" className="h-8 w-8 p-0 rounded-none hover:text-white cursor-pointer">
                        <span className="sr-only">Open menu</span>
                        <MoreHorizontal className="h-4 w-4" />
                    </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                    <DropdownMenuLabel>Actions</DropdownMenuLabel>
                    <DropdownMenuItem
                    onClick={() => navigator.clipboard.writeText(payment.id)}
                    >
                    Copy payment ID
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem>View customer</DropdownMenuItem>
                    <DropdownMenuItem>View payment details</DropdownMenuItem>
                </DropdownMenuContent>
            </DropdownMenu>
        )
        },
    },
]