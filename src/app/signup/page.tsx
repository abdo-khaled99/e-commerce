"use client"
import { Input } from "@/components/ui/input";
import { IRegisterBody } from "@/lib/interfaces/auth";
import { useForm } from "react-hook-form";
import * as zod from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import signupImg from '@/../../../public/images/images.jpg'
import Image from "next/image";
export default function Signup(){

    const [errorMsg,setErrorMsg] = useState<null | string>(null)
    const [isLoading,setIsLoading] = useState(false)
    const router = useRouter()

    const schema = zod.object({
        name:zod.string().nonempty('Name is Required').min(3,{message:"Name must be at least 3 characters"}),
        email:zod.email({message:"Invalid Email Address"}).nonempty('Email is Required'),
        password:zod.string().nonempty('Password is Required').min(6,{message:"Password must be at least 6 characters"}),
        rePassword:zod.string().nonempty('Confirm Password is Required'),
        phone:zod.string().nonempty('Phone is Required').min(11,{message:"Phone must be at least 11 characters"})
        }).refine((values)=>{
            return values.password === values.rePassword
        },{
            message:'Not Match',
            path:['rePassword']
        })
    
    const {register,handleSubmit,formState:{errors}} = useForm({
        defaultValues:{
            "name": "Ahmed Abd Al-Muti",
            "email":"ahmedmuttii4012@gmail.com",
            "password":"Ahmed@123",
            "rePassword":"Ahmed@123",
            "phone":"01010700701"
    },
    resolver: zodResolver(schema),
    mode: "all"})

    async function handleRegister(values:IRegisterBody){
        setIsLoading(true)
        setErrorMsg('')
        const response = await fetch('https://ecommerce.routemisr.com/api/v1/auth/signup',{
            method:'POST',
            body:JSON.stringify(values),
            headers:{
                'Content-Type':'application/json'}

        })
        const data = await response.json();
        
        console.log(data);
        if(data.statusMsg === 'fail'){
            setErrorMsg(data.message)
            setIsLoading(false)
        }
        router.push('/login')
    }


    return <>
    <main className="flex justify-center items-center mx-auto shadow rounded-xl p-4 my-4 border border-gray-100">
        <div className="w-1/2">
             <Image
        src="/images/Untitled.jpg" 
        alt="Signup image"
        width={500}
        height={500}
      />
    
        </div>
        <div className="w-1/2">
            <h1 className="my-3 font-bold text-xl">Register Now</h1>
        <form onSubmit={handleSubmit(handleRegister)} className="flex flex-col">
            <div>
                <Input type="text" placeholder="Enter Your Name" className="p-4 mt-3" {...register("name")}/>
                {errors.name?.message && <small className="text-red-600 m-3">{errors.name.message}</small>}
            </div>  
            <div>
                <Input type="email" placeholder="Enter Your Email" className="p-4 mt-3" {...register("email")}/>
                {errors.email?.message && <small className="text-red-600 m-3">{errors.email.message}</small>}
            </div> 
            <div>
                <Input type="password" placeholder="Enter Your Password" className="p-4 mt-3" {...register("password")}/>
                {errors.password?.message && <small className="text-red-600 m-3">{errors.password.message}</small>}
            </div>  
            <div>
                <Input type="password" placeholder="Confirm Password" className="p-4 mt-3" {...register("rePassword")}/>
                {errors.rePassword?.message && <small className="text-red-600 m-3">{errors.rePassword.message}</small>}
            </div> 
            <div>
                <Input type="tel" placeholder="Enter Your Phone" className="p-4 mt-3" {...register("phone")}/>
                {errors.phone?.message && <small className="text-red-600 m-3">{errors.phone.message}</small>}
            </div>  
            {errorMsg && <p className="text-red-600 my-3 text-center">{errorMsg}</p>}
            <Button disabled={isLoading} type="submit" className="my-3 w-full cursor-pointer" variant={"default"}>
                {isLoading ? 'Loading ...' : 'Sign Up'}
            </Button>
            <p className="text-gray-700 text-center">Already Have Account ... <Link className="font-bold" href={'/login'}>Login</Link> </p>
        </form>
        </div>

    </main>
    </>
}