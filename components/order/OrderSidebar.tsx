import { prisma } from '@/src/lib/prisma'
import CategoryIcon from '../ui/CategoryIcon';
import Logo from '../ui/logo';
import ThemeToggle from '../ui/ThemeToggle';

async function getCategories() {

    // usamos el prisma client reutilizado desde lib
    return await prisma.category.findMany();
}

export default async function OrderSidebar() {

    const categories = await getCategories()

    return (
        <aside className="md:w-72 md:h-screen md:overflow-y-auto bg-white dark:bg-neutral-800">
            <Logo />
            <nav className='mt-10'>
                {categories.map(category => ( 
                    <CategoryIcon 
                     key={category.id}
                     category={category}
                    />
                ))}
            </nav>
            <div className='my-6'>
                <ThemeToggle />
            </div>
        </aside>
    )
}