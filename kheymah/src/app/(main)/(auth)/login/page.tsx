/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";

import Image from "next/image";
import { useState, useEffect, useRef } from "react";
import apiClient from "@/libs/api/axios";
import Link from "next/link";
import { useRouter } from "next/navigation";

const loginSchema = Yup.object().shape({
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

const LoginForm = () => {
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

  // const startWebOtpListener = async (
  //   setFieldValue: (field: string, value: any, shouldValidate?: boolean) => void
  // ) => {
  //   if ("OTPCredential" in window) {
  //     if (abortControllerRef.current) {
  //       abortControllerRef.current.abort();
  //     }
  //     abortControllerRef.current = new AbortController();
  //     const ac = abortControllerRef.current;

  //     try {
  //       const otpCredential = await navigator.credentials.get({
  //         otp: {
  //           transport: ["sms"],
  //           otp: {
  //             host: "kheymah.com",
  //             protocol: "https",
  //           },
  //         },
  //         signal: ac.signal,
  //       } as CredentialRequestOptions);

  //       if (otpCredential && (otpCredential as any).code) {
  //         const receivedCode = (otpCredential as any).code;
  //         // setOtpValue(receivedCode);
  //         setFieldValue("verify_code", receivedCode, true);
  //       }
  //     } catch (err) {
  //       console.error("Web OTP API Error:", err);
  //     }
  //   } else {
  //     console.log("Web OTP API not supported in this browser.");
  //   }
  // };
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
          setFieldValue("verify_code", receivedCode, true);
          return;
        }
      } catch (err) {
        console.error("Web OTP API Error:", err);
      }
    }

    try {
      const smsPermission = await navigator.permissions.query({
        name: "notifications" as any,
      });

      if (smsPermission.state === "granted") {
        console.log("SMS permission granted");
      }
    } catch (e: any) {
      console.log(e, "SMS permission API not supported");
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
      await apiClient.post("https://admin.kheymah.com/api/v1/login", {
        mobile,
      });
      setTimer(120);
      setIsResendDisabled(true);
      startWebOtpListener(setFieldValue);
      // setOtpValue("");
      setFieldValue("verify_code", "");
    } catch (error) {
      console.error("Resend error:", error);
    }
  };

  const handleSubmit = async (
    values: any,
    { setSubmitting, setFieldValue, setErrors }: any,
  ) => {
    try {
      if (!values.showVerification) {
        const { data } = await apiClient.post(
          "https://admin.kheymah.com/api/v1/login",
          {
            mobile: values.mobile,
          },
        );

        if (data.success) {
          setFieldValue("showVerification", true);
          setTimer(120);
          setIsResendDisabled(true);
          startWebOtpListener(setFieldValue);
        }
      } else {
        stopWebOtpListener();
        const { data } = await apiClient.post(
          "https://admin.kheymah.com/api/v1/login/confirm",
          {
            mobile: values.mobile,
            verify_code: values.verify_code,
          },
        );

        if (data.success) {
          localStorage.setItem("token", data?.result?.token);
          localStorage.setItem("user", JSON.stringify(data?.result?.user));

          router.back();
          // window.location.reload();
          // document?.getElementById("to_dashboard")?.click();
        }
      }
    } catch (error: any) {
      if (error.response?.status === 422) {
        setErrors({
          verify_code: "کد تایید اشتباه است",
        });
      } else {
        setErrors({
          mobile: "خطا در ارتباط با سرور",
        });
      }
    } finally {
      setSubmitting(false);
    }
  };

  function refreshPage() {
    setTimeout(() => {
      window.location.reload();
    }, 1000);
  }

  return (
    <section className="flex flex-col justify-center px-6 py-12 bg-gray-200">
      <Link
        href={"/dashboard/account"}
        id="to_dashboard"
        onClick={refreshPage}
      ></Link>
      <div className="border border-gray-300 pb-5 max-w-lg px-5 shadow-md shadow-gray-200 rounded-2xl p-11 mx-auto bg-white">
        <div className="sm:mx-auto sm:w-full sm:max-w-sm">
          <Image
            width={200}
            height={200}
            alt="Logo"
            src={"/assets/images/logo2.png"}
            className="mx-auto h-14 w-auto"
            priority
          />
          <h2 className="mt-10 text-2xl font-bold tracking-tight text-gray-900 text-center">
            ورود
          </h2>
        </div>

        <Formik
          initialValues={{
            mobile: "",
            verify_code: "",
            showVerification: false,
          }}
          validationSchema={loginSchema}
          onSubmit={handleSubmit}
        >
          {({ isSubmitting, values, setFieldValue }) => (
            <Form className="mt-10 sm:mx-auto sm:w-full sm:max-w-sm space-y-6">
              {!values.showVerification ? (
                <>
                  <div>
                    <label className="block text-sm font-light text-gray-400 mb-1">
                      لطفا شماره موبایل خود را وارد کنید
                    </label>
                    <Field
                      name="mobile"
                      type="tel"
                      placeholder="09123456789"
                      className="block w-full rounded-md bg-white px-3 py-1.5 text-base text-gray-900 outline-1 outline-gray-300 placeholder:text-gray-100 focus:outline-2 focus:outline-cyan-600"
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
                      <label
                        htmlFor="tel"
                        className="block text-xs pt-1 font-light text-gray-400"
                      >
                        کد تایید برای شماره {values?.mobile} ارسال شد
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
                    {isSubmitting ? "در حال بررسی..." : "تایید و ورود"}
                  </button>
                </>
              )}

              <div className="mt-10 text-center text-sm text-gray-500">
                <p className="font-semibold text-gray-400">
                  ورود با رمز عبور یا{" "}
                  <Link
                    href="/register"
                    className="text-cyan-400 hover:text-cyan-500"
                  >
                    ثبت نام کنید
                  </Link>
                </p>
                <p className="mt-2 text-xs text-gray-400">
                  ورود شما به معنای پذیرش شرایط وب سایت و قوانین حریم‌خصوصی است.
                </p>
              </div>
            </Form>
          )}
        </Formik>
      </div>
    </section>
  );
};

export default LoginForm;
