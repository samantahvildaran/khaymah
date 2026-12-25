/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import Image from "next/image";
import { useState, useEffect, useRef } from "react";
import { toast } from "react-hot-toast";
import apiClient from "@/libs/api/axios";
import Link from "next/link";
import { useRouter } from "next/navigation";

const registerSchema = Yup.object().shape({
  first_name: Yup.string().required("نام الزامی است"),
  last_name: Yup.string().required("نام خانوادگی الزامی است"),
  mobile: Yup.string()
    .required("شماره موبایل الزامی است")
    .matches(/^09\d{9}$/, "شماره موبایل معتبر نیست"),
  verify_code: Yup.string().when("showVerification", {
    is: true,
    then: (schema) =>
      schema
        .required("کد تایید الزامی است")
        .length(5, "کد تایید باید ۵ رقم باشد")
        .matches(/^\d+$/, "فقط عدد مجاز است"),
  }),
});

const RegisterForm = () => {
  const router = useRouter();
  const [timer, setTimer] = useState(0);
  const [isResendDisabled, setIsResendDisabled] = useState(false);
  const abortControllerRef = useRef<AbortController | null>(null);
  // const [otpValue, setOtpValue] = useState<string>("");

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (timer > 0) {
      interval = setInterval(() => {
        setTimer((prev) => prev - 1);
      }, 1000);
    } else if (timer === 0) {
      setIsResendDisabled(false);
    }
    return () => clearInterval(interval);
  }, [timer]);

  const startWebOtpListener = async (
    setFieldValue: (
      field: string,
      value: any,
      shouldValidate?: boolean,
    ) => void,
  ) => {
    if ("OTPCredential" in window) {
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }
      abortControllerRef.current = new AbortController();
      const ac = abortControllerRef.current;

      try {
        const otpCredential = await navigator.credentials.get({
          otp: { transport: ["sms"] },
          signal: ac.signal,
        } as CredentialRequestOptions);

        if (otpCredential && (otpCredential as any).code) {
          const receivedCode = (otpCredential as any).code;
          // setOtpValue(receivedCode);
          setFieldValue("verify_code", receivedCode, true);
        }
      } catch (err) {
        console.error("Web OTP API Error:", err);
      }
    } else {
      console.log("Web OTP API not supported in this browser.");
    }
  };

  const stopWebOtpListener = () => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
      abortControllerRef.current = null;
    }
  };

  const handleResendCode = async (
    mobile: string,
    setFieldValue: (
      field: string,
      value: any,
      shouldValidate?: boolean,
    ) => void,
  ) => {
    try {
      await apiClient.post(`${process.env.NEXT_PUBLIC_API_BASE_URL}/register`, {
        first_name: "",
        last_name: "",
        username: mobile,
        device_name: "web",
        referral_code: "",
      });
      setTimer(120);
      setIsResendDisabled(true);
      startWebOtpListener(setFieldValue);
      // setOtpValue("");
      setFieldValue("verify_code", "");
      toast.success("کد تایید مجدداً ارسال شد");
    } catch (error: any) {
      toast.error(error.response?.data?.message || "خطا در ارسال کد تایید");
    }
  };

  const handleSubmit = async (
    values: any,
    { setSubmitting, setFieldValue, setErrors }: any,
  ) => {
    try {
      if (!values.showVerification) {
        await apiClient.post(
          `${process.env.NEXT_PUBLIC_API_BASE_URL}/register`,
          {
            first_name: values.first_name,
            last_name: values.last_name,
            username: values.mobile,
            device_name: "web",
            referral_code: "",
          },
        );

        setFieldValue("showVerification", true);
        setTimer(120);
        setIsResendDisabled(true);
        startWebOtpListener(setFieldValue);
        toast.success("کد تایید به شماره شما ارسال شد");
      } else {
        stopWebOtpListener();
        const { data } = await apiClient.post(
          `${process.env.NEXT_PUBLIC_API_BASE_URL}/register/confirm`,
          {
            mobile: values.mobile,
            verify_code: values.verify_code,
          },
        );

        if (data.result) {
          toast.success("ثبت‌نام با موفقیت انجام شد");
          router.push("/login");
        }
      }
    } catch (error: any) {
      console.error(error.response?.data?.message);
      if (error.response?.status === 422) {
        setErrors({
          verify_code: "کد تایید اشتباه است",
        });
      } else {
        toast.error(error.response?.data?.message || "خطا در عملیات");
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="flex flex-col justify-center px-6 py-12 bg-gray-50">
      <div className="border border-gray-300 pb-5 max-w-lg px-5 shadow-md shadow-gray-200 rounded-2xl p-11 mx-auto bg-white">
        <div className="sm:mx-auto sm:w-full sm:max-w-sm">
          <Image
            width={200}
            height={200}
            alt="Logo"
            src="/assets/images/logo2.png"
            className="mx-auto h-14 w-auto"
            priority
          />
          <h2 className="mt-10 text-2xl font-bold tracking-tight text-gray-900 text-center">
            ثبت نام
          </h2>
        </div>

        <Formik
          initialValues={{
            first_name: "",
            last_name: "",
            mobile: "",
            verify_code: "",
            showVerification: false,
          }}
          validationSchema={registerSchema}
          onSubmit={handleSubmit}
        >
          {({ isSubmitting, values, setFieldValue }) => (
            <Form className="mt-10 sm:mx-auto sm:w-full sm:max-w-sm space-y-4">
              {!values.showVerification ? (
                <>
                  <div>
                    <label className="block text-sm font-normal text-gray-600 mb-1">
                      نام
                    </label>
                    <Field
                      name="first_name"
                      type="text"
                      className="block w-full rounded-md bg-white px-3 py-2 text-base text-gray-900 outline-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:outline-cyan-600"
                    />
                    <ErrorMessage
                      name="first_name"
                      component="div"
                      className="text-red-500 text-sm mt-1"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-normal text-gray-600 mb-1">
                      نام خانوادگی
                    </label>
                    <Field
                      name="last_name"
                      type="text"
                      className="block w-full rounded-md bg-white px-3 py-2 text-base text-gray-900 outline-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:outline-cyan-600"
                    />
                    <ErrorMessage
                      name="last_name"
                      component="div"
                      className="text-red-500 text-sm mt-1"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-normal text-gray-600 mb-1">
                      شماره موبایل
                    </label>
                    <Field
                      name="mobile"
                      type="tel"
                      placeholder="09123456789"
                      className="block w-full rounded-md bg-white px-3 py-2 text-base text-gray-900 outline-1 outline-gray-300 placeholder:text-gray-400 focus:outline-2 focus:outline-cyan-600"
                      maxLength={11}
                    />
                    <ErrorMessage
                      name="mobile"
                      component="div"
                      className="text-red-500 text-sm mt-1"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="flex w-full justify-center rounded-md bg-cyan-600 px-3 py-2 text-sm font-semibold text-white hover:bg-cyan-500 disabled:opacity-50"
                  >
                    {isSubmitting ? "در حال ارسال..." : "دریافت کد تایید"}
                  </button>
                </>
              ) : (
                <>
                  <div>
                    <div className="flex justify-between items-center">
                      <label className="block text-xs pt-1 font-light text-gray-400">
                        کد تایید برای شماره {values.mobile} ارسال شد
                      </label>
                      <button
                        type="button"
                        onClick={() =>
                          handleResendCode(values.mobile, setFieldValue)
                        }
                        disabled={isResendDisabled}
                        className={`text-xs px-3 py-2 rounded-lg ${
                          isResendDisabled
                            ? "bg-gray-400 text-gray-50"
                            : "bg-cyan-600 text-white"
                        }`}
                      >
                        {isResendDisabled
                          ? `ارسال مجدد (${Math.floor(timer / 60)}:${String(
                              timer % 60,
                            ).padStart(2, "0")})`
                          : "ارسال مجدد"}
                      </button>
                    </div>

                    <div className="mt-4 flex justify-center dir-ltr">
                      <Field
                        name="verify_code"
                        type="text"
                        inputMode="numeric"
                        pattern="[0-9]*"
                        maxLength={5}
                        autoComplete="one-time-code"
                        className={`
                          w-48 text-center text-xl tracking-[0.7em] font-mono rounded-md py-2 px-3 border text-gray-700 focus:outline-none focus:ring-2 focus:ring-cyan-600 focus:border-transparent`}
                        style={{
                          letterSpacing: "0.7em",
                          textAlign: "center",
                          paddingRight: "0.35em",
                        }}
                      />
                    </div>
                    <ErrorMessage
                      name="verify_code"
                      component="div"
                      className="text-red-500 text-sm mt-1 text-center"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="flex w-full justify-center rounded-md bg-cyan-600 px-3 py-2 text-sm font-semibold text-white hover:bg-cyan-500 disabled:opacity-50"
                  >
                    {isSubmitting ? "در حال بررسی..." : "تایید و ثبت نام"}
                  </button>
                </>
              )}

              <div className="mt-6 text-center text-sm text-gray-500">
                <p className="font-semibold text-gray-400">
                  حساب کاربری دارید؟{" "}
                  <Link
                    href="/login"
                    className="text-cyan-400 hover:text-cyan-500"
                  >
                    وارد شوید
                  </Link>
                </p>
                <p className="mt-2 text-xs text-gray-400">
                  ثبت‌نام شما به معنای پذیرش شرایط وب سایت و قوانین حریم‌خصوصی
                  است.
                </p>
              </div>
            </Form>
          )}
        </Formik>
      </div>
    </section>
  );
};

export default RegisterForm;
