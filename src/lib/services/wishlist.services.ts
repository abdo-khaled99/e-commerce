import { getMyToken } from "@/utilitis/getMyToken"
import toast from "react-hot-toast"

export async function addProductToWishlist(productId:string) {

    const token = await getMyToken()

    const response = await fetch("https://ecommerce.routemisr.com/api/v1/wishlist",{
        method:"POST",
        headers:{
            token,
            "Content-Type":"application/json"
        },
        body: JSON.stringify({productId,})
    })
    const wishlistItem = await response.json()
    if(response.ok){
        toast.success("Product added to cart")
        console.log(wishlistItem)
        return wishlistItem
    } else {
        console.log('error')
    }
}

export async function getLoggedWishlist() {
    const token = await getMyToken()

    const response = await fetch("https://ecommerce.routemisr.com/api/v1/wishlist",{
        method:"GET",
        headers:{
            token,
        }
    })
    const wishlistItem = await response.json()
    if(response.ok){
        console.log(wishlistItem)
        return wishlistItem
    } else {
        console.log('error')
    }
}

export async function deleteWhishlist(productId:string) {

    const token = await getMyToken()

    const response = await fetch(`https://ecommerce.routemisr.com/api/v1/wishlist/${productId}`,{
        method:"DELETE",
        headers:{
            token,
        }
    })
    const wishlistItem = await response.json()
    if(response.ok){
        console.log(wishlistItem)
        return wishlistItem
    } else {
        console.log('error')
    }

}