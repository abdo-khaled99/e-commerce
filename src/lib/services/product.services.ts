import { IProduct, IProductResponse } from "../interfaces/product"

export async function getAllProducts(){
    const response = await fetch("https://ecommerce.routemisr.com/api/v1/products")

    if(!response.ok){
        console.log('Error from products')
    } else {
        const data: IProductResponse = await response.json()
        return data
    }
}

export async function getProductDetails(id:string){
    const response = await fetch("https://ecommerce.routemisr.com/api/v1/products/"+id)
    const data : { data: IProduct} = await response.json()
    console.log(data)
    return data
}