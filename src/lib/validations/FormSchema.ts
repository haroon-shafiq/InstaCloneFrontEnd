import * as yup from "yup";

export const SignUpSchema = yup.object({
  userName: yup.string().min(3, "Username must be at least 3 characters").required("Username is required"),
  email: yup.string().email("Invalid email address").required("Email is required"),
  password: yup.string().min(6, "Password must be at least 6 characters").required("Password is required"),
});

export const SignInSchema = yup.object({
  email: yup.string().email("Invalid email address").required("Email is required"),
  password: yup.string().required("Password is required"),
});
export const CreatePostSchema = yup.object({
  description: yup.string().optional()
})

export type SignUpSchemaType = yup.InferType<typeof SignUpSchema>;
export type SignInSchemaType = yup.InferType<typeof SignInSchema>;
export type CreatePostSchemaType = yup.InferType<typeof CreatePostSchema>;
