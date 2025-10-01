'use client'

import { getLoggedCart } from "@/lib/services/cart.services"
import React, { createContext, useEffect, useState } from "react"

export const CartContext = createContext(0)

export function CartContextProvider({children}: {children: React.ReactNode}){

    const [numOfCartItems,setNumOfCartItems] = useState(0)
    const [cartItems,setCartItems] = useState([])
    const [totalPrice,setTotalPrice] = useState(0)
    const [cartId,setCartId] = useState(null)
    

    async function getCartItems(){

        const cartData = await getLoggedCart()
        if(cartData?.status === "success"){
            setCartItems(cartData?.data?.products)
            setNumOfCartItems(cartData?.numOfCartItems)
            setCartId(cartData?.cartId)
            setTotalPrice(cartData?.data?.totalCartPrice)
            console.log(cartData)
        }
        
    }
    useEffect(()=>{
        getCartItems()
    },[])


    return <CartContext.Provider value={{numOfCartItems,setNumOfCartItems,cartItems,setCartItems,totalPrice,setTotalPrice,cartId,setCartId}}>
        {children}
    </CartContext.Provider>
}