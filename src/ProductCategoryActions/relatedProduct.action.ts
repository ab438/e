"use server"
export default async function getRelatedProducts(cartId : string) {
    let res = await fetch(`https://ecommerce.routemisr.com/api/v1/products?category[in]=${cartId}`)
    let payload = await res.json()
    return payload
}