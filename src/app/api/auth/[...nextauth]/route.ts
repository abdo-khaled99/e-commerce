import NextAuth, { AuthOptions } from "next-auth"
import CredentialsProvider from "next-auth/providers/credentials"

const authOptions : AuthOptions = {
 providers:[
    CredentialsProvider({
        name:'Credentials',
        credentials:{
            email:{label:'Email',type:'text'},
            password:{label:'Password',type:'password'}},
            async authorize(credentials){
                const response = await fetch(`https://ecommerce.routemisr.com/api/v1/auth/signin`,{
                    method:'POST',
                    body:JSON.stringify(credentials),
                    headers:{
                        'Content-Type':'application/json'}})
                const data = await response.json();
                if(response.ok && data){
                    console.log('LOGIN: login success, returning data')
                    return data
                } else {
                    console.error('LOGIN: login FAILED, returning null')
                    return null
                }
            }
    })
 ],
 session:{
    strategy:'jwt'
 },
 secret: process.env.AUTH_SECRET,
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

const handler = NextAuth(authOptions)

export {handler as GET, handler as POST, authOptions}

