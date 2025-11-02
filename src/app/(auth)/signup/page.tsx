"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";
import { signIn } from "next-auth/react";
import {
  Form,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { signUpSchema } from "@/schemas/signupschema";
import { toast } from "sonner";
import axios from "axios";
import { motion } from "framer-motion";
import { useState } from "react";

export default function SignUpForm() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);

  const form = useForm<z.infer<typeof signUpSchema>>({
    resolver: zodResolver(signUpSchema),
    defaultValues: {
      email: "",
      name: "",
      password: "",
    },
  });

  const onSubmit = async (data: z.infer<typeof signUpSchema>) => {
    setIsLoading(true);
    try {
      const response = await axios.post("/api/signup", data);

      if (response.data.success) {
        toast.success("Account created successfully! Please complete your profile.");
        // Sign in the user automatically
        const signInResult = await signIn("credentials", {
          redirect: false,
          identifier: data.email,
          password: data.password,
        });

        if (signInResult?.error) {
          toast.error("Failed to sign in. Please sign in manually.");
          router.push("/signin");
        } else {
          router.push("/verify");
        }
      } else {
        toast.error(response.data.message || "Failed to create account");
      }
    } catch (error: any) {
      console.error("Sign up error:", error);
      toast.error(error.response?.data?.message || "An error occurred during sign up");
    } finally {
      setIsLoading(false);
    }
  };

  const handleDemoLogin = async (role: 'doctor' | 'patient' | 'admin') => {
    const credentials = {
      doctor: { email: 'doctor@gmail.com', password: '11111111' },
      patient: { email: 'patient@gmail.com', password: '12345678' },
      admin: { email: 'admin@gmail.com', password: '11111111' }
    };

    const { email, password } = credentials[role];
    
    try {
      const result = await signIn("credentials", {
        redirect: false,
        identifier: email,
        password: password,
      });

      if (result?.error) {
        toast.error(
          result.error === "CredentialsSignin"
            ? "Invalid email or password"
            : result.error
        );
        return;
      }

      const verificationResponse = await axios.get(
        `/api/isverified?email=${email}`
      );
      const { data: verificationData } = verificationResponse;

      if (verificationData.success) {
        if (verificationData.data.isVerified) {
          router.push("/dashboard");
        } else {
          router.push("/verify");
        }
      } else {
        toast.error("Error checking verification status");
      }
    } catch (error) {
      console.error("Demo login error:", error);
      toast.error("An error occurred during demo login");
    }
  };

  const handleOAuthSignIn = (provider: "google" | "github") => {
    signIn(provider, {
      redirect: true,
      callbackUrl: "/api/auth/oauth-callback",
    });
  };

  return (
    <div className="relative flex items-center justify-center min-h-screen bg-gradient-to-br from-teal-50 via-white to-violet-50 overflow-hidden">
      {/* Background Branding */}
      <h1 className="absolute text-[12rem] font-extrabold text-teal-200 select-none opacity-30 -z-10">
        MedLife
      </h1>

      {/* Centered Sign Up Box */}
      <motion.div
        initial={{ scale: 0.95, opacity: 0, y: -30 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="w-full max-w-md bg-white/80 backdrop-blur-xl border border-violet-100 rounded-3xl shadow-2xl p-8 space-y-8 hover:shadow-2xl transition-all duration-500 text-center"
      >
        {/* Logo */}
        <div className="flex items-center justify-center mb-8">
          <div className="w-16 h-16 bg-gradient-to-r from-teal-500 to-violet-500 rounded-2xl flex items-center justify-center shadow-lg">
            <span className="text-3xl font-bold text-white">M</span>
          </div>
        </div>

        {/* Heading */}
        <h1 className="text-3xl font-bold text-black mb-2">
          Sign Up to{" "}
          <span className="bg-gradient-to-r from-teal-600 to-violet-600 bg-clip-text text-transparent">
            MedCare
          </span>
        </h1>
        <p className="text-gray-600">
          Create your account to get started.
        </p>

        {/* Form */}
        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(onSubmit)}
            className="space-y-6 transition-all"
          >
            <FormField
              name="name"
              control={form.control}
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-gray-700">Full Name</FormLabel>
                  <Input
                    {...field}
                    className="h-12 bg-white border-gray-200 focus:border-teal-500 focus:ring-teal-500 rounded-xl transition-all duration-300"
                    placeholder="Enter your full name"
                  />
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              name="email"
              control={form.control}
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-gray-700">Email</FormLabel>
                  <Input
                    {...field}
                    type="email"
                    className="h-12 bg-white border-gray-200 focus:border-teal-500 focus:ring-teal-500 rounded-xl transition-all duration-300"
                    placeholder="Enter your email"
                  />
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              name="password"
              control={form.control}
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="text-gray-700">Password</FormLabel>
                  <Input
                    type="password"
                    {...field}
                    className="h-12 bg-white border-gray-200 focus:border-violet-500 focus:ring-violet-500 rounded-xl transition-all duration-300"
                    placeholder="Enter your password"
                  />
                  <FormMessage />
                </FormItem>
              )}
            />
            <motion.div whileHover={{ scale: 1.02 }}>
              <Button
                className="w-full h-12 bg-gradient-to-r from-teal-600 to-violet-600 hover:from-teal-700 hover:to-violet-700 text-white rounded-xl font-semibold shadow-md hover:shadow-xl transition-all duration-300"
                type="submit"
                disabled={isLoading}
              >
                {isLoading ? "Creating Account..." : "Sign Up"}
              </Button>
            </motion.div>
          </form>
        </Form>

        {/* Divider */}
        <div className="relative my-8">
          <div className="absolute inset-0 flex items-center">
            <span className="w-full border-t border-gray-200" />
          </div>
          <div className="relative flex justify-center text-sm">
            <span className="px-4 text-gray-500 bg-white">or continue with</span>
          </div>
        </div>

        {/* OAuth Buttons */}
        <div className="grid grid-cols-2 gap-4">
          <motion.div whileHover={{ scale: 1.05 }}>
            <Button
              variant="outline"
              onClick={() => handleOAuthSignIn("github")}
              className="h-12 bg-gradient-to-r from-gray-100 to-gray-50 border border-gray-200 hover:shadow-lg hover:border-gray-300 text-gray-700 rounded-xl transition-all duration-300"
            >
              <span className="mr-2">🐙</span> GitHub
            </Button>
          </motion.div>
          <motion.div whileHover={{ scale: 1.05 }}>
            <Button
              variant="outline"
              onClick={() => handleOAuthSignIn("google")}
              className="h-12 bg-gradient-to-r from-red-50 to-white border border-gray-200 hover:border-red-300 hover:shadow-lg text-gray-700 rounded-xl transition-all duration-300"
            >
              <span className="mr-2">🌐</span> Google
            </Button>
          </motion.div>
        </div>

        {/* Footer */}
        <div className="text-center mt-8">
          <p className="text-gray-600">
            Already have an account?{" "}
            <Link
              href="/signin"
              className="text-teal-600 hover:text-violet-600 font-medium transition-colors duration-300"
            >
              Sign In
            </Link>
          </p>
        </div>
      </motion.div>

      {/* Demo Login Buttons - Bottom Right */}
      <div className="fixed bottom-6 right-6 flex flex-col gap-3 z-50">
        <motion.div
          initial={{ x: 100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          <Button
            onClick={() => handleDemoLogin('admin')}
            className="bg-gradient-to-r from-red-500 to-pink-500 hover:from-red-600 hover:to-pink-600 text-white font-semibold px-6 py-3 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 flex items-center gap-2"
          >
            <span>🔐</span>
            <span>Demo Admin</span>
          </Button>
        </motion.div>
        <motion.div
          initial={{ x: 100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          <Button
            onClick={() => handleDemoLogin('doctor')}
            className="bg-gradient-to-r from-purple-500 to-indigo-500 hover:from-purple-600 hover:to-indigo-600 text-white font-semibold px-6 py-3 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 flex items-center gap-2"
          >
            <span>👨‍⚕️</span>
            <span>Demo Doctor</span>
          </Button>
        </motion.div>
        <motion.div
          initial={{ x: 100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          <Button
            onClick={() => handleDemoLogin('patient')}
            className="bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white font-semibold px-6 py-3 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 flex items-center gap-2"
          >
            <span>👤</span>
            <span>Demo Patient</span>
          </Button>
        </motion.div>
      </div>
    </div>
  );
}
