"use server"

import getMyToken from "@/utilities/getMyToken"

export default async function ClearCart() {
    const token = await getMyToken()
    if(!token) throw new Error("login first")
    let res = await fetch("https://ecommerce.routemisr.com/api/v1/cart", {
    method : "DELETE",
    headers : {token},
    })
    let payload = res.json()
    return payload
}