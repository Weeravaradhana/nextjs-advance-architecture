import axios from 'axios';
import {cookies} from "next/headers";

export const axiosClient = axios.create({
    baseURL: "http://localhost:8081",
    timeout: 5000,
    headers: {
        "Content-Type":"application/json",
    }
})

axiosClient.interceptors.request.use(
    async (config) => {
        console.log("CONFIG", config)
        if (typeof window === "undefined"){
            const cookieStore = await cookies();
            const token = cookieStore.get("auth_token")?.value;

            if (token){
                config.headers.Authorization = `Bearer ${token}`;
            }
        }
        return config;
    },
    (error) => {
        return Promise.reject(error)
    }
)