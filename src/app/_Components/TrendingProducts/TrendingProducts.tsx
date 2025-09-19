import { IProduct } from "@/lib/interfaces/product"
import { getAllProducts } from "@/lib/services/product.services"
import ProductCard from "../ProductCard/ProductCard"

export default async function TrendingProducts(){
    const {data} : {data : IProduct[]} = await getAllProducts()
    return <>
    <section className="flex flex-wrap">
        {data.map((product)=>{
            return <div key={product._id} className="w-1/4 p-3">
                <ProductCard product={product}/>
            </div>
        })}
    </section>
    </>
}