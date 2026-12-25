import * as yup from 'yup';

const checkoutSchema = yup.object().shape({
  name: yup.string().required('نام و نام خانوادگی الزامی است'),
  mobile: yup.string()
    .required('شماره موبایل الزامی است')
    .matches(/^09[0-9]{9}$/, 'شماره موبایل معتبر نیست'),
  province_id: yup.number().required('انتخاب استان الزامی است'),
  city_id: yup.number().required('انتخاب شهر الزامی است'),
  address: yup.string().required('آدرس الزامی است'),
  postal_code: yup.string()
    .required('کد پستی الزامی است')
    .matches(/^\d{10}$/, 'کد پستی باید 10 رقم باشد'),
  email: yup.string().email('ایمیل معتبر نیست').nullable(),
  description: yup.string().nullable(),
});

export default checkoutSchema;