import React from 'react'
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import Image from 'next/image'
import { ProductType } from '@/types/product.types'
import AddToCart from '@/CartActions/addToCart.actions'
import AddBtn from '../AddBtn/AddBtn'
export default function Singleproduct({product} : {product : ProductType}) {
  return <>
    <div  className='xl:w-1/5 lg:w-1/4 md:w-1/2 w-full'>
          <div className="prod p-4">
            
              <Card className='gap-2 p-2'>
                <Link href={`/products/${product.id}`}>
            <CardHeader>
              <CardTitle>
                <Image width={500} height={500} src={product.imageCover} alt="" />
              </CardTitle>
              <CardDescription className='text-emerald-500'>{product.category.name}</CardDescription>
            </CardHeader>
            <CardContent className='font-bold'>
              <p className='line-clamp-2'>{product.title}</p>
            </CardContent>
            <CardFooter>
              <div className='flex justify-between w-full'>
                  <span>{product.price} EGP</span>
                  <span>{product.ratingsAverage} <i className='fas fa-star text-yellow-500'></i></span>
              </div>
            </CardFooter>
            </Link>
            <AddBtn id={product.id}/>
          </Card>
            
          </div>
        </div>
  </>
}
