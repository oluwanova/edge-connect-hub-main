import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Mail, Lock, User, Phone, Loader2 } from 'lucide-react'; // REMOVED Google, KEPT Mail as a placeholder
import { loginUser, registerUser, signInWithGoogle } from '../../lib/auth-service';
import { useToast } from '../../hooks/use-toast';

// --- Shadcn UI Component Imports (Named Exports) ---
import { Form, FormField, FormItem, FormLabel, FormControl, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';

// --- Zod Schemas ---
const loginSchema = z.object({
    email: z.string().email("Invalid email address."),
    password: z.string().min(6, "Password must be at least 6 characters."),
});
// Register schema is temporarily the same as login, as phone/name are collected on the next page
const registerSchema = loginSchema;

type LoginFormValues = z.infer<typeof loginSchema>;
type RegisterFormValues = z.infer<typeof registerSchema>;

// --- Component ---
export const AuthForm: React.FC = () => {
    const [isLogin, setIsLogin] = useState(true);
    const [isLoading, setIsLoading] = useState(false);
    const { toast } = useToast();

    const loginForm = useForm<LoginFormValues>({
        resolver: zodResolver(loginSchema),
        defaultValues: { email: '', password: '' },
    });

    const registerForm = useForm<RegisterFormValues>({
        resolver: zodResolver(registerSchema),
        defaultValues: { email: '', password: '' },
    });

    const handleLogin = async (data: LoginFormValues) => {
        setIsLoading(true);
        try {
            await loginUser(data.email, data.password);
            toast({
                title: "Login Successful",
                description: "Welcome back to EdgeLinks! Redirecting to set up your profile...",
                variant: "default",
            });
        } catch (error) {
            toast({
                title: "Login Failed",
                description: (error as Error).message,
                variant: "destructive",
            });
        } finally {
            setIsLoading(false);
        }
    };

    const handleRegister = async (data: RegisterFormValues) => {
        setIsLoading(true);
        try {
            await registerUser({
                email: data.email,
                password: data.password,
                fullName: data.email, // Placeholder
                phoneNumber: '' // Placeholder
            });
            toast({
                title: "Registration Successful",
                description: "Your account is ready. Please select your role to continue.",
                variant: "default",
            });
        } catch (error) {
            toast({
                title: "Registration Failed",
                description: (error as Error).message,
                variant: "destructive",
            });
        } finally {
            setIsLoading(false);
        }
    };

    const handleGoogleSignIn = async () => {
        setIsLoading(true);
        try {
            await signInWithGoogle();
            toast({
                title: "Google Sign-In Successful",
                description: "Redirecting for role identification.",
                variant: "default",
            });
        } catch (error) {
            toast({
                title: "Google Sign-In Failed",
                description: (error as Error).message,
                variant: "destructive",
            });
        } finally {
            setIsLoading(false);
        }
    };

    const FormHook = isLogin ? loginForm : registerForm;
    const onSubmit = isLogin ? handleLogin : handleRegister;

    return (
        <Card className="w-full max-w-md bg-blue-950/90 text-white border-gold-500 shadow-xl">
            <CardHeader>
                <CardTitle className="text-2xl text-gold-500">
                    {isLogin ? "Welcome Back" : "Sign Up"}
                </CardTitle>
                <p className="text-sm text-gray-400">
                    {isLogin
                        ? "Log in to manage your campaign or view your dashboard."
                        : "Create your account to start an EdgeLinks campaign."}
                </p>
            </CardHeader>
            <CardContent>

                {/* Google Sign In Button */}
                <Button
                    onClick={handleGoogleSignIn}
                    className="w-full bg-white hover:bg-gray-200 text-gray-800 mb-4 flex items-center gap-2"
                    disabled={isLoading}
                >
                    <Mail className="h-5 w-5" /> {/* Changed to Mail as placeholder for Google */}
                    Continue with Google
                </Button>

                <div className="relative mb-4">
                    <div className="absolute inset-0 flex items-center">
                        <span className="w-full border-t border-gray-700" />
                    </div>
                    <div className="relative flex justify-center text-xs uppercase">
                        <span className="bg-blue-950 px-2 text-gray-500">
                            Or continue with Email
                        </span>
                    </div>
                </div>

                <Form {...FormHook}>
                    <form onSubmit={FormHook.handleSubmit(onSubmit)} className="space-y-4">
                        {/* Email Field - Used by both */}
                        <FormField
                            control={FormHook.control}
                            name="email"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Email</FormLabel>
                                    <FormControl>
                                        <Input placeholder="you@gmail.com" icon={Mail} {...field} className="bg-blue-900 border-gray-700 text-white focus:border-gold-500" />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        {/* Password Field - Used by both */}
                        <FormField
                            control={FormHook.control}
                            name="password"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Password</FormLabel>
                                    <FormControl>
                                        <Input type="password" placeholder="••••••••" icon={Lock} {...field} className="bg-blue-900 border-gray-700 text-white focus:border-gold-500" />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />

                        {/* Conditional Fields for Registration Only */}
                        {!isLogin && (
                            <>
                                <FormField
                                    control={registerForm.control}
                                    name="fullName"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Full Name</FormLabel>
                                            <FormControl>
                                                <Input placeholder="John Doe" icon={User} {...field} className="bg-blue-900 border-gray-700 text-white focus:border-gold-500" />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                                <FormField
                                    control={registerForm.control}
                                    name="phoneNumber"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Phone Number</FormLabel>
                                            <FormControl>
                                                <Input placeholder="080..." icon={Phone} {...field} className="bg-blue-900 border-gray-700 text-white focus:border-gold-500" />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                            </>
                        )}

                        <Button
                            type="submit"
                            className={`w-full ${isLoading ? 'opacity-70' : ''} bg-gold-500 hover:bg-gold-600 text-black font-bold`}
                            disabled={isLoading}
                        >
                            {isLoading ? (
                                <>
                                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                    Processing...
                                </>
                            ) : isLogin ? "Log In" : "Register Account"}
                        </Button>
                    </form>
                </Form>

                <div className="mt-4 text-center text-sm text-gray-400">
                    {isLogin ? "Don't have an account?" : "Already registered?"}{' '}
                    <button
                        type="button"
                        onClick={() => setIsLogin(!isLogin)}
                        className="text-gold-500 hover:text-white underline transition-colors"
                    >
                        {isLogin ? "Register Now" : "Log In"}
                    </button>
                </div>
            </CardContent>
        </Card>
    );
};