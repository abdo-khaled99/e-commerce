'use client'
import { useEffect, useState } from "react";

import Image from "next/image";
import { deleteWhishlist, getLoggedWishlist } from "@/lib/services/wishlist.services";

export default function WishlistPage() {
  const [wishlist, setWishlist] = useState<any[]>([]);

  useEffect(() => {
    getLoggedWishlist().then((data) => {
      if (Array.isArray(data)) {
        setWishlist(data);
      } else if (Array.isArray(data?.wishlist)) {
        setWishlist(data?.wishlist);
      } else {
        setWishlist([]);
      }
    });
  }, []);

  const handleRemove = async (id: string) => {
    const data = await deleteWhishlist(id);
    if (Array.isArray(data)) {
      setWishlist(data);
    } else if (Array.isArray(data.wishlist)) {
      setWishlist(data.wishlist);
    }
  };

  return (
    <div className="p-5">
      <h1 className="text-2xl font-bold mb-6 text-center">Wislist Menu</h1>

      {wishlist.length === 0 ? (
        <p className="text-center text-gray-500">Wislist</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {wishlist.map((item) => (
            <div key={item.id} className="border p-3 rounded-lg shadow">
              <Image src={item.image} alt={item.name} width={200} height={200}/>
              <h2 className="text-lg font-bold mt-2">{item.name}</h2>
              <p>${item.price}</p>
              <button 
                onClick={() => handleRemove(item.id)}
                className="mt-2 px-3 py-1 bg-red-500 text-white rounded"
              >
                Delete
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}