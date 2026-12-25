/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import { Formik, Form, Field, ErrorMessage } from "formik";
import useProvincesAndCities from "@/hooks/useProvincesAndCities";
import checkoutSchema from "@/libs/validation/checkoutSchema";
import { SlLocationPin } from "react-icons/sl";
import { useState } from "react";
import Select from "react-select";

interface CheckoutFormProps {
  deliveryMethods: {
    id: number;
    label: string;
    price: number;
  }[];
  onSubmit: (values: any) => void;
  formId: string;
}

const CheckoutForm = ({ onSubmit, formId }: CheckoutFormProps) => {
  const { provinces, cities, loading, fetchCities } = useProvincesAndCities();

  const initialValues = {
    name: "",
    mobile: "",
    province_id: "",
    city_id: "",
    address: "",
    postal_code: "",
    email: "",
    description: "",
  };

  const handleSubmit = async (values: any, { setSubmitting }: any) => {
    try {
      await onSubmit(values);
    } catch (err) {
      console.error("Error submitting form:", err);
    } finally {
      setSubmitting(false);
    }
  };
  const [selectedProvince, setSelectedProvince] = useState<any>(null);
  const [selectedCity, setSelectedCity] = useState<any>(null);

  const provinceOptions = provinces.map((province) => ({
    value: province.id,
    label: province.name,
  }));

  const cityOptions = cities.map((city) => ({
    value: city.id,
    label: city.name,
  }));

  return (
    <Formik
      initialValues={initialValues}
      validationSchema={checkoutSchema}
      onSubmit={handleSubmit}
    >
      {({ setFieldValue, values }) => (
        <Form
          id={formId}
          className="space-y-6 rounded-lg border border-gray-200 border-dashed p-4 shadow-sm sm:p-6"
          dir="ltr"
        >
          <div className="flex md:flex-row flex-col w-full justify-between items-center md:gap-0 gap-2">
            <h3 className="text-base font-semibold text-gray-900 ">
              Recipient Address
            </h3>
            <div className="flex items-center justify-end gap-1">
              <span className="text-xs text-gray-600">
                Select your shipping method and desired address
              </span>
              <SlLocationPin className="text-gray-600" />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="name"
                className="block mb-2 text-sm font-medium text-gray-900 "
              >
                Full Name
              </label>
              <Field
                type="text"
                id="name"
                name="name"
                className="w-full rounded-lg border border-gray-300 bg-gray-50 p-2.5 text-sm text-gray-900 focus:border-cyan-500 focus:ring-cyan-500"
              />
              <ErrorMessage
                name="name"
                component="div"
                className="text-red-500 text-xs mt-1"
              />
            </div>

            <div>
              <label
                htmlFor="mobile"
                className="block mb-2 text-sm font-medium text-gray-900 "
              >
                Mobile Number
              </label>
              <Field
                type="tel"
                id="mobile"
                name="mobile"
                className="w-full rounded-lg border border-gray-300 bg-gray-50 p-2.5 text-sm text-gray-900 focus:border-cyan-500 focus:ring-cyan-500"
              />
              <ErrorMessage
                name="mobile"
                component="div"
                className="text-red-500 text-xs mt-1"
              />
            </div>

            <div>
              <label
                htmlFor="province_id"
                className="block mb-2 text-sm font-medium text-gray-900"
              >
                Province
              </label>
              <Select
                id="province_id"
                name="province_id"
                options={provinceOptions}
                isLoading={loading.provinces}
                isDisabled={loading.provinces}
                placeholder="Select Province"
                className="text-sm text-gray-700"
                value={selectedProvince}
                filterOption={(option, inputValue) =>
                  option.data.label.includes(inputValue)
                }
                onChange={(selectedOption) => {
                  setSelectedProvince(selectedOption);
                  setSelectedCity(null);
                  setFieldValue("province_id", selectedOption?.value || "");
                  setFieldValue("city_id", "");
                  if (selectedOption) {
                    fetchCities(selectedOption.value);
                  }
                }}
                styles={{
                  control: (base) => ({
                    ...base,
                    borderRadius: "0.5rem",
                    borderColor: "#d1d5db",
                    minHeight: "42px",
                    "&:hover": {
                      borderColor: "#06b6d4",
                    },
                  }),
                  option: (base) => ({
                    ...base,
                    textAlign: "left",
                    direction: "ltr",
                  }),
                }}
              />
              <ErrorMessage
                name="province_id"
                component="div"
                className="text-red-500 text-xs mt-1"
              />
            </div>

            <div>
              <label
                htmlFor="city_id"
                className="block mb-2 text-sm font-medium text-gray-900"
              >
                City
              </label>
              <Select
                id="city_id"
                name="city_id"
                options={cityOptions}
                isLoading={loading.cities}
                isDisabled={!values.province_id || loading.cities}
                placeholder={
                  loading.cities ? "Loading cities..." : "Select City"
                }
                className="text-sm text-gray-700"
                value={selectedCity}
                filterOption={(option, inputValue) =>
                  option.data.label.includes(inputValue)
                }
                onChange={(selectedOption) => {
                  setSelectedCity(selectedOption);
                  setFieldValue("city_id", selectedOption?.value || "");
                }}
                styles={{
                  control: (base) => ({
                    ...base,
                    borderRadius: "0.5rem",
                    borderColor: "#d1d5db",
                    minHeight: "42px",
                    "&:hover": {
                      borderColor: "#06b6d4",
                    },
                  }),
                  option: (base) => ({
                    ...base,
                    textAlign: "left",
                    direction: "ltr",
                  }),
                }}
              />
              <ErrorMessage
                name="city_id"
                component="div"
                className="text-red-500 text-xs mt-1"
              />
            </div>

            <div className="sm:col-span-2">
              <label
                htmlFor="address"
                className="block mb-2 text-sm font-medium text-gray-900 "
              >
                Exact Address
              </label>
              <Field
                as="textarea"
                id="address"
                name="address"
                rows={3}
                className="w-full rounded-lg border border-gray-300 bg-gray-50 p-2.5 text-sm text-gray-900 focus:border-cyan-500 focus:ring-cyan-500"
              />
              <ErrorMessage
                name="address"
                component="div"
                className="text-red-500 text-xs mt-1"
              />
            </div>

            <div>
              <label
                htmlFor="postal_code"
                className="block mb-2 text-sm font-medium text-gray-900 "
              >
                Postal Code
              </label>
              <Field
                type="text"
                id="postal_code"
                name="postal_code"
                className="w-full rounded-lg border border-gray-300 bg-gray-50 p-2.5 text-sm text-gray-900 focus:border-cyan-500 focus:ring-cyan-500"
                maxLength={10}
              />
              <ErrorMessage
                name="postal_code"
                component="div"
                className="text-red-500 text-xs mt-1"
              />
            </div>
            <div>
              <label
                htmlFor="email"
                className="block mb-2 text-sm font-medium text-gray-900 "
              >
                Email (Optional)
              </label>
              <Field
                type="email"
                id="email"
                name="email"
                className="w-full rounded-lg border border-gray-300 bg-gray-50 p-2.5 text-sm text-gray-900 focus:border-cyan-500 focus:ring-cyan-500"
              />
              <ErrorMessage
                name="email"
                component="div"
                className="text-red-500 text-xs mt-1"
              />
            </div>

            <div className="sm:col-span-2">
              <label
                htmlFor="description"
                className="block mb-2 text-sm font-medium text-gray-900 "
              >
                Order Description (Optional)
              </label>
              <Field
                as="textarea"
                id="description"
                name="description"
                rows={2}
                className="w-full rounded-lg border border-gray-300 bg-gray-50 p-2.5 text-sm text-gray-900 focus:border-cyan-500 focus:ring-cyan-500"
              />
            </div>
          </div>
        </Form>
      )}
    </Formik>
  );
};

export default CheckoutForm;
