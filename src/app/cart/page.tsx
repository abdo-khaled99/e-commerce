'use client'

import { CartContext } from "@/context/CartContext"
import { deleteSpeceficCart, updateCartItem } from "@/lib/services/cart.services"
import Image from "next/image"
import Link from "next/link"
import { useContext } from "react"


export default function CartPage(){

    const {cartItems,totalPrice,setCartItems,setNumOfCartItems,setTotalPrice} = useContext(CartContext)
    const deleteItem = async function(productId:string){
      const cartData = await deleteSpeceficCart(productId) 
      if(cartData?.status === "success"){
            setCartItems(cartData?.data?.products)
            setNumOfCartItems(cartData?.numOfCartItems)
            setTotalPrice(cartData?.data?.totalCartPrice)}
    }

    async function updateCount({productId,count}:{productId:string,count:number}){

      const cartData = await updateCartItem({productId,count})
      if(cartData?.status === "success"){
            setCartItems(cartData?.data?.products)
            setNumOfCartItems(cartData?.numOfCartItems)
            setTotalPrice(cartData?.data?.totalCartPrice)}

    }

    return <>
    
    <div className="pt-10">
    <h1 className="mb-10 text-center text-2xl font-bold">Cart Items</h1>
    <div className="mx-auto max-w-5xl justify-center px-6 md:flex md:space-x-6 xl:px-0">
      <div className="rounded-lg md:w-2/3">
      {cartItems && cartItems.map((product)=>{
        return <div key={product._id} className="justify-between items-center mb-6 rounded-lg bg-white p-6 shadow-md sm:flex sm:justify-start">
          <div className="relative h-40 w-1/4 rounded-lg">
            <Image src={product?.product?.imageCover} alt={product.product.title}
            fill
            className="object-cover"
            >
            </Image>
          </div>
          <div className="sm:ml-4 sm:flex sm:w-full sm:justify-between">
            <div className="mt-5 sm:mt-0">
              <h2 className="text-lg font-bold text-gray-900">{product?.product?.title}</h2>
              <p className="mt-1 text-xs text-gray-700">{product?.product?.category?.name}</p>
            </div>
            <div className="mt-4 flex justify-between sm:space-y-6 sm:mt-0 sm:block sm:space-x-6">
              <div className="flex items-center border-gray-100">
                <span onClick={()=>{
                  updateCount(product.product._id,product.count - 1)
                }} className="cursor-pointer rounded-l bg-gray-100 py-1 px-3.5 duration-100 hover:bg-blue-500 hover:text-blue-50"> - </span>
                <p className="p-2">{product.count}</p>
                <span onClick={()=>{
                  updateCount(product.product._id,product.count + 1)}} className="cursor-pointer rounded-r bg-gray-100 py-1 px-3 duration-100 hover:bg-blue-500 hover:text-blue-50"> + </span>
              </div>
              <div className="flex items-center space-x-4">
                <p className="text-sm">{product.price * product.count} EGP</p>
                <svg onClick={()=>{
                  deleteItem(product.product._id)
                }} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="h-5 w-5 cursor-pointer duration-150 hover:text-red-500">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      }
    )}
        
        
      </div>
      
      <div className="mt-6 h-full rounded-lg border bg-white p-6 shadow-md md:mt-0 md:w-1/3">
        
        <div className="flex justify-between">
          <p className="text-lg font-bold">Total</p>
          <div className="">
            <p className="mb-1 text-lg font-bold">{totalPrice} EGP</p>
            
          </div>
        </div>
        <Link href={"/payment"} className="mt-6 w-full text-center block rounded-md bg-blue-500 py-1.5 font-medium text-blue-50 hover:bg-blue-600">Check out</Link>
      </div>
    </div>
  </div>
    
    </>
    
}