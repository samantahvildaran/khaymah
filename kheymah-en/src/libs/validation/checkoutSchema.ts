import * as yup from "yup";

const checkoutSchema = yup.object().shape({
  name: yup.string().required("Full name is required"),
  mobile: yup
    .string()
    .required("Mobile number is required")
    .matches(/^09[0-9]{9}$/, "Mobile number is not valid"),
  province_id: yup.number().required("Selecting province is required"),
  city_id: yup.number().required("Selecting city is required"),
  address: yup.string().required("Address is required"),
  postal_code: yup
    .string()
    .required("Postal code is required")
    .matches(/^\d{10}$/, "Postal code must be 10 digits"),
  email: yup.string().email("Email is not valid").nullable(),
  description: yup.string().nullable(),
});

export default checkoutSchema;
