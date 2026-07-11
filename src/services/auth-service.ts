import {axiosClient} from "@/services/axios-client";
import {cookies} from "next/headers";
import axios from "axios";

interface LoginResponse{
    accessToken: string;
    expiresIn: number;
    user: {id:string, name:string, role:string}
}

type UserData = {
    email: string;
    password: string;
};

export async function loginUser(credentials: UserData){
    try {
       const response =  await axiosClient.post<LoginResponse>("/auth/login", credentials);
       const {accessToken, expiresIn} = response.data;

       const cookieStore = await  cookies();
       cookieStore.set("auth_token", accessToken, {
           httpOnly: true,
           secure: process.env.NODE_ENV === "production",
           sameSite: "strict",
           maxAge: expiresIn,
           path: "/"
       });

       return {success: true, user: response.data.user}
    }catch (error:unknown){
        if (axios.isAxiosError(error)){
            throw new Error(error.response?.data.message || "Network fail");
        }
        throw new Error("Login failed");
    }
}

export async function logoutUser(){
   const cookieStore = await cookies();
   cookieStore.delete("access_token");
}