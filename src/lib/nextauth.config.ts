import { NextAuthOptions } from "next-auth";
import Credentials from "next-auth/providers/credentials";

export const nextAuthConfig: NextAuthOptions = {
    providers: [
        Credentials({
            credentials: {
                email: { label: "Email", type: "email" , placeholder :"enter your email" },
                password: { label: "password", type: "password" , placeholder :"enter your password" },
            },
            authorize: async function (credentials) {
                let res = await fetch
                    ("https://ecommerce.routemisr.com/api/v1/auth/signin",
                        {
                            "method": "POST",
                            "body": JSON.stringify(credentials),
                            "headers": {
                                "Content-type": "application/json"
                            }
                            
                        })

               let finalRes = await res.json();



                if (finalRes.message == "success") {
                  
                    return {
                        ...finalRes.user,

                        realTokenFromBackEnd : finalRes.token
                    }

                } else {

                return null
                } 
            }
        })
    ],
callbacks : {
    jwt(params) {
        
 if (params.user) {
    
params.token.realTokenFromBackEnd = params.user.realTokenFromBackEnd
 }
        return params.token
    },
    session(params){
       
        // params.session.role = "user"
    return params.session
},
},
    pages: {
        signIn: "/login"
    }
};