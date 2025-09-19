"use server"
import { decode } from "next-auth/jwt";
import { cookies } from "next/headers";

export default async function getMyToken(){
    try{
        let decodedtoken = 
        (await cookies()).get(`next-auth.session-token`)?.value ||
        (await cookies()).get(`_Secure-next-auth.session-token`)?.value
        if(!decodedtoken) return null
        let token = await decode({
            token : decodedtoken, secret : process.env.NEXTAUTH_SECRET!
        })
        console.log(token);
        return token?.token || null
    }
    catch(err){
        return null
    }
}