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
import axios from 'axios';
import { toast } from 'sonner';
import { useRouter } from 'next/navigation';
import { loginschema, loginschemaType } from '@/schema/login.schema';
import { signIn } from "next-auth/react";
import Link from 'next/link';
export default function Login() {
  let navi = useRouter()
  const form = useForm<loginschemaType>({
    defaultValues: {
      email: '',
      password: '',
    },
    resolver : zodResolver(loginschema)
  });
  async function handlelogin(values : loginschemaType){
    let response = await signIn("credentials", {
      email : values.email,
      password : values.password,
      redirect : false,
      callbackUrl : "/"
    })
    if(response?.ok){
      toast.success("You Logged in successfully", {position : "top-center", duration : 2000})
      window.location.href = "/"
    }else{
      toast.error(response?.error, {position : "top-center", duration : 2000})
    }
  }
  return (
    <div className="w-1/2 mx-auto my-12">
      <h1 className='text-3xl text-center font-bold my-4'>Login Page</h1>
      <Form {...form}>
          <form onSubmit={form.handleSubmit(handlelogin)}>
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
            <Button className='mt-4 cursor-pointer w-full'>Login</Button>
            
          {/* رابط صفحة forgot password */}
          <div className="text-center mt-4">
            <Link href="/Forgetpassword" className="text-blue-600 hover:underline">
              Forgot your password?
            </Link> 
          </div>
          </form>
      </Form>
    </div>
  );
}
