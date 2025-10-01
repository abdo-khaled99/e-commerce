import { Facebook, Instagram, Linkedin, Twitter } from "lucide-react";
import Link from "next/link";

export default function Footer(){

    return <>
    <main className=" flex justify-around  bg-black text-white p-5 text-center">

        <div className="flex flex-col p-3">
            <h4 className="font-semibold text-lg">Exclusive</h4>
            <p className="my-2">subscribe</p>
            <p>Get 10% off your first order</p>
        </div>

        <div className="flex flex-col p-3">
            <h4 className="font-semibold text-lg">Support</h4>
            <p className="my-2">111 Bijoy sarani, Dhaka, DH 1515, Bangladesh.</p>
            <p>exclusive@gmail.com</p>
            <p  className="my-2">+88015-88888-9999</p>
        </div>

         <div className="flex flex-col p-3">
            <h4 className="font-semibold text-lg">Account</h4>
            <Link href={'/myaccount'} className="my-2">My Account</Link>
            <Link href={'/login'}>Sign In</Link>
            <Link href={'/register'} className="my-2">Register</Link>
            <Link href={'/cart'}>View Cart</Link>
            <Link href={'/wishlist'} className="my-2">My Wishlist</Link>
        </div>

        <div className="flex flex-col p-3">
            <h4 className="font-semibold text-lg">Quick Link</h4>
            <p className="my-2">Privacy Policy</p>
            <p>Terms Of Use</p>
            <p className="my-2">FAQ</p>
            <Link href={'/contact'}>Contact</Link>
        </div>

         <div className="flex flex-col p-3">
            <h4 className="font-semibold text-lg">Download App</h4>
            <div className="my-2">
                <Facebook className="inline me-2"/>
                <Twitter className="inline me-2"/>
                <Instagram className="inline me-2"/>
                <Linkedin className="inline me-2"/>
            </div>
        </div>

    </main>
        
    
    </>
}