import { SignInSchemaType, SignUpSchemaType } from "@/lib/validations/FormSchema";

export interface RegisterRequest {
    userName: string,
    email: string,
    password: string,
    avatarUrl?: File
}
export interface LoginRequest{
    email:string,
    password: string
}

export interface AuthFormProps {
  isAuthView: string;
}
export type AuthFormData = SignUpSchemaType | SignInSchemaType;
