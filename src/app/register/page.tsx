"use client"
import React from 'react';
import { useForm } from 'react-hook-form';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Button } from "@/components/ui/button"
import { zodResolver } from '@hookform/resolvers/zod';
import { registerschema, registerschemaType } from '@/schema/register.schema';
import axios from 'axios';
import { toast } from 'sonner';
import { useRouter } from 'next/navigation';
export default function Register() {
  let navi = useRouter()
  const form = useForm<registerschemaType>({
    defaultValues: {
      name: '',
      email: '',
      password: '',
      rePassword: '',
      phone: ''
    },
    resolver : zodResolver(registerschema)
  });
  async function handleregister(values : registerschemaType){
    try{
      let res = await axios.post("https://ecommerce.routemisr.com/api/v1/auth/signup", values)
      if(res.data.message == "success"){
        toast.success("You Registered Successfully", {position: "top-center", duration : 3000})
        navi.push("/login")
      }
    }
    catch(err){
      toast.error(err.response.data.message, {position: "top-center", duration : 3000});
      
    }
  }
  return (
    <div className="w-1/2 mx-auto my-12">
      <h1 className='text-3xl text-center font-bold my-4'>Register Page</h1>
      <Form {...form}>
          <form onSubmit={form.handleSubmit(handleregister)}>
              <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Name:</FormLabel>
                  <FormControl>
                    <Input type='text' {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Email:</FormLabel>
                  <FormControl>
                    <Input type='email' {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="password"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Password:</FormLabel>
                  <FormControl>
                    <Input type='password' {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="rePassword"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>rePassword:</FormLabel>
                  <FormControl>
                    <Input type='password' {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="phone"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>phone:</FormLabel>
                  <FormControl>
                    <Input type='tel' {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button className='mt-4 cursor-pointer w-full'>Register Now</Button>
          </form>
      </Form>
    </div>
  );
}
