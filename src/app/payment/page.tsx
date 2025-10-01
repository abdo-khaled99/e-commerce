'use client'
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { CartContext } from "@/context/CartContext"
import { cashPayment, onlinePayment } from "@/lib/services/payment.services"
import { useRouter } from "next/navigation"
import { FormEvent, use, useContext, useState } from "react"
import { set } from "zod"
import { de } from "zod/locales"


export default function PaymentPage(){

    const router = useRouter()
    const [PaymentMethod,setPaymentMethod] = useState<'cash'|'online'>('cash')
    const{ cartId,setCartItems,setNumOfCartItems,setTotalPrice,setCartId } = useContext(CartContext)
    const [form,setForm] = useState({
        details:'',
        phone:0,
        city:''
    })

    async function handleForm(e:FormEvent){
        e.preventDefault()
        if(PaymentMethod === 'cash'){
            const cashData = await cashPayment(cartId,form)
            console.log(cashData)
            if(cashData.success){
                setCartItems([])
                setNumOfCartItems(0)
                setTotalPrice(0)
                setCartId(null)
                router.push('/')
                
            } else{
                const onlineData = await onlinePayment(cartId,form)
                if(onlineData.session){
                    window.location.href = onlineData.session.url
                }
                return onlineData
            }
        }
    }

    return <main className="shadow rounded w-1/2 my-4 p-3">
        <h1 className="my-3 ">Payment</h1>
        <div>
            <div>
                <label htmlFor="cash" className="mx-2">Cash</label>
                <input type="radio" id="cash" name="payment" onChange={()=>{
                    setPaymentMethod('cash')
                }} />
            </div>
            <div>
                <label htmlFor="online" className="mx-2">Online</label>
                <input type="radio" id="online" name="payment" onChange={()=>{
                    setPaymentMethod('online')
                }} />
            </div>
            
        </div>
        <form onSubmit={handleForm} >
            <div>
                <Input type="text" placeholder="Enter Your Details" className="p-4 mt-3" 
                onChange={(e)=>{
                    setForm({...form,details:e.target.value})
                }}
                />
            </div>
            <div>
                <Input type="tel" placeholder="Enter Your Phone" className="p-4 mt-3" 
                onChange={(e)=>{
                    setForm({...form,phone:e.target.value})}}/>
            </div>
            <div>
                <Input type="text" placeholder="Enter Your City" className="p-4 mt-3" 
                onChange={(e)=>{
                    setForm({...form,city:e.target.value})}}/>
            </div>
            <Button type="submit" variant={'default'} className="my-3">Submit</Button>
        </form>


    </main>
}