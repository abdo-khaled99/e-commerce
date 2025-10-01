import { IProduct } from "@/lib/interfaces/product"
import { getProductDetails } from "@/lib/services/product.services"
import { Star } from "lucide-react"
import DetailsSlider from "./Details-Slider"
import { notFound } from "next/navigation"


export default async function productDetails({
  params,
}: {
  params: { productId: string }
}){
    // const {id} : {id: string} = await params
    // console.log(id)
    const {data} : {data: IProduct} = await getProductDetails(params.productId)
    if(!data){
        return notFound()
    }
   
    return <>
    
    <main className="flex flex-wrap items-center p-3">
        <div className="w-1/4 ">
        <DetailsSlider images={data?.images??[]}/>
        {/* <Image src={data.imageCover} width={200} height={100} alt={data.title}/> */}
        </div>
        <div className="w-3/4 px-3">
            <h1 className="font-bold text-lg">{data?.title}</h1>
            <p className="my-3">{data?.description}</p>
            <p>{data?.category.name}</p>
            <div className="flex justify-between my-3">
            <div>{data?.price} EGP</div>
            <div><Star className="inline text-amber-300 me-2" fill="yellow" size={18}/>{data?.ratingsAverage}</div>
            </div>
        </div>

    </main>
  
    </>
} 