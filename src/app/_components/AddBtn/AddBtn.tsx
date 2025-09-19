"use client"
import AddToCart from '@/CartActions/addToCart.actions'
import { Button } from '@/components/ui/button'
import { cartcontext } from '@/context/CartContext'
import React, { useContext } from 'react'
import { toast } from 'sonner'

export default function AddBtn({id} : {id : string}) {
    const {numbercartitem, setnumbercartitem} = useContext(cartcontext)
    async function checkAddProduct(id:string) {
        let res = await AddToCart(id)
        if(res.status === "success"){
            toast.success("Product Added Successfully", {
                position : "top-center",
                duration : 2000,
            })
            setnumbercartitem(numbercartitem + 1)
        }else{
            toast.error(res.message, {
                position : "top-center",
                duration : 2000
            })
        }
    }
  return (
    <>
    <Button className='cursor-pointer w-full' onClick={() => checkAddProduct(id)}>Add To Cart</Button>
    </>
  );
}
