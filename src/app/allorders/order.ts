"use server"

import axios from "axios"
import { GetMyToken } from "../api/_actions/GetMyToken"
import { jwtDecode } from "jwt-decode"


export async function getUserOrders() {

    const token = await GetMyToken()

    const userData = jwtDecode(token)
    console.log(userData)
    const { data } = await axios.get(`https://ecommerce.routemisr.com/api/v1/orders/user/${userData.id}`)


    return data
}



