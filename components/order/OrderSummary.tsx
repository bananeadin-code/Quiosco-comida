"use client"

import { useStore } from "@/src/store"
import ProductDetails from "./ProductDetails"
import { useMemo } from "react"
import { formatCurrency } from "@/src/utils"
import { createOrder } from "@/actions/create-order-action"
import { OrderSchema } from "@/src/schema"
import { toast } from "react-toastify"

export default function OrderSummary() {

    const order = useStore((state) => state.order)
    const clearOrder = useStore((state) => state.clearOrder)

    const total = useMemo(() => order.reduce((total, item) => total + (item.quantity * item.price), 0), [order])

    const handleCreateOrder = async (formData: FormData) => {
        const data = {
            name : formData.get('name'),
            total,
            order
        }

        const result = OrderSchema.safeParse(data)
        if(!result.success) {
            result.error.issues.forEach((issue) => {
                toast.error(issue.message)
            })
            return
        }

        const response = await createOrder(data)
        if(response?.errors) {
            response.errors.forEach((issue) => {
                toast.error(issue.message)
            })
        }

        toast.success('Pedido realizado correctamente')
        clearOrder()

    }

    return (
        <aside className="md:h-screen md:overflow-y-scroll md:w-64 lg:w-96 p-5">
            <h1 className="text-4xl text-center font-black">Mi pedido</h1>

            {order.length === 0 ? <p className="text-center mt-10">El pedido está vacío</p> : (
                <div className="mt-10">
                    {order.map(item => (
                        <ProductDetails 
                         key={item.id}
                         item={item}
                        />
                    ))}

                    <p className="text-2xl mt-10 text-center">
                        Total a pagar: {''}
                        <span className="font-bold">{formatCurrency(total)}</span>
                    </p>

                    <form 
                     className="w-full mt-10 space-y-5"
                     action={handleCreateOrder}
                    >

                        <input 
                         type="text"
                         placeholder="Tu nombre"
                         className="bg-white border border-gray-100 dark:bg-neutral-800 dark:border-neutral-700 dark:placeholder-neutral-400 p-2 w-full" 
                         name="name"
                        />

                        <input type="submit" 
                         className="py-2 font-bold rounded uppercase text-white bg-black dark:bg-neutral-100 dark:text-neutral-900 dark:hover:bg-white w-full text-center cursor-pointer"
                         value="Confirmar pedido"
                        />
                    </form>

                </div>
            )}
        </aside>
    )
}