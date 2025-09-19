'use client'
import { options } from "@/app/api/auth/[...nextauth]/route"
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
import { Heart, ShoppingCart } from "lucide-react"
import { signOut, useSession } from "next-auth/react"
import Link from "next/link"



export default function Navbar(){

    const x = useSession(options)
    console.log(x)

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
            {}  
            <div className="relative w-full max-w-md">
                <input
                    type="search"
                    placeholder="What are you looking for?"
                    className="w-full pl-10 pr-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <span className="absolute left-3 top-2.5 text-gray-400">
                    🔍
                </span>
            </div>
            
            <NavigationMenuItem>
            <Link href="/"><Heart /></Link>
            </NavigationMenuItem>
            <NavigationMenuItem>
            <Link href="/"><ShoppingCart /></Link>
            </NavigationMenuItem>
            <NavigationMenuItem>
            <Link href="/signup">Sign Up</Link>
            </NavigationMenuItem>
            <NavigationMenuItem>
            <Link href="/login">
            Login
            </Link>
            </NavigationMenuItem>
            <NavigationMenuItem>
                <Button onClick={()=>{
                    signOut({callbackUrl:'/'})
                }} variant="default">Logout</Button>
            </NavigationMenuItem>
            
        </NavigationMenuList>
    </NavigationMenu>

    </>
}