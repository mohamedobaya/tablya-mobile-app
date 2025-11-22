import * as yup from "yup";

export const registerSchema = yup
  .object()
  .shape({
    fname: yup
      .string()
      .required("First name is required")
      .matches(/^[A-Za-z\s]+$/, "First name should contain only letters")
      .min(3, "First name should be at least 3 characters."),
    lname: yup
      .string()
      .required("Last name is required")
      .matches(/^[A-Za-z\s]+$/, "last name should contain only letters")
      .min(3, "Last name should be at least 3 characters."),
    email: yup
      .string()
      .required("Email is required")
      .matches(/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/, "Email not valid"),
    phone: yup
      .string()
      .required("Phone number is required")
      .matches(/^01[0-9]{9}$/, "Phone number must be a valid Egyptian number"),
    location: yup
      .string()
      .required("Location is required")
      .min(5, "Location should be at least 5 characters."),
    password: yup
      .string()
      .required("Password is required")
      .min(
        8,
        "Password must be at least 8 characters and include uppercase, lowercase, number, and special character."
      )
      .matches(
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).+$/,
        "Password must contain at least one uppercase letter, one lowercase letter, one number, and one special character."
      )
      .trim(),
    confirmPassword: yup
      .string()
      .required("Confirm Password is required")
      .oneOf([yup.ref("password")], "Passwords must match"),
  })
  .required();
