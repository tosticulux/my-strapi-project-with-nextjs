"use client"; //se ejecutara en la parte del cliente

import Link from "next/link";

import {
    CardTitle,
    CardDescription,
    CardHeader,
    CardContent,
    CardFooter,
    Card,
} from "@/components/ui/card";

import {Label} from "@/components/ui/label";
import {Input} from "@/components/ui/input";
import {Button} from "@/components/ui/button";

const styles = {
    container: "w-full max-w-md ",
    header: "space-y-1",
    title: "text-3xl font-bold text-pink-500",
    content: "space-y-4",
    fieldGroup: "space-y-2",
    footer: "flex flex-col",
    button: "w-full",
    prompt: "mt-4 text-sm text-center ",
    link: "ml-2 text-pink-500 ",
};

// Componente de formulario de inicio de sesión
export function SigninForm() {
    return (
        <div className={styles.container}>
            <form>
                <Card>
                    
                    <CardHeader className={styles.header}>
                        <CardTitle className={styles.title}>Sign In</CardTitle>
                        <CardDescription>Welcome back! Please enter your details.</CardDescription>
                    </CardHeader>

                    <CardContent className={styles.content}>
                        
                        <div className={styles.fieldGroup}>
                            <Label htmlFor="email">Email</Label>
                            <Input
                                id="identifier"
                                name="identifier"
                                type="text"
                                placeholder="Username or email"
                            />
                        </div>
                        
                        <div className={styles.fieldGroup}>
                            <Label htmlFor="password">Password</Label>
                            <Input
                                id="password"
                                name="password"
                                type="password"
                                placeholder="Your password"
                            />
                        </div>
                    </CardContent>

                    <CardFooter className={styles.footer}>
                        <Button className={styles.button} type="submit">Sign In</Button>
                    </CardFooter>
                    
                </Card>

                <div className="{styles.prompt}">
                    Don't have an account?
                    <Link href="signup" className={styles.link}>
                        Sign Up
                    </Link>
                </div>
            </form>
        </div>
    );
}
