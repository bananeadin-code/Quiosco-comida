import { completeOrder } from "@/actions/complete-order-action"
import { OrderWithProducts } from "@/src/types"
import { formatCurrency } from "@/src/utils"

type OrderCardProps = {
    order: OrderWithProducts
}

export default function OrderCard({ order } : OrderCardProps) {

    return (
        <section
            aria-labelledby="summary-heading"
            className="mt-16 rounded-lg bg-gray-50 dark:bg-neutral-800 px-4 py-6 sm:p-6  lg:mt-0 lg:p-8 space-y-4"
        >
            <p className='text-2xl font-medium text-gray-900 dark:text-neutral-100'>Cliente: {order.name}</p>
            <p className='text-lg font-medium text-gray-900 dark:text-neutral-100'>Productos Ordenados:</p>
            <dl className="mt-6 space-y-4">
                {order.orderProducts.map(product => (
                    <div key={product.id} className="
                    flex items-center gap-2 border-t border-gray-200 dark:border-neutral-700 pt-4">
                        <dt className="flex items-center text-sm text-gray-700 dark:text-neutral-300">
                            <span className="font-black">({product.quantity}){''}</span>
                        </dt>
                        <dd className="text-sm font-medium font-gray-900">{product.product.name}</dd>
                    </div>
                ))}
                <div className="flex items-center justify-between border-t border-gray-200 dark:border-neutral-700 pt-4">
                    <dt className="text-base font-medium text-gray-900 dark:text-neutral-100">Total a Pagar:</dt>
                    <dd className="text-base font-medium text-gray-900 dark:text-neutral-100">{formatCurrency(order.total)}</dd>
                </div>
            </dl>

            <form action={completeOrder}>
                <input 
                 type="hidden"
                 value={order.id}
                 name="order_id" 
                />
                <input
                    type="submit"
                    className="bg-indigo-600 hover:bg-indigo-800 text-white w-full mt-5 p-3 uppercase font-bold cursor-pointer"
                    value='Marcar Orden Completada'
                />
            </form>
        </section>
    )
}
