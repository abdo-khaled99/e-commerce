import NextAuth, { AuthOptions } from "next-auth"
import CredentialsProvider from "next-auth/providers/credentials"

export const options : AuthOptions = {
 providers:[
    CredentialsProvider({
        name:'Credentials',
        credentials:{
            email:{label:'Email',type:'text'},
            password:{label:'Password',type:'password'}},
            async authorize(credentials,req){
                const response = await fetch(`https://ecommerce.routemisr.com/api/v1/auth/signin`,{
                    method:'POST',
                    body:JSON.stringify(credentials),
                    headers:{
                        'Content-Type':'application/json'}})
                const data = await response.json();
                if(response.ok && data){
                    return data
                } else {
                    return null
                }
            }
    })
 ],
 session:{
    strategy:'jwt'
 },
 secret: process.env.NEXTAUTH_SECRET,
 pages:{
    signIn:'/login',
 },
 callbacks:{
    async jwt({token,user}){
        return {...token,...user}
    },
    async session({session,token}){
        return {...session,...token}
    }
    
 }
}

const handler = NextAuth(options)

export {handler as GET, handler as POST}