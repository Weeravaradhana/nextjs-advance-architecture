"use server"

import {loginSchema} from "@/validations/auth-validation";


export interface ActionState{
    success: boolean;
    message?: string;
    fieldErrors?:{
        email?: string[];
        password?:string[];
    };
}

export async function loginAction(prevState: ActionState, formData: FormData): Promise<ActionState>{
    const data = Object.fromEntries(formData.entries());
    const result = loginSchema.safeParse(data);

    if (!result.success){
        return {
            success: false,
            fieldErrors: result.error.flatten().fieldErrors,
        }
    }

    try {
        const {email, password} = result.data;
        console.log("Server side login attempt for:", email);
        console.log("Server side login attempt for:", password);

        return {success: true, message: "Login successfully"}

    }catch (error: any) {

        return {success: false, message: error.response?.data.message || "Authentication failed. Server error."}
    }
}