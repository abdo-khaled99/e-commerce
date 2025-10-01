"use client"
import { Input } from "@/components/ui/input";
import { IRegisterBody } from "@/lib/interfaces/auth";
import { useForm } from "react-hook-form";
import * as zod from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { useState } from "react";
import { redirect, useRouter } from "next/navigation";
import { signIn } from "next-auth/react";
import Image from "next/image";

export default function Login(){

    const [errorMsg,setErrorMsg] = useState<null | string>(null)
        const [isLoading,setIsLoading] = useState(false)
        const router = useRouter()
    
        const schema = zod.object({
            email:zod.email({message:"Invalid Email Address"}).nonempty('Email is Required'),
            password:zod.string().nonempty('Password is Required').min(6,{message:"Password must be at least 6 characters"}),
            })
        
        const {register,handleSubmit,formState:{errors}} = useForm({
            defaultValues:{
                
                "email":"ahmedmuttii4012@gmail.com",
                "password":"Ahmed@123",
        },
        resolver: zodResolver(schema),
        mode: "all"})
    
        async function handleLogin(values:{email:string,password:string}){
            setIsLoading(true)
            setErrorMsg('')
           const logIn = signIn('credentials',{
            redirect: false,
            email: values.email,
            password: values.password})
        
           .then((res)=>{
                if(res?.ok){
                    router.push('/')
                }
              }).catch((err)=>{

              setErrorMsg('Something Wrong!')})
            setIsLoading(false)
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
            <form onSubmit={handleSubmit(handleLogin)} className="flex flex-col">  
                <div>
                    <Input type="email" placeholder="Enter Your Email" className="p-4 mt-3" {...register("email")}/>
                    {errors.email?.message && <small className="text-red-600 m-3">{errors.email.message}</small>}
                </div> 
                <div>
                    <Input type="password" placeholder="Enter Your Password" className="p-4 mt-3" {...register("password")}/>
                    {errors.password?.message && <small className="text-red-600 m-3">{errors.password.message}</small>}
                </div>    
                {errorMsg && <p className="text-red-600 my-3 text-center">{errorMsg}</p>}
                <Button disabled={isLoading} type="submit" className="my-3 w-full cursor-pointer" variant={"default"}>
                    {isLoading ? 'Loading ...' : 'Login'}
                </Button>
                <p className="text-gray-700 text-center">Create New Account ... <Link className="font-bold" href={'/signup'}>Sign Up</Link> </p>
            </form>
            </div>
    
        </main>
        </>
}