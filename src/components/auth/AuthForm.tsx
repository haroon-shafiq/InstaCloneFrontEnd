"use client";
import { useState, useRef } from "react";
import { useForm, SubmitHandler } from "react-hook-form";
import { SignInSchema, SignUpSchema, SignInSchemaType, SignUpSchemaType } from "../../lib/validations/FormSchema";
import { yupResolver } from "@hookform/resolvers/yup";
import { Auth } from "@/constants/Enums";
import { register as registerUser } from "@/services/Auth"
import { signIn } from "next-auth/react";
import { toast } from "sonner";
import { AuthFormData, AuthFormProps } from "@/types/Form.type";
import {  User2 } from 'lucide-react';
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { SocialLoginButtons } from "../SocialLoginButtons";

export const AuthForm = ({ isAuthView }: AuthFormProps) => {
  const [isLoading, setIsLoading] = useState(false);
  const [avatarPreview, setAvatarPreview] = useState<string | null>(null);
  const [avatarFile, setAvatarFile] = useState<File | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  const isSignIn = isAuthView === Auth.AuthViewSignIn;
  const isSignUp = isAuthView === Auth.AuthViewSignUp;
  const currentSchema = isSignUp ? SignUpSchema : SignInSchema;

  const { handleSubmit, register, formState: { errors } } = useForm<AuthFormData>({
    resolver: yupResolver(currentSchema),
    mode: "onChange",
  });

  const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setAvatarFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setAvatarPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };
  
  const onSubmit: SubmitHandler<AuthFormData> = async (data) => {
    try {
      setIsLoading(true);

      if (isSignUp) {
        const signUpData = data as SignUpSchemaType;

        const formData = new FormData();
        formData.append("userName", signUpData.userName);
        formData.append("email", signUpData.email);
        formData.append("password", signUpData.password);
        
        if (avatarFile) {
          formData.append("avatarUrl", avatarFile);
        }
        const response = await registerUser(formData);

        if (response.success) {
          toast.success(response?.message);
          router.push("/signin");
        }
      } else {
        const signInData = data as SignInSchemaType;
        

        const response = await signIn("credentials", {
          email: signInData.email,
          password: signInData.password,
          redirect: false, 
        });

        if (response?.error) {
          toast.error(response.error);
        } else {
          toast.success("Login successful");
          router.replace("/dashboard");
          router.refresh();
        }
      }
    } catch (error) {
      console.log("===>errror", error);
      toast.error("An error occurred during authentication");
    } finally {
      setIsLoading(false);
    }
  };
  return (
    <section className="w-full min-h-screen flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="w-full max-w-md mx-auto">
        
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="bg-white border shadow-xl rounded-2xl p-8 sm:p-10 space-y-6"
        >
          <div className="text-center space-y-2">
            <h1 className="text-3xl font-bold">
              {isSignIn ? Auth.AuthViewSignIn : Auth.createAccountText}
            </h1>
            <p className="text-sm text-gray-500">Enter your email and password</p>
          </div>

          {isSignUp && (
            <div className="flex flex-col items-center justify-center space-y-2">
              <input 
                type="file" 
                accept="image/*" 
                ref={fileInputRef}
                onChange={handleAvatarChange}
                className="hidden" 
              />
              <button
                type="button"
                disabled={isLoading}
                onClick={() => fileInputRef.current?.click()}
                className="group relative border-2 border-dashed border-gray-300 hover:border-[#FE3643] rounded-full w-24 h-24 overflow-hidden flex items-center justify-center bg-gray-50 transition-colors"
              >
                {avatarPreview ? (
                  <Image
                    src={avatarPreview}
                    alt="Avatar preview"
                    className="w-full h-full object-cover"
                    width={96}
                    height={96}
                  />
                ) : (
                  <div className="text-center p-2">
                    <User2 className="w-6 h-6 text-gray-400 mx-auto" />
                    <span className="text-[10px] text-gray-500 font-medium block">Add Photo</span>
                  </div>
                )}
              </button>
              <label className="text-xs text-gray-500 font-medium">Profile Image</label>
            </div>
          )}

          <div className="space-y-4">
            {isSignUp && (
              <div className="space-y-1.5 flex flex-col ">
                <label htmlFor="userName" className="text-sm font-medium">
                  Name
                </label>
                <input
                  type="text"
                  id="userName"
                  disabled={isLoading}
                  placeholder="Enter your name"
                  {...register("userName")} 
                  className="w-full px-4 py-3 border rounded-xl placeholder-gray-400 focus:outline-none focus:border-[#FE3643] disabled:opacity-50"
                />
                <p className="text-red-500 text-xs">{"userName" in errors && errors.userName?.message}</p>
              </div>
            )}

            <div className="space-y-1.5 flex flex-col">
              <label htmlFor="email" className="text-sm font-medium">
                Email Address
              </label>
              <input
                id="email"
                type="email"
                disabled={isLoading}
                placeholder="Enter your email address"
                {...register("email")}
                className="w-full px-4 py-3 rounded-xl border placeholder-gray-400 focus:outline-none focus:border-[#FE3643] disabled:opacity-50"
              />
              <p className="text-red-500 text-xs">{errors.email?.message}</p>
            </div>

            <div className="space-y-1.5 flex flex-col">
              <label htmlFor="password" className="text-sm font-medium">
                Password
              </label>
              <input
                id="password"
                type="password"
                disabled={isLoading}
                placeholder="Enter your password"
                {...register("password")}
                className="w-full px-4 py-3 rounded-xl border placeholder-gray-400 focus:outline-none focus:border-[#FE3643] disabled:opacity-50"
              />
              <p className="text-red-500 text-xs">{errors.password?.message}</p>
            </div>
            
            <button
              type="submit"
              disabled={isLoading}
              className="w-full flex justify-center bg-[#FE3643] text-white rounded-2xl px-3 py-3 hover:bg-[#FE3643]/90 transition-colors font-medium disabled:bg-gray-400"
            >
              {isLoading ? (
                isSignUp ? "Signing up..." : "Signing in..."
              ) : (
                isSignUp ? Auth.AuthViewSignUp : Auth.AuthViewSignIn
              )} 
            </button>

            <div className="text-center text-sm">
              {isSignUp ? (
                <>
                  Already have an account?{" "}
                  <Link href="/signin" className="text-[#FE3643] font-semibold hover:underline">
                    Log in
                  </Link>
                </>
              ) : (
                <div className="space-y-3">
            <SocialLoginButtons callbackUrl="/dashboard"  disabled={isLoading}/>
                  Don't have an account?{" "}
                  <Link href="/signup" className="text-[#FE3643] font-semibold hover:underline">
                    Sign up
                  </Link>
                </div>
              )}
            </div>
          </div>
        </form>
      </div>
    </section>
  );
};
