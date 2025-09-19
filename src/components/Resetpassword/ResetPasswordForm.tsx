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

type ResetPasswordFormValues = {
  email: string;
  newPassword: string;
};

export default function ResetPasswordForm() {
  const router = useRouter();
  const form = useForm<ResetPasswordFormValues>({
    defaultValues: {
      email: "",
      newPassword: ""
    }
  });

  const handleResetPassword = async (values: ResetPasswordFormValues) => {
    try {
      // إعادة تعيين كلمة المرور مع email + resetCode
      const res = await axios.put(
        "https://ecommerce.routemisr.com/api/v1/auth/resetPassword",
        {
          email: values.email,
          resetCode: values.resetCode,
          newPassword: values.newPassword
        }
      );

      toast.success(res.data.message || "Password reset successfully", {
        position: "top-center",
        duration: 2000
      });

      // توجيه المستخدم لتسجيل الدخول بعد التغيير
      setTimeout(() => router.push("/login"), 2000);
    } catch (err: any) {
      toast.error(
        err.response?.data?.message || "حدث خطأ أثناء إعادة تعيين كلمة المرور",
        { position: "top-center", duration: 2000 }
      );
    }
  };

  return (
    <div className="w-1/2 mx-auto my-12">
      <h1 className="text-3xl text-center font-bold my-4">Reset Password</h1>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(handleResetPassword)}>
          {/* Email */}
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

          {/* New Password */}
          <FormField
            control={form.control}
            name="newPassword"
            render={({ field }) => (
              <FormItem>
                <FormLabel>New Password:</FormLabel>
                <FormControl>
                  <Input type="password" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <Button className="mt-4 w-full">Reset Password</Button>
        </form>
      </Form>
    </div>
  );
}
