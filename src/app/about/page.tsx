import { getServerSession } from "next-auth"
import { options } from "../api/auth/[...nextauth]/route"

export default async function Categories(){

    const x = await getServerSession(options)
    console.log(x);
    

    return <>
    </>
}