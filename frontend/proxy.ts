//Funcion para manejar las rutas protegidas y el proxy

import { cookies } from "next/headers";
import { type NextRequest, NextResponse } from "next/server";
import { STRAPI_BASE_URL } from "./lib/strapi";

const protectedRoutes = ['/dashboard'];

function checkIsProtectedRoute(path: string) {
    return protectedRoutes.includes(path);
}

export async function proxy(request: NextRequest) {
    const currenPath = request.nextUrl.pathname;

    const isProtectedRoute = checkIsProtectedRoute(currenPath);

    if (!isProtectedRoute) return NextResponse.next();

    //la ruta, es protegida, por lo que debemos verificar la autenticacion del usuario

    try{

        //1.- validar si el usuario tiene el token de autenticacion en las cookies (JWT)
        //2.- si el usuario existe en la base de datos de strapi
        //3-.- si el usuario esta activo (bloqueado)

        const cookieStore = await cookies();
        const jwt = cookieStore.get('jwt')?.value;

        //Si no hay token, redirigir al usuario a la pagina de inicio de sesion
        if (!jwt) {
            const signInUrl = new URL('/signin', request.url);
            return NextResponse.redirect(signInUrl);
        }

        //Recuperar la informacion del usuario desde strapi
        const response = await fetch(`${STRAPI_BASE_URL}/api/users/me`, {
            headers: {
                'Authorization': `Bearer ${jwt}`,
                'Content-Type': 'application/json',
            },

    })

    //Obtener la respuesta en formato json
    const userResponse = await response.json();
    console.log(userResponse);

    //Si no hay respuesta, redirigir al usuario a la pagina de inicio de sesion
    if (!userResponse) {
        const signInUrl = new URL('/signin', request.url);
        return NextResponse.redirect(signInUrl);
    }

    //Pasa a la ruta protegida
    return NextResponse.next();
}

//Si hay un error, redirigir al usuario a la pagina de inicio de sesion
    catch (error) {
        console.error("Error en la verificacion de autenticacion:", error);
        const signInUrl = new URL('/signin', request.url);
        return NextResponse.redirect(signInUrl);
    }
}

// Configuracion del proxy para que se ejecute en las rutas protegidas
export const config = {
    matcher: ['/dashboard/:path*'],
}