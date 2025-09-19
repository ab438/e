"use client";
import React, { useEffect, useState } from "react";
import axios from "axios";
import Link from "next/link";

type Brand = {
  _id: string;
  name: string;
  description?: string;
  image?: string;
};

export default function BrandsList() {
  const [brands, setBrands] = useState<Brand[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    async function fetchBrands() {
      try {
        setLoading(true);
        const res = await axios.get("https://ecommerce.routemisr.com/api/v1/brands");
        setBrands(res.data.data || []);
        setLoading(false);
      } catch (err) {
        setLoading(false);
        console.error("Error fetching brands:", err);
      }
    }
    fetchBrands();
  }, []);

  if (loading) return <div className="spinner h-screen flext justify-center items-center"></div>;
  if (brands.length === 0) return <p className="text-center my-4">لا توجد ماركات متاحة</p>;

  return (
    <div className="w-3/4 mx-auto my-8">
      <h2 className="text-2xl font-bold mb-4 text-center">Brands</h2>
      <ul className="grid grid-cols-3 gap-4">
        {brands.map((brand) => (
          <Link
            key={brand._id}
            href={`/brands/${brand._id}`}
            className="border rounded p-4 hover:shadow-lg block"
          >
            {brand.image && (
              <img
                src={brand.image}
                alt={brand.name}
                className="h-40 w-full object-cover rounded"
              />
            )}
            <h3 className="text-lg font-semibold mt-2">{brand.name}</h3>
            {brand.description && <p className="text-gray-600">{brand.description}</p>}
          </Link>
        ))}
      </ul>
    </div>
  );
}
