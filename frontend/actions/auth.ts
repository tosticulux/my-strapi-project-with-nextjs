"use server"
import { registerUserServices } from "@/lib/strapi";
import { SignupFormSchema, type FormState } from "@/validations/auth";
import { z } from "zod";

// Acciones de autenticacion (para tener la sesion iniciada y redigir al usuario)
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import path from "path";


const cookieConfig = {
    maxAge: 60 * 60 * 24 * 7, // 7 dias
    httpOnly: true, //Para ser accesible desde el servidor solamente
    path: '/',
    domain: process.env.HOST ?? 'localhost',
    secure: process.env.NODE_ENV === 'production', //Solo se enviara en conexiones seguras
}

 //Accion que se ejecutara en el servidor

export async function registerUserAction (prevState: FormState,formData:FormData): Promise<FormState>

    {
    const fields = {
        username: formData.get("username") as string,
        email: formData.get("email") as string,
        password: formData.get("password") as string,
    }

    const validatedFields = SignupFormSchema.safeParse(fields);

    if (!validatedFields.success)
    {
    const flattenedErrors = z.flattenError(validatedFields.error)

    return {
        sucess: false,
        message: "Validation errors",
        strapiErrors: null,
        zodErrors: flattenedErrors.fieldErrors,
        data: fields,
    }
    }

// Llamar al servicio de registro de usuario
    const response = await registerUserServices(validatedFields.data)

if (!response || response.error)
{
    return {
        sucess: false,
        message: "Registration errors",
        strapiErrors: response?.error,
        zodErrors: null,
        data: fields,
    }
}

// Guardar el JWT en las cookies y redirigir al usuario al dashboard
const cookieStore = await cookies();
cookieStore.set('jwt', response.jwt,cookieConfig)
redirect('/dashboard');
}