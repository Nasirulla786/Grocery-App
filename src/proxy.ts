import { getToken } from "next-auth/jwt";
import { NextRequest, NextResponse } from "next/server";

export default async function proxy(req:NextRequest){
    const {pathname} = req.nextUrl;
    const publicRoutes = ["/login" ,"/register" ,"/api/auth"]

    if(publicRoutes.some((path)=>pathname.startsWith(path))){
        return NextResponse.next();
    }

    const token = await getToken({req , secret:process.env.AUTH_SECRET});
    if(!token){
         const loginURl = new URL("/login" , req.url);
         loginURl.searchParams.set("callbackurl",req.url);
         return NextResponse.redirect(loginURl);
    }

    const role = token?.role;

    if(pathname.startsWith("/user") &&  role!="user"){
        return NextResponse.redirect(new URL("/unauthorized" , req.url))
    }

    if(pathname.startsWith("/delivery_boy") &&  role!="delivery_boy"){
        return NextResponse.redirect(new URL("/unauthorized" , req.url))
    }


    if(pathname.startsWith("/admin") &&  role!="admin"){
        return NextResponse.redirect(new URL("/unauthorized" , req.url))
    }



    return NextResponse.next();

}


export const config = {
    matcher: "/((?!api|_next/static|_next/image|favicon.ico).*)",
}
