import { IProduct } from "@/lib/interfaces/product";
import { Star } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import AddToCartBTN from "./AddToCartBTN";

export default function ProductCard({product}:{product: IProduct}){

    return <>
    <Link href={`/${product._id}`} className="border border-gray-100 shadow p-3">
        <Image src={product.imageCover} alt={product.title} width={250} height={200} />
        <p className="text-gray-500">{product.category.name}</p>
        <h5>{product.title}</h5>
        <div className="flex justify-between">
            <div>{product.price} EGP</div>
            <div><Star className="inline text-amber-300 me-2" fill="yellow" size={18}/>{product.ratingsAverage}</div>
        </div>

    </Link>
    <AddToCartBTN productId={product._id}/>
    </>
}