import { useState } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import toast from "react-hot-toast";

const AdviceForm = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validationSchema = Yup.object({
    name: Yup.string().required("نام و نام خانوادگی الزامی است"),
    phone: Yup.string()
      .matches(/^09\d{9}$/, "شماره موبایل معتبر نیست")
      .required("شماره همراه الزامی است"),
    subject: Yup.string().required("نوع پروژه ( اجرا ) الزامی است"),
    description: Yup.string().required("توضیحات شما الزامی است"),
  });

  const formik = useFormik({
    initialValues: {
      name: "",
      phone: "",
      email: "",
      subject: "",
      description: "",
    },
    validationSchema: validationSchema,
    onSubmit: async (values, { resetForm }) => {
      setIsSubmitting(true);

      try {
        const response = await fetch(
          "https://admin.kheymah.com/api/v1/contact-",
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(values),
          }
        );

        if (response.ok) {
          toast.success("پیام با موفقیت ارسال شد");
          resetForm();
        }
      } catch (error) {
        console.error("Error submitting form:", error);
      } finally {
        setIsSubmitting(false);
      }
    },
  });

  return (
    <div className="bg-white p-6 rounded-2xl overflow-hidden shadow-md">
      <p className="text-gray-600 mb-1 text-center mt-4">
        جهت ارتباط با مشاوران ما
      </p>
      <p className="text-gray-600 mb-6 text-center">
        لطفا فرم زیر را تکمیل کرده و پیغام خود را ارسال کنید
      </p>

      <form onSubmit={formik.handleSubmit} className="space-y-5 mt-10">
        <div>
          <label
            htmlFor="name"
            className="block text-sm font-medium text-gray-500 mb-2"
          >
            نام و نام خانوادگی
          </label>
          <input
            id="name"
            name="name"
            type="text"
            value={formik.values.name}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-cyan-600 focus:border-transparent text-gray-500"
          />
          {formik.touched.name && formik.errors.name ? (
            <div className="text-red-500 text-sm mt-1">
              {formik.errors.name}
            </div>
          ) : null}
        </div>

        <div>
          <label
            htmlFor="phone"
            className="block text-sm font-medium text-gray-500 mb-2"
          >
            شماره همراه
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            value={formik.values.phone}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-cyan-600 focus:border-transparent text-gray-500"
          />
          {formik.touched.phone && formik.errors.phone ? (
            <div className="text-red-500 text-sm mt-1">
              {formik.errors.phone}
            </div>
          ) : null}
        </div>

        <div>
          <label
            htmlFor="subject"
            className="block text-sm font-medium text-gray-500 mb-2"
          >
            نوع پروژه ( اجرا )
          </label>
          <input
            id="subject"
            name="subject"
            type="text"
            value={formik.values.subject}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-cyan-600 focus:border-transparent text-gray-500"
          />
          {formik.touched.subject && formik.errors.subject ? (
            <div className="text-red-500 text-sm mt-1">
              {formik.errors.subject}
            </div>
          ) : null}
        </div>

        <div>
          <label
            htmlFor="description"
            className="block text-sm font-medium text-gray-500 mb-2"
          >
            توضیحات
          </label>
          <textarea
            id="description"
            name="description"
            rows={4}
            value={formik.values.description}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-cyan-600 focus:border-transparent text-gray-500"
          />
          {formik.touched.description && formik.errors.description ? (
            <div className="text-red-500 text-sm mt-1">
              {formik.errors.description}
            </div>
          ) : null}
        </div>

        <button
          type="submit"
          disabled={isSubmitting || !formik.isValid}
          className="bg-cyan-600 hover:bg-cyan-700 text-white font-medium py-2 px-10 rounded-md transition-colors disabled:opacity-50"
        >
          {isSubmitting ? "در حال ارسال..." : "ارسال"}
        </button>
      </form>
    </div>
  );
};

export default AdviceForm;
