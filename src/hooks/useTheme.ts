"use client"

import { useCallback, useEffect, useSyncExternalStore } from "react"
import { applyTheme, THEME_STORAGE_KEY, ThemePreference } from "@/src/theme"

// --- Preferencia guardada (light | dark | system) ---
const listeners = new Set<() => void>()

function getPreference(): ThemePreference {
    const stored = localStorage.getItem(THEME_STORAGE_KEY)
    return stored === 'light' || stored === 'dark' ? stored : 'system'
}

function subscribePreference(callback: () => void) {
    listeners.add(callback)

    // Sincroniza el tema si se cambia en otra pestaña
    const onStorage = (e: StorageEvent) => {
        if (e.key !== THEME_STORAGE_KEY) return
        applyTheme(getPreference())
        callback()
    }
    window.addEventListener('storage', onStorage)

    return () => {
        listeners.delete(callback)
        window.removeEventListener('storage', onStorage)
    }
}

// --- Tema resuelto (lo que realmente se ve: light | dark) ---
function getResolvedTheme(): 'light' | 'dark' {
    return document.documentElement.classList.contains('dark') ? 'dark' : 'light'
}

function subscribeResolved(callback: () => void) {
    const observer = new MutationObserver(callback)
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] })
    return () => observer.disconnect()
}

export function useTheme() {
    const preference = useSyncExternalStore(subscribePreference, getPreference, () => 'system' as const)
    const resolvedTheme = useSyncExternalStore(subscribeResolved, getResolvedTheme, () => 'light' as const)

    // En modo "system", sigue los cambios del sistema operativo en vivo
    useEffect(() => {
        if (preference !== 'system') return
        const media = window.matchMedia('(prefers-color-scheme: dark)')
        const onChange = () => applyTheme('system')
        media.addEventListener('change', onChange)
        return () => media.removeEventListener('change', onChange)
    }, [preference])

    const setPreference = useCallback((value: ThemePreference) => {
        if (value === 'system') {
            localStorage.removeItem(THEME_STORAGE_KEY)
        } else {
            localStorage.setItem(THEME_STORAGE_KEY, value)
        }
        applyTheme(value)
        listeners.forEach(listener => listener())
    }, [])

    return { preference, resolvedTheme, setPreference }
}
