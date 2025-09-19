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

type ChangeMyPasswordFormValues = {
  currentPassword: string;
  password: string;
  rePassword: string;
};

export default function ChangeMyPasswordForm() {
  const router = useRouter();
  const form = useForm<ChangeMyPasswordFormValues>({
    defaultValues: {
      currentPassword: "",
      password: "",
      rePassword: ""
    }
  });

  const handleChangePassword = async (values: ChangeMyPasswordFormValues) => {
    if (values.password !== values.rePassword) {
      toast.error("كلمة المرور الجديدة وتأكيدها غير متطابقين");
      return;
    }

    try {
      // هات التوكن من localStorage أو المكان اللى خزنت فيه وقت تسجيل الدخول
      const token = localStorage.getItem("token");
      if (!token) {
        toast.error("لا يوجد مستخدم مسجل دخول");
        return;
      }

      const res = await axios.put(
        "https://ecommerce.routemisr.com/api/v1/users/changeMyPassword",
        {
          currentPassword: values.currentPassword,
          password: values.password,
          rePassword: values.rePassword
        },
        {
          headers: {
            token,
            "Content-Type": "application/json"
          }
        }
      );

      toast.success(res.data?.message || "تم تغيير كلمة المرور بنجاح", {
        position: "top-center",
        duration: 2000
      });

      // مثلاً توجه المستخدم لصفحة تسجيل الدخول بعد التغيير
      setTimeout(() => router.push("/login"), 1500);
    } catch (err: any) {
      const msg =
        err.response?.data?.message ||
        "حدث خطأ أثناء تغيير كلمة المرور";
      toast.error(msg, { position: "top-center", duration: 3000 });
    }
  };

  return (
    <div className="w-11/12 sm:w-2/3 md:w-1/2 mx-auto my-12">
      <h1 className="text-2xl text-center font-bold my-4">
        Change Password Page
      </h1>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(handleChangePassword)}>
          <FormField
            control={form.control}
            name="currentPassword"
            render={({ field }) => (
              <FormItem>
                <FormLabel>currentPassword</FormLabel>
                <FormControl>
                  <Input
                    type="password"
                    placeholder="••••••••"
                    {...field}
                  />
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
                <FormLabel>password</FormLabel>
                <FormControl>
                  <Input
                    type="password"
                    placeholder="••••••••"
                    {...field}
                  />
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
                <FormLabel>rePassword</FormLabel>
                <FormControl>
                  <Input
                    type="password"
                    placeholder="••••••••"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <Button className="mt-4 w-full">Change Password</Button>
        </form>
      </Form>
    </div>
  );
}
