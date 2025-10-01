'use client'

import { Button } from "@/components/ui/button";
import { CartContext } from "@/context/CartContext";
import { addProductToCart } from "@/lib/services/cart.services";
import { useContext } from "react";

export default function AddToCartBTN({productId}:{productId:string}){

    const {setCartItems,setNumOfCartItems,setTotalPrice} = useContext(CartContext)

    const handleAddToCart = async()=>{

        const cartData = await addProductToCart(productId)
         if(cartData?.status === "success"){
            setCartItems(cartData?.data?.products)
            setNumOfCartItems(cartData?.numOfCartItems)
            setTotalPrice(cartData?.data?.totalCartPrice)}
    }

    return <>

    <Button className="cursor-pointer bg-red-600 my-3" onClick={handleAddToCart}>Add To Cart</Button>

    </>
}