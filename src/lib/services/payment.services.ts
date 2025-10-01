import { getMyToken } from "@/utilitis/getMyToken";

export async function cashPayment(cartId:string,form:{details:string,phone:number,city:string}){
    const token = await getMyToken()
    const response = await fetch(`https://ecommerce.routemisr.com/api/v1/orders/${cartId}`,
        {
            method:'POST',
            headers:{
                'cpntent-type':'application/json',
                token,
            },
            body:JSON.stringify({
                shippingAddress:form,
                
            })
        })
        const cashData = await response.json()
        console.log(cashData)
        return cashData
    
}

export async function onlinePayment(cartId:string,form:{details:string,phone:number,city:string}){

    const token = await getMyToken()
    const response = await fetch(`https://ecommerce.routemisr.com/api/v1/orders/checkout-session/${cartId}?url=http://localhost:3000`,
        {
            method:'POST',
            headers:{
                'cpntent-type':'application/json',
                token,
            },
            body:JSON.stringify({
                shippingAddress:form,
                
            })
        })
        const cashData = await response.json()
        console.log(cashData)
        return cashData
}



