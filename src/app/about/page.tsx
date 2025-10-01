import { getServerSession } from "next-auth"
import { options } from "../api/auth/[...nextauth]/route"
import Image from "next/image";
import { Factory, Headset, Instagram, Linkedin, ShieldCheck, Truck, Twitter } from 'lucide-react';

export default async function Categories(){

    // const x = await getServerSession(options)
    // console.log(x);
    

    return <>
    <main className="flex justify-center items-center mx-auto shadow rounded-xl p-4 my-4 border border-gray-100">

        <div className="w-1/2">
        <h2 className="font-semibold text-xl my-2.5">Our Story</h2>
        <p>Launced in 2015, Exclusive is South Asia’s premier online shopping makterplace with an active presense in Bangladesh. Supported by wide range of tailored marketing, data and service solutions, Exclusive has 10,500 sallers and 300 brands and serves 3 millioons customers across the region. 
Exclusive has more than 1 Million products to offer, growing at a very fast. Exclusive offers a diverse assotment in categories ranging  from consumer.</p>
        </div>
        <div className="w-1/2">
            <Image
                    src="/images/Shopping.jpg" 
                    alt="Signup image"
                    width={500}
                    height={500}
                  />
        </div>
    </main>
    <div className="flex justify-evenly items-center my-4">
        <div className=" w-1/4 card border border-gray-100 shadow rounded-xl p-4">
        <div className="inner p-4">
            <div >
                <Image
                    src="/images/Image1.png" 
                    alt="Tom Cruise"
                    width={200}
                    height={200}
                    className="mx-auto"
                  />
            </div>
            <div className="text-center my-2.5">
                <h3 className="font-semibold text-xl">Tom Cruise</h3>
                <p>Founder & Chairman</p>
            </div>
            <div className="text-center my-2.5">
                <Twitter className="inline me-2.5" />
                <Instagram className="inline me-2.5" />
                <Linkedin className="inline me-2.5" />
            </div>
        </div>
        </div>
        <div className="w-1/4 card border border-gray-100 shadow rounded-xl p-4">
        <div className="inner p-4">
            <div >
                <Image
                    src="/images/Image2.png" 
                    alt="Emma Watson"
                    width={250}
                    height={250}
                    className="mx-auto"
                  />
            </div>
            <div className="text-center my-2.5">
                <h3 className="font-semibold text-xl">  Emma Watson</h3>
                <p>Managing Director</p>
            </div>
            <div className="text-center my-2.5">
                <Twitter className="inline me-2.5" />
                <Instagram className="inline me-2.5" />
                <Linkedin className="inline me-2.5" />
            </div>
        </div>
        </div>
        <div className="w-1/4 card border border-gray-100 shadow rounded-xl p-4">
        <div className="inner p-4">
            <div >
                <Image
                    src="/images/Image3.png" 
                    alt="Will Smith"
                    width={200}
                    height={150}
                    className="mx-auto"
                  />
            </div>
            <div className="text-center my-2.5">
                <h3 className="font-semibold text-xl">Wil Smith</h3>
                <p>Product designer</p>
            </div>
            <div className="text-center my-2.5">
                <Twitter className="inline me-2.5" />
                <Instagram className="inline me-2.5" />
                <Linkedin className="inline me-2.5" />
            </div>
        </div>
        </div>

    </div>
    <div className="flex justify-evenly items-center my-4 ">
        <div className="text-center">
            <Truck className="mx-auto" />
            <h3 className="font-semibold text-xl my-2.5">FREE AND FAST DELIVERY</h3>
            <p>Free delivery for all orders over $140</p>
        </div>
        <div className="text-center">
            <Headset className="mx-auto" />
            <h3 className="font-semibold text-xl my-2.5">24/7 CUSTOMER SERVICE</h3>
            <p>Friendly 24/7 customer support</p>
        </div>
        <div className="text-center">
            <ShieldCheck className="mx-auto" />
            <h3 className="font-semibold text-xl my-2.5">MONEY BACK GUARANTEE</h3>
            <p>We reurn money within 30 days</p>
        </div>

    </div>
    </>
}