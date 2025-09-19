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

type VerifyResetCodeForm = {
  resetCode: string;
};

export default function VerifyResetCodeForm() {
  const router = useRouter();
  const form = useForm<VerifyResetCodeForm>({
    defaultValues: {
      resetCode: ""
    }
  });

  async function handleVerifyCode(values: VerifyResetCodeForm) {
    try {
      const res = await axios.post(
        "https://ecommerce.routemisr.com/api/v1/auth/verifyResetCode",
        {
          resetCode: values.resetCode // زي ما موضح في الـ API
        }
      );

      toast.success(res.data.message || "Code verified successfully", {
        position: "top-center",
        duration: 2000
      });

      // بعد التحقق ممكن توجه المستخدم لصفحة إعادة تعيين كلمة السر
      setTimeout(() => router.push("/reset-password"), 2000);
    } catch (err: any) {
      toast.error(
        err.response?.data?.message || "حدث خطأ أثناء التحقق من الكود",
        { position: "top-center", duration: 2000 }
      );
    }
  }

  return (
    <div className="w-1/2 mx-auto my-12">
      <h1 className="text-3xl text-center font-bold my-4">Verify Reset Code</h1>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(handleVerifyCode)}>
          <FormField
            control={form.control}
            name="resetCode"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Verification Code:</FormLabel>
                <FormControl>
                  <Input type="text" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <Button className="mt-4 cursor-pointer w-full">
            Verify Code
          </Button>
        </form>
      </Form>
    </div>
  );
}
