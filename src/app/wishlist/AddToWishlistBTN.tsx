'use client'

import { addProductToWishlist } from "@/lib/services/wishlist.services";


export default function ProductCard({ product }: { product: any }) {
  const handleAdd = async () => {
    await addProductToWishlist(product);
    alert("Add TO Wishlist");
  };

  return (
    <div className="border p-3 rounded-lg">
      <h3>{product.name}</h3>
      <p>${product.price}</p>
      <button 
        onClick={handleAdd}
        className="bg-pink-500 text-white px-3 py-1 rounded"
      >
        Add to Wishlist
      </button>
    </div>
  );
}
