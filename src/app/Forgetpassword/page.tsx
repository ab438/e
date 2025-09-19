"use client";
import React from "react";
import { useForm } from "react-hook-form";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import axios from "axios";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

type ForgotPasswordForm = {
  email: string;
};

export default function ForgotPasswordForm() {
  const router = useRouter();
  const form = useForm<ForgotPasswordForm>({
    defaultValues: {
      email: ""
    }
  });

  async function handleForgotPassword(values: ForgotPasswordForm) {
    try {
      const res = await axios.post(
        "https://ecommerce.routemisr.com/api/v1/auth/forgotPasswords",
        { email: values.email }
      );

      toast.success(res.data.message || "تم إرسال كود التحقق إلى بريدك", {
        position: "top-center",
        duration: 2000
      });

      // بدل login → وجهه للـ verify-reset-code
      setTimeout(() => router.push("/verify"), 2000);
    } catch (err: any) {
      toast.error(
        err.response?.data?.message || "حدث خطأ أثناء إرسال الكود",
        { position: "top-center", duration: 2000 }
      );
    }
  }

  return (
    <div className="w-1/2 mx-auto my-12">
      <h1 className="text-3xl text-center font-bold my-4">Forget Password</h1>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(handleForgotPassword)}>
          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Email:</FormLabel>
                <FormControl>
                  <Input type="email" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <Button className="mt-4 cursor-pointer w-full">
            Send Reset Code
          </Button>
        </form>
      </Form>
    </div>
  );
}
