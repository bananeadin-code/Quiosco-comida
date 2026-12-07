"use client"
// @ts-ignore - Next.js resolves this CSS side-effect import
import "react-toastify/dist/ReactToastify.css"
import { ToastContainer } from 'react-toastify'
import { useTheme } from "@/src/hooks/useTheme"

export default function ToastNotification() {

    const { resolvedTheme } = useTheme()

    return (
        <ToastContainer theme={resolvedTheme} />
    )
}