'use client'


import {createProduct} from "@/services/product-service";
import {Product} from "@/types/product";

export default function ProductForm() {


    const mapToFormData = (formData:FormData):Product => {
        return {
            id: formData.get("id") as string,
            title: formData.get("title") as string,
            price: formData.get("price") as string,
            description: formData.get("description") as string,
            category: formData.get("category") as string,
            stock: Number(formData.get("stock")),
        }
    }
    return (
        <>
          <form action={async (formData) => {
              const product = mapToFormData(formData);
              const res = await createProduct(product);
              if (res.status == 200) {
                  alert("Product Added & Cache Cleared Successfully!");
              }
          }} className="p-4 border rounded-lg max-w-md">
              <h2 className="text-xl font-bold mb-4">Add New Product</h2>
              <input type="text" name="id" placeholder="Id" className="border p-2 mb-2 w-full text-black" required />
              <input type="text" name="title" placeholder="Product Title" className="border p-2 mb-2 w-full text-black" required />
              <input type="text" name="price" placeholder="Price" className="border p-2 mb-4 w-full text-black" required />
              <input type="text" name="description" placeholder="description" className="border p-2 mb-4 w-full text-black" required />
              <input type="text" name="category" placeholder="category" className="border p-2 mb-4 w-full text-black" required />
              <input type="number" name="stock" placeholder="Stock" className="border p-2 mb-4 w-full text-black" required />
              <button type="submit" className="bg-blue-600 text-white p-2 rounded w-full">Save Product</button>
          </form>
        </>
    )
}