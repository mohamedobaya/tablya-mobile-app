import * as yup from "yup";

export const personalInfoSchema = yup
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
  })
  .required();
