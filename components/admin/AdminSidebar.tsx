import Logo from "../ui/logo"
import AdminRoute from "./AdminRoute"
import ThemeToggle from "../ui/ThemeToggle"

const adminNavigation = [
    {url: '/admin/orders', text: 'Ordenes', blank: false},
    {url: '/admin/products', text: 'Productos', blank: false},
    {url: '/order/cafe', text: 'Ver Quiosco', blank: true},
]

export default function AdminSidebar() {

    return (
        <>
        <Logo/>
        <div className="space-y-3 ">
        <p className="mt-10 uppercase font-bold text-sm text-gray-600 dark:text-neutral-400 text-center">Navegación</p>
        <nav className="flex flex-col">
            {adminNavigation.map(link => (
                <AdminRoute
                 key={link.url}
                 link={link}
                />
            ))}
        </nav>
        <div className="py-3">
            <ThemeToggle />
        </div>
        </div>
        </>

    )
}
