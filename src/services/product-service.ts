import {axiosClient} from "@/services/axios-client";
import {Product} from "@/types/product";
import {unstable_cache} from "next/cache";
import axios, {AxiosError} from "axios";

/*export const dynamic = "force-dynamic";*/

const fetchDataFromProduct = async (): Promise<Product[]> => {
    try {
        const response = await axiosClient.get<Product[]>("/products");
        console.log("Response", response.data)
        return response.data;
    }catch (error: unknown){
        console.error("SERVICE_ERROR_LOG:", error);
        if (axios.isAxiosError(error)) {
            throw new Error(error.response?.data?.message || "Backend down")
        }

        throw new Error("Cannot connect server please try again........")

    }
}

export async  function createProduct(product: Product){

    try {
        const response =   await axiosClient.post("/products", product);
        console.log("RESPONSE", response)
        return response.data;
    }catch (error: unknown) {
        if (error instanceof AxiosError) {
            throw new Error(error.response?.data?.message || "Backend down")
        }
    }
}


export const getProducts = async () => {
    const cachedFetch = unstable_cache(
        async () => {
            try {
                const data = await fetchDataFromProduct();
                return {data, error: null};
            } catch (err: any) {
                return {data: null, error: err.message || "Backend Down"};
            }
        },
        ["product-list-cache"],
        {
            revalidate: 3,
            tags: ["product-list"]
        }
    );

    const result = await cachedFetch();
    if (result && result.error) {
        throw new Error(result.error);
    }

    return result ? result.data : [];
}
