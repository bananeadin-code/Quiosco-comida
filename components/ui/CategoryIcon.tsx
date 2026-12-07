"use client"

import { Category } from "@/src/generated/prisma/client"
import Link from "next/link"
import Image from "next/image"
import { useParams } from "next/navigation"

type CategoryIconProps = {
    category: Category
}

export default function CategoryIcon({category}: CategoryIconProps) {

    const params = useParams<{category: string}>()

    return (
        <div className={`${category.slug === params.category ? 'bg-amber-400 dark:text-neutral-900' : ''}  flex items-center gap-4 w-full border-t border-gray-200 dark:border-neutral-700 p-3 last-of-type:border-b`}>
            <div className="relative size-16">
                <Image
                    src={`/icon_${category.slug}.svg`}
                    alt={`Imagen de la categoría ${category.name}`}
                    fill
                />
            </div>
            <Link 
             className="text-lg font-bold"
             href={`/order/${category.slug}`}
            >
                {category.name}
            </Link>
        </div>
    )
}