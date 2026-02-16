import { useState, useEffect } from "react";
import HomeLayouts from "../layouts/HomeLayouts";

const placeholderImage = "https://picsum.photos/600/400";

export default function Admin() {
  const [products, setProducts] = useState(() => {
    const stored = localStorage.getItem("products");
    return stored ? JSON.parse(stored) : [];
  });

  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [editId, setEditId] = useState(null);

  useEffect(() => {
    localStorage.setItem("products", JSON.stringify(products));
  }, [products]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !price.trim()) return;

    if (editId) {
      setProducts(
        products.map((p) =>
          p.id === editId ? { ...p, name, price: Number(price) } : p
        )
      );
      setEditId(null);
    } else {
      setProducts([
        ...products,
        {
          id: Date.now(),
          name,
          price: Number(price),
          image: placeholderImage,
        },
      ]);
    }
    setName("");
    setPrice("");
  };

  const handleEdit = (product) => {
    setEditId(product.id);
    setName(product.name);
    setPrice(product.price);
  };

  const handleDelete = (id) => {
    setProducts(products.filter((p) => p.id !== id));
  };

  return (
    <HomeLayouts>
      <div className="min-h-screen">
        <div className="container mx-auto p-4 sm:p-6 lg:p-8">
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-gray-800 tracking-tight">
              Manajemen Produk
            </h1>
            <p className="text-gray-500 mt-1">
              Tambah, edit, atau hapus produk dari daftar Anda.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-lg mb-8">
            <h2 className="text-xl font-semibold text-gray-700 mb-4">
              {editId ? "Edit Produk" : "Tambah Produk Baru"}
            </h2>
            <form
              onSubmit={handleSubmit}
              className="grid grid-cols-1 md:grid-cols-3 gap-4 items-end"
            >
              <div className="col-span-1">
                <label
                  htmlFor="productName"
                  className="block text-sm font-medium text-gray-600 mb-1"
                >
                  Nama Produk
                </label>
                <input
                  id="productName"
                  type="text"
                  placeholder="Contoh: Kopi Susu"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-shadow"
                />
              </div>
              <div className="col-span-1">
                <label
                  htmlFor="productPrice"
                  className="block text-sm font-medium text-gray-600 mb-1"
                >
                  Harga (Rp)
                </label>
                <input
                  id="productPrice"
                  type="number"
                  placeholder="Contoh: 20000"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-shadow"
                />
              </div>
              <div className="col-span-1 md:mt-0 mt-4">
                <button
                  type="submit"
                  className="w-full bg-indigo-600 text-white font-bold py-2.5 px-4 rounded-lg hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-transform transform hover:scale-105"
                >
                  {editId ? "Simpan Perubahan" : "Tambah Produk"}
                </button>
              </div>
            </form>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {products.length > 0 ? (
              products.map((product) => (
                <div
                  key={product.id}
                  className="bg-white rounded-xl shadow-lg overflow-hidden transform hover:-translate-y-1 transition-all duration-300"
                >
                  <img
                    src={product.image || placeholderImage}
                    alt={product.name}
                    className="w-full h-48 object-cover"
                  />
                  <div className="p-4">
                    <h3 className="text-lg font-semibold text-gray-800 truncate">
                      {product.name}
                    </h3>
                    <p className="text-xl font-bold text-indigo-600 mt-2">
                      Rp {new Intl.NumberFormat("id-ID").format(product.price)}
                    </p>
                  </div>
                  <div className="p-4 bg-gray-50 border-t border-gray-100 flex justify-end gap-2">
                    <button
                      onClick={() => handleEdit(product)}
                      className="flex items-center gap-1 text-sm bg-amber-100 text-amber-700 font-semibold px-3 py-1 rounded-full hover:bg-amber-200 transition-all"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-4 w-4"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.5L16.732 3.732z"
                        />
                      </svg>
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(product.id)}
                      className="flex items-center gap-1 text-sm bg-rose-100 text-rose-700 font-semibold px-3 py-1 rounded-full hover:bg-rose-200 transition-all"
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-4 w-4"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                        />
                      </svg>
                      Hapus
                    </button>
                  </div>
                </div>
              ))
            ) : (
              <div className="col-span-full text-center p-8 text-gray-500 bg-white rounded-2xl shadow-lg">
                <div className="flex flex-col items-center">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-12 w-12 text-gray-300 mb-2"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4"
                    />
                  </svg>
                  <p className="font-semibold">Belum ada produk</p>
                  <p className="text-sm">
                    Gunakan formulir di atas untuk menambahkan produk pertama
                    Anda.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </HomeLayouts>
  );
}
