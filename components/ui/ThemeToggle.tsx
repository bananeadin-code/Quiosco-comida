"use client"

import { SunIcon, MoonIcon, ComputerDesktopIcon } from '@heroicons/react/24/outline'
import { useTheme } from '@/src/hooks/useTheme'
import { ThemePreference } from '@/src/theme'

const options: { value: ThemePreference, label: string, Icon: typeof SunIcon }[] = [
    { value: 'light', label: 'Tema claro', Icon: SunIcon },
    { value: 'system', label: 'Tema del sistema', Icon: ComputerDesktopIcon },
    { value: 'dark', label: 'Tema oscuro', Icon: MoonIcon },
]

export default function ThemeToggle() {

    const { preference, setPreference } = useTheme()

    return (
        <div
         role="radiogroup"
         aria-label="Tema de color"
         className="flex w-fit mx-auto gap-1 p-1 rounded-full bg-gray-100 dark:bg-neutral-700"
        >
            {options.map(({ value, label, Icon }) => {
                const isActive = preference === value
                return (
                    <button
                     key={value}
                     type="button"
                     role="radio"
                     aria-checked={isActive}
                     aria-label={label}
                     title={label}
                     onClick={() => setPreference(value)}
                     className={`${isActive
                        ? 'bg-white text-amber-500 shadow dark:bg-neutral-900 dark:text-amber-400'
                        : 'text-gray-500 hover:text-gray-900 dark:text-neutral-400 dark:hover:text-neutral-100'
                     } p-2 rounded-full transition-colors`}
                    >
                        <Icon className="h-5 w-5" />
                    </button>
                )
            })}
        </div>
    )
}
