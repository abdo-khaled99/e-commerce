import { getMyToken } from "@/utilitis/getMyToken"
import toast from "react-hot-toast"

export async function addProductToCart(productId:string) {

    const token = await getMyToken()

    const response = await fetch("https://ecommerce.routemisr.com/api/v1/cart",{
        method:"POST",
        headers:{
            token,
            "Content-Type":"application/json"
        },
        body: JSON.stringify({productId,})
    })
    const cartItem = await response.json()
    if(response.ok){
        toast.success("Product added to cart")
        console.log(cartItem)
        return cartItem
    } else {
        console.log('error')
    }
}

export async function deleteSpeceficCart(productId:string) {

    const token = await getMyToken()

    const response = await fetch(`https://ecommerce.routemisr.com/api/v1/cart/${productId}`,{
        method:"DELETE",
        headers:{
            token,
        }
    })
    const cartItem = await response.json()
    if(response.ok){
        console.log(cartItem)
        return cartItem
    } else {
        console.log('error')
    }

}

export async function updateCartItem({productId,count}:{productId:string,count:number}) {

    const token = await getMyToken()    

    const response = await fetch(`https://ecommerce.routemisr.com/api/v1/cart/${productId}`,{
        method:"PUT",
        headers:{
            token,
            "Content-Type":"application/json"
        },
        body: JSON.stringify({count: count.toString(),})
    })
    const cartItem = await response.json()
    if(response.ok){
        console.log(cartItem)
        return cartItem
    } else {
        console.log('error')
    }
  

}

export async function getLoggedCart() {
    const token = await getMyToken()

    const response = await fetch("https://ecommerce.routemisr.com/api/v1/cart",{
        method:"GET",
        headers:{
            token,
        }
    })
    const cartItem = await response.json()
    if(response.ok){
        console.log(cartItem)
        return cartItem
    } else {
        console.log('error')
    }
}