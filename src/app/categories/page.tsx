"use client";
import React, { useEffect, useState } from "react";
import axios from "axios";
import Link from "next/link";

export default function CategoriesList() {
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    axios
      .get("https://ecommerce.routemisr.com/api/v1/categories")
      .then((res) => setCategories(res.data.data))
      .catch((err) => console.error(err));
  }, []);

  return (
    <div className="grid grid-cols-3 gap-4 p-4">
      {categories.map((cat: any) => (
        <Link
          key={cat._id}
          href={`/categories/${cat._id}`} // هيفتح صفحة التفاصيل
          className="border rounded p-4 hover:shadow-lg"
        >
          <img src={cat.image} alt={cat.name} className="h-40 w-full object-cover"/>
          <h3 className="text-lg font-bold mt-2">{cat.name}</h3>
        </Link>
      ))}
    </div>
  );
}
