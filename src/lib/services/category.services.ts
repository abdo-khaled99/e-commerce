import {ICategoryResponse} from '../interfaces/category'
export async function getAllCategories(){
    const response = await fetch("https://ecommerce.routemisr.com/api/v1/categories")
    

    if(!response.ok){
        console.log('Error from categories')
    } else {
        const data : ICategoryResponse  = await response.json()
        return data
    }
}