import {z} from "zod";

//Aqui se crea el esquema de validacion para el formulario de inicio de sesion
export const SigninFormSchema = z.object({
    username: z
    .string ()
    .min (3, "El nombre de usuario o correo electrónico debe tener al menos 3 caracteres"),
    password: z
    .string ()
    .min (6, "La contraseña debe tener al menos 6 caracteres")
    .max (100, "La contraseña no puede tener más de 100 caracteres"),

});

//Aqui se crea el esquema de validacion para el formulario de registro
export const SignupFormSchema = z.object({
    username: z
    .string ()
    .min (3, "El nombre de usuario debe tener al menos 3 caracteres")
    .max (20, "El nombre de usuario no puede tener más de 20 caracteres"),
    email: z.email ("El correo electrónico no es válido"),
    password: z
    .string ()
    .min (6, "La contraseña debe tener al menos 6 caracteres")
    .max (100, "La contraseña no puede tener más de 100 caracteres"),

});


//Tipos inferidos a partir de los esquemas de validacion
export type SigninFormValues = z.infer<typeof SigninFormSchema>;
export type SignupFormValues = z.infer<typeof SignupFormSchema>;


//Tipos para el estado del formulario
export type FormState = {    
    sucess?: boolean;
    message?: string;
    data?:{
        identifier?: string;
        username?: string;
        email?: string;
        password?: string;
    };
    
    strapiErrors?: {
        status: number;
        name: string;
        message: string;
        details?: Record<string, string[]>;
    } | null;

    zodErrors?: {
        identifier?: string[];
        username?: string[];
        email?: string[];
        password?: string[];

    } | null;
};
