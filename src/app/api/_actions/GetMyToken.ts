"use server"
import { decode } from "next-auth/jwt";
import { cookies } from "next/headers";

export async function GetMyToken (){

const MyCookies = await cookies()

const TokenFromCookies =  MyCookies.get("next-auth.session-token")?.value

console.log("TokenFromCookies" , TokenFromCookies);

const decodedToken =  await decode({token : TokenFromCookies , secret : process.env.NEXTAUTH_SECRET! })
console.log("decodedToken" , decodedToken.realTokenFromBackEnd);

return decodedToken.realTokenFromBackEnd
 }















