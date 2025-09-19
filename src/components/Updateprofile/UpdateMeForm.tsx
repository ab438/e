"use client";
import React, { useEffect } from "react";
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
import { useSession } from "next-auth/react";

type UpdateMeFormValues = {
  name?: string;
  email?: string;
  phone?: string;
  // أضف حقول حسب اللي الـ API بيدعمها
};

export default function UpdateMeForm() {
  const { data: session } = useSession();
  const router = useRouter();

  const form = useForm<UpdateMeFormValues>({
    defaultValues: {
      name: session?.user?.name || "",
      email: session?.user?.email || "",
      phone: session?.user?.phone || ""
    }
  });

  useEffect(() => {
    // لو عايز تأكد إن القيم الأولية تتحدث لما session تتغير
    if (session) {
      form.reset({
        name: session.user?.name || "",
        email: session.user?.email || "",
        phone: session.user?.phone || ""
      });
    }
  }, [session, form]);

  async function handleUpdate(values: UpdateMeFormValues) {
    try {
      const token = localStorage.getItem("token"); // أو أي مكان بتخزن فيه التوكن
      if (!token) {
        toast.error("You must be logged in to update your profile");
        return;
      }

      const res = await axios.put(
        "https://ecommerce.routemisr.com/api/v1/users/updateMe",
        values,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json"
          }
        }
      );

      toast.success(res.data?.message || "Profile updated successfully", {
        position: "top-center",
        duration: 2000
      });

      // ممكن تحدث الـ session أو تعيد جلب بيانات المستخدم
      // router.push(...) أو تعمل حاجة تانية بناء على مشروعك
    } catch (err: any) {
      const msg =
        err.response?.data?.message || "Error updating profile";
      toast.error(msg, { position: "top-center", duration: 3000 });
    }
  }

  return (
    <div className="w-11/12 sm:w-2/3 md:w-1/2 mx-auto my-12">
      <h1 className="text-2xl text-center font-bold mb-4">Update Profile page</h1>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(handleUpdate)} className="space-y-4">
          <FormField
            control={form.control}
            name="name"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Name</FormLabel>
                <FormControl>
                  <Input type="text" {...field} />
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
                <FormLabel>Email</FormLabel>
                <FormControl>
                  <Input type="email" {...field} />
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
                <FormLabel>Phone</FormLabel>
                <FormControl>
                  <Input type="text" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <Button className="mt-4 w-full">Update Profile</Button>
        </form>
      </Form>
    </div>
  );
}
