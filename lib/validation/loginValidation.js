import * as yup from "yup";
export const loginSchema = yup
  .object({
    email: yup
      .string()
      .trim()
      .required("Email is required")
      .matches(/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/, "Email not valid"),
    password: yup
      .string()
      .trim()
      .required("Password is required")
      .min(6, "Password should be at least 6 characters."),
  })
  .required();
