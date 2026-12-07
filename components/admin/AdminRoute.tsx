"use client"
import Link from "next/link";
import { usePathname } from "next/navigation";

type AdminRouteProps = {
    link: {
        url: string;
        text: string;
        blank: boolean;
    }
}

export default function AdminRoute({link}: AdminRouteProps) {

    const pathName = usePathname()
    const isActive = pathName.startsWith(link.url)

    return (
        <Link
         className={` ${isActive ? 'bg-amber-400 dark:text-neutral-900' : ''} font-bold text-lg border-t border-gray-200 dark:border-neutral-700 p-3 last-of-type:border-b`}
         href={link.url}
         target={link.blank ? '_blank' : ''}
        >{link.text}</Link>
    )
}