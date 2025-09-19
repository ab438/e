"use client"
import React, { useContext, useEffect, useState } from 'react'
import getloggedusercart from '@/CartActions/getUserCart.action'
import RemoveitemFromCart from '@/CartActions/removeCartitem'
import { toast } from 'sonner'
import UpadteCartQuantity from '@/CartActions/updateCartQuantity.action'
import { Button } from '@/components/ui/button'
import ClearCart from '@/CartActions/clearCartitem.action'
import { cartcontext } from '@/context/CartContext'
import { CartProductType } from '@/types/cart.type'
import  Link  from 'next/link';
export default  function Cart() {
  const [products, setproducts] = useState([])
  const [isLoading, setLoading] = useState(true)
  const [removeDetails, setremoveDetails] = useState(false)
  const [updatedisaple, setupdatedisaple] = useState(false)
  const [updateloading, setupdateloading] = useState(false)
  const [currentId, setcurrent] = useState("")
  const {numbercartitem, setnumbercartitem} = useContext(cartcontext)
  const [total , settotal] = useState(0)
  const [cartId, setcartId] = useState("")
  async function updateproduct(id:string, count : string, sign : string) {
    setcurrent(id)
    setupdatedisaple(true)
    setupdateloading(true)
    setremoveDetails(true)
    let res = await UpadteCartQuantity(id,count)
    if(res.status === "success"){
      setproducts(res.data.products);
      toast.success("Quantity updated successfully", {
        position : "top-center",
        duration : 2000,
      })
      if(sign === "+"){
        setnumbercartitem(numbercartitem + 1)
      }else if(sign === "-"){
        setnumbercartitem(numbercartitem - 1)
      }
      getusercart()
      setupdateloading(false)
      setupdatedisaple(false)
      setremoveDetails(false)
    }else{
      toast.error("cant updated the quantity", {
        position : "top-center",
        duration : 2000,
      })
      setupdateloading(false)
      setupdatedisaple(false)
      setremoveDetails(false)
    }
  }
  async function deleteproduct(id:string){
    setremoveDetails(true)
    setupdatedisaple(true)
    let res = await RemoveitemFromCart(id)
    if(res.status === "success"){
      setproducts(res.data.products);
      toast.success("Product deleted successfully", {
        position : "top-center",
        duration : 2000
      });
      let sum = 0
      res.data.products.forEach((product : CartProductType) => {
        sum += product.count
      })
      getusercart()
      setnumbercartitem(sum)
      setremoveDetails(false)
      setupdatedisaple(false)
      }else{
        toast.error("Cant delete this product now!", {
        position : "top-center",
        duration : 2000
        });
        setremoveDetails(false)
        setupdatedisaple(false)
      }
  }
  async function getusercart() {
    try{
      let res = await getloggedusercart()
      if(res.status === "success"){
        settotal(res.data.totalCartPrice)
        setcartId(res.data._id)
        setproducts(res.data.products)
        setLoading(false)
      }
    }
    catch(err) {
        console.log(err);
        setLoading(false)
    }
  }
  async function clear() {
    let res = await ClearCart()
    if(res.message === "success"){
      setproducts([])
    }
  }
  useEffect(() => {
    getusercart()
  }, [])

  if(isLoading){
    return <div className="spinner h-screen flext justify-center items-center"></div>
  }
  return (
    <>
      {products.length > 0 ? (
        <div className='w-2/3 mx-auto my-12'>
        <div className='flex justify-end'><Button onClick={() => clear()} className='cursor-pointer bg-red-500 my-4 hover:bg-red-700'>Clear Cart item</Button></div>
      <div className="relative overflow-x-auto shadow-md sm:rounded-lg">
        <h1 className='text-center text-3xl font-bold text-emerald-600 my-4'>Total Cart Price {total}</h1>
        <table className="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400">
          <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
            <tr>
              <th scope="col" className="px-16 py-3">
                <span className="sr-only">Image</span>
              </th>
              <th scope="col" className="px-6 py-3">
                Product
              </th>
              <th scope="col" className="px-6 py-3">
                Qty
              </th>
              <th scope="col" className="px-6 py-3">
                Price
              </th>
              <th scope="col" className="px-6 py-3">
                Action
              </th>
            </tr>
          </thead>
          <tbody>
              {products.map((product : CartProductType) =>  
              <tr key={product._id} className="bg-white border-b dark:bg-gray-800 dark:border-gray-700 border-gray-200 hover:bg-gray-50 dark:hover:bg-gray-600">
              <td className="p-4">
                <img src={product.product.imageCover} className="w-16 md:w-32 max-w-full max-h-full" alt="Apple Watch" />
              </td>
              <td className="px-6 py-4 font-semibold text-gray-900 dark:text-white">
                {product.product.title}
              </td>
              <td className="px-6 py-4">
                <div className="flex items-center">
                  <button disabled={updatedisaple} onClick={() => updateproduct(product.product.id, `${product.count - 1}`, "-")} className="inline-flex items-center justify-center p-1 me-3 text-sm font-medium h-6 w-6 text-gray-500 bg-white border border-gray-300 rounded-full focus:outline-none hover:bg-gray-100 focus:ring-4 focus:ring-gray-200 dark:bg-gray-800 dark:text-gray-400 dark:border-gray-600 dark:hover:bg-gray-700 dark:hover:border-gray-600 dark:focus:ring-gray-700" type="button">
                    <span className="sr-only">Quantity button</span>
                    <svg className="w-3 h-3" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 18 2">
                      <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M1 1h16" />
                    </svg>
                  </button>
                  <div>
                    {product.product.id === currentId ? (
                      updateloading ?(
                        <i className='fas fa-spinner fa-spin'></i>
                      ) : (
                        <span>{product.count}</span>
                      )
                    ) : (
                      <span>{product.count}</span>
                    )}
                    
                  </div>
                  <button disabled={updatedisaple}  onClick={() => updateproduct(product.product.id, `${product.count + 1}`, "+")} className="inline-flex items-center disabled:bg-slate-300 justify-center h-6 w-6 p-1 ms-3 text-sm font-medium text-gray-500 bg-white border border-gray-300 rounded-full focus:outline-none hover:bg-gray-100 focus:ring-4 focus:ring-gray-200 dark:bg-gray-800 dark:text-gray-400 dark:border-gray-600 dark:hover:bg-gray-700 dark:hover:border-gray-600 dark:focus:ring-gray-700" type="button">
                    <span className="sr-only">Quantity button</span>
                    <svg className="w-3 h-3" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 18 18">
                      <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 1v16M1 9h16" />
                    </svg>
                  </button>
                </div>
              </td>
              <td className="px-6 py-4 font-semibold text-gray-900 dark:text-white">
                {product.price * product.count} EGP
              </td>
              <td className="px-6 py-4">
                <button disabled={removeDetails} className='text-red-500 disabled:bg-slate-900 disabled:p-2 disabled:rounded-2xl disabled:text-white font-bold' onClick={() => deleteproduct(product.product.id)}>Remove</button>
              </td>
            </tr>)}
          </tbody>
        </table>
      </div>
      <Link href={`/checkout/${cartId}`}>
          <Button className='bg-blue-600 text-white w-full cursor-pointer my-4 p-6 hover:bg-blue-700'>Check Now</Button>
      </Link>
    </div>
      ) : (
        <h1 className='text-center text-3xl text-red-500 font-bold my-12 '>No products added yet !</h1>
      )}
    </>
  )
}
 