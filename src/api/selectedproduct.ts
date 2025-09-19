import React from 'react'
export default async function selectedproduct(id) {
    // Fetch the product details
    let res = await fetch(`https://ecommerce.routemisr.com/api/v1/products/${id}`);
    let {data} = await res.json();
    return data;
}
