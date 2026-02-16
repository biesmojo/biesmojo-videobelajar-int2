import React, { useEffect, useState } from "react";
import Card from "../molecules/Card";

export default function Collection() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const storedProducts = localStorage.getItem("products");
    if (storedProducts) {
      setProducts(JSON.parse(storedProducts));
    }
  }, []);

  console.log(products);

  return (
    <section className="pt-16 bg-[#FFFDF3]">
      <div className="container max-w-[1200px] mx-auto px-4 text-start">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">
          Koleksi Video Pembelajaran Unggulan
        </h2>
        <p className="text-gray-700 text-lg md:text-xl mb-10">
          Jelajahi Dunia Pengetahuan Melalui Pilihan Kami!
        </p>

        {/* Tab kategori */}
        <div className="flex justify-start space-x-7 mb-12 overflow-x-auto whitespace-nowrap">
          <a
            href="#"
            className="text-red-500 font-semibold border-b-4 border-red-500 pb-2"
          >
            Semua Kelas
          </a>
          <a href="#" className="text-gray-500 hover:text-gray-900">
            Pemasaran
          </a>
          <a href="#" className="text-gray-500 hover:text-gray-900">
            Desain
          </a>
          <a href="#" className="text-gray-500 hover:text-gray-900">
            Pengembangan Diri
          </a>
          <a href="#" className="text-gray-500 hover:text-gray-900">
            Bisnis
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.length > 0 ? (
            products.map((product) => (
              <Card key={product.id} product={product} />
            ))
          ) : (
            <p className="col-span-full text-center text-gray-500">
              Belum ada kelas yang tersedia
            </p>
          )}
        </div>

        <div className="mt-12 text-center">
          <a
            href="#"
            className="bg-red-500 text-white px-6 py-3 rounded-full hover:bg-red-600"
          >
            Lihat Semua Video
          </a>
        </div>
      </div>
    </section>
  );
}
