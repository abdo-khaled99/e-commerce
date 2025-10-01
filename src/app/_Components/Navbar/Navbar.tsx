'use client'
import { authOptions, options } from "@/app/api/auth/[...nextauth]/route"
import { Button } from "@/components/ui/button"
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuIndicator,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  NavigationMenuViewport,
} from "@/components/ui/navigation-menu"
import { CartContext } from "@/context/CartContext"
import { Heart, ShoppingCart } from "lucide-react"
import { signOut, useSession } from "next-auth/react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useContext, useEffect } from "react"



export default function Navbar(){

    const {data} = useSession(authOptions)
    console.log(data)
      
    const {numOfCartItems} = useContext(CartContext)

    return <>
    <NavigationMenu className="bg-gray-100 p-3 flex justify-around max-w-full">
        <NavigationMenuList className="gap-5 font-bold">
            <NavigationMenuItem>
            <Link href="/">Exclusive</Link>
            </NavigationMenuItem>
        </NavigationMenuList>

        <NavigationMenuList className="gap-5 font-bold">
            <NavigationMenuItem>
            <Link href="/">Home</Link>
            </NavigationMenuItem>
            <NavigationMenuItem>
            <Link href="/contact">Contact</Link>
            </NavigationMenuItem>
            <NavigationMenuItem>
            <Link href="/about">About</Link>
            </NavigationMenuItem>
            
    
        </NavigationMenuList>

    
       
       <NavigationMenuList className="gap-5">
               
    <NavigationMenu>  
        <NavigationMenuList> 
            
            {data?.token ? <>
            <div className="relative w-full max-w-md me-2">
                <input
                    type="search"
                    placeholder="What are you looking for?"
                    className="w-full me-2 pl-10 pr-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <span className="absolute left-3 top-2.5 text-gray-400">
                    🔍
                </span>
                </div>
                <NavigationMenuItem>
            <Link href="" className="mx-2"><Heart className="me-2" /></Link>
            </NavigationMenuItem>
            <NavigationMenuItem>
            <Link href="/cart" className="relative ">
            <ShoppingCart className="inline me-2" />
            <span className="absolute -top-4 -end-4 me-2 bg-amber-400 flex justify-center items-center size-6 rounded-full">{numOfCartItems}</span>
            </Link>
            </NavigationMenuItem>
            
            <NavigationMenuItem>
                <Button className="mx-2.5" onClick={()=>{
                    signOut({callbackUrl:'/login'})
                }} variant="default">Logout</Button>
            </NavigationMenuItem>
            
            </>
            
            : <>
            <NavigationMenuItem>
            <Link  href={"/signup"} className="me-2">Sign Up</Link>
            </NavigationMenuItem>
            <NavigationMenuItem>
            <Link  href={"/login"} className="me-2">
            Login
            </Link>
            </NavigationMenuItem>
            
            </>}
            
        </NavigationMenuList>
    </NavigationMenu>   
        
    
       </NavigationMenuList>
    </NavigationMenu>
    </>
}