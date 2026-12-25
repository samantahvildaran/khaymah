import { useState } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import toast from "react-hot-toast";

const ContactForm = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validationSchema = Yup.object({
    name: Yup.string().required("Full name is required"),
    phone: Yup.string()
      .matches(/^09\d{9}$/, "Mobile number is not valid")
      .required("Mobile number is required"),
    email: Yup.string().email("The entered email is not valid").nullable(),
    subject: Yup.string().required("Message subject is required"),
    message: Yup.string().required("Your message is required"),
  });

  const formik = useFormik({
    initialValues: {
      name: "",
      phone: "",
      email: "",
      subject: "",
      message: "",
    },
    validationSchema: validationSchema,
    onSubmit: async (values, { resetForm }) => {
      setIsSubmitting(true);

      try {
        const response = await fetch(
          "https://admin.kheymah.com/api/v1/contact",
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(values),
          },
        );

        if (response.ok) {
          toast.success("Message sent successfully");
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
    <div className="bg-white p-6 rounded-lg shadow-md" dir="ltr">
      <h2 className="text-xl font-bold text-gray-900 mb-4 text-left">
        Send Message
      </h2>
      <p className="text-gray-600 mb-6 text-left">
        To contact us, complete the form below and send your message
      </p>

      <form onSubmit={formik.handleSubmit} className="space-y-4">
        <div>
          <label
            htmlFor="name"
            className="block text-sm font-medium text-gray-700 mb-1 text-left"
          >
            Full Name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            value={formik.values.name}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-cyan-600 focus:border-transparent text-gray-700"
          />
          {formik.touched.name && formik.errors.name ? (
            <div className="text-red-500 text-sm mt-1 text-left">
              {formik.errors.name}
            </div>
          ) : null}
        </div>

        <div>
          <label
            htmlFor="phone"
            className="block text-sm font-medium text-gray-700 mb-1 text-left"
          >
            Mobile Number
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            value={formik.values.phone}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-cyan-600 focus:border-transparent text-gray-700"
          />
          {formik.touched.phone && formik.errors.phone ? (
            <div className="text-red-500 text-sm mt-1 text-left">
              {formik.errors.phone}
            </div>
          ) : null}
        </div>

        <div>
          <label
            htmlFor="email"
            className="block text-sm font-medium text-gray-700 mb-1 text-left"
          >
            Email (Optional)
          </label>
          <input
            id="email"
            name="email"
            type="email"
            value={formik.values.email}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-cyan-600 focus:border-transparent text-gray-700"
          />
          {formik.touched.email && formik.errors.email ? (
            <div className="text-red-500 text-sm mt-1 text-left">
              {formik.errors.email}
            </div>
          ) : null}
        </div>

        <div>
          <label
            htmlFor="subject"
            className="block text-sm font-medium text-gray-700 mb-1 text-left"
          >
            Message Subject
          </label>
          <input
            id="subject"
            name="subject"
            type="text"
            value={formik.values.subject}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-cyan-600 focus:border-transparent text-gray-700"
          />
          {formik.touched.subject && formik.errors.subject ? (
            <div className="text-red-500 text-sm mt-1 text-left">
              {formik.errors.subject}
            </div>
          ) : null}
        </div>

        <div>
          <label
            htmlFor="message"
            className="block text-sm font-medium text-gray-700 mb-1 text-left"
          >
            Your Message
          </label>
          <textarea
            id="message"
            name="message"
            rows={4}
            value={formik.values.message}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-cyan-600 focus:border-transparent text-gray-700"
          />
          {formik.touched.message && formik.errors.message ? (
            <div className="text-red-500 text-sm mt-1 text-left">
              {formik.errors.message}
            </div>
          ) : null}
        </div>

        <button
          type="submit"
          disabled={isSubmitting || !formik.isValid}
          className="bg-cyan-600 hover:bg-cyan-700 text-white font-medium py-2 px-6 rounded-md transition-colors disabled:opacity-50"
        >
          {isSubmitting ? "Sending..." : "Send Message"}
        </button>
      </form>
    </div>
  );
};

export default ContactForm;
