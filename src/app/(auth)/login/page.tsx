"use client"

import React, {useActionState} from "react";
import {ActionState, loginAction} from "@/app/actions/auth-action";


const initialState: ActionState = {
    success: false,
}

export default function Login(){

    const [state, formAction, isPending] = useActionState(loginAction, initialState);
    console.log("STATE",state)

    return (
        <>
            <div className="max-w-7xl m-12.5 p-5 border border-[#ccc] rounded-2xl">
                 <h2 className="text-center">Login</h2>
                <form action={formAction}>
                    <div className="mb-3.75">
                        <label className="block mb-1.25">Email</label>
                        <input
                          type="text"
                          name="email"
                          required
                          className="w-full p-2 box-border border border-black rounded-md"
                        />
                        {state.fieldErrors?.email && (
                            <p className="text-red-500 font-[12px] mt-1.25">{state.fieldErrors.email[0]}</p>
                        )}
                    </div>
                    <div className="mb-3.75">
                        <label className="block mb-1.25">Password</label>
                        <input
                            type="password"
                            name="password"
                            className="w-full p-2 box-border border border-black rounded-md"
                        />
                        {state.fieldErrors?.password && (
                            <p className="text-red-500 font-[12px] mt-1.25">{state.fieldErrors.password[0]}</p>
                        )}
                    </div>

                    <button type="submit" disabled={isPending} className="w-full p-2.5 bg-[#0070f3] text-white border-none rounded-sm cursor-pointer">
                        {isPending ? "Logging in..." : "Login"}
                    </button>
                </form>
                {state.message && <p className="mt-3.75 font-bold">{state.message}</p>}
            </div>
        </>
    )
}