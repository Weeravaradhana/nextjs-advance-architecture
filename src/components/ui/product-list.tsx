import {Product} from "@/types/product";
import {getProducts} from "@/services/product-service";

export default async function ProductList() {

    const products:Product[] | null | undefined =  await getProducts();

    return (
        <>

            <main className="p-8 max-w-7xl mx-auto">
                <h1 className="text-3xl font-bold mb-6">Enterprise Product Catalog</h1>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {products?.map((product) => (
                        <div key={product.id} className="border p-4 rounded-lg">
                            <h2 className="text-xl font-semibold text-gray-800">{product.title}</h2>
                            <p className="text-sm text-gray-500 my-2 line-clamp-2">{product.description}</p>
                            <div className="flex justify-between items-center mt-4">
                                <span>{product.price}</span>
                                <span>{product.stock}</span>
                            </div>
                        </div>
                    ))}
                </div>
            </main>
        </>
    )
}