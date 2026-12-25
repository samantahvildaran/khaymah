import * as yup from "yup";

const checkoutSchema = yup.object().shape({
  name: yup.string().required("الاسم الكامل مطلوب"),
  mobile: yup
    .string()
    .required("رقم الجوال مطلوب")
    .matches(/^09[0-9]{9}$/, "رقم الجوال غير صالح"),
  province_id: yup.number().required("اختيار المحافظة مطلوب"),
  city_id: yup.number().required("اختيار المدينة مطلوب"),
  address: yup.string().required("العنوان مطلوب"),
  postal_code: yup
    .string()
    .required("الرمز البريدي مطلوب")
    .matches(/^\d{10}$/, "يجب أن يتكون الرمز البريدي من 10 أرقام"),
  email: yup.string().email("البريد الإلكتروني غير صالح").nullable(),
  description: yup.string().nullable(),
});

export default checkoutSchema;
