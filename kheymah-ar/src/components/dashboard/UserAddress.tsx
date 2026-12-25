/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import { Formik, Form, Field, ErrorMessage } from "formik";
import Button from "../ui/Button";
import useProvincesAndCities from "@/hooks/useProvincesAndCities";
import { User } from "@/types/headerTypes";
import * as Yup from "yup";
import Select from "react-select";
import { useEffect } from "react";

interface Address {
  id: string;
  province_id: string;
  city_id: string;
  province: { id: string; name: string };
  city: { id: string; name: string };
  postal_code: string;
  address: string;
  is_default: boolean;
}

interface UserAddressProps {
  userInfo: User;
  onEdit: (addressId: string) => void;
}

const addressSchema = Yup.object().shape({
  province_id: Yup.string().required("اختيار المحافظة مطلوب"),
  city_id: Yup.string().required("اختيار المدينة مطلوب"),
  postal_code: Yup.string()
    .required("الرمز البريدي مطلوب")
    .matches(/^\d{10}$/, "يجب أن يتكون الرمز البريدي من 10 أرقام"),
  address: Yup.string().required("العنوان مطلوب"),
});

const UserAddress = ({ userInfo, onEdit }: UserAddressProps) => {
  console.log(userInfo);

  return (
    <div
      className="flex flex-col w-full bg-white rounded-3xl shadow-lg border border-gray-100 p-6 sm:p-8"
      dir="rtl"
    >
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold text-gray-800">عناويني</h2>
        <Button
          onClick={() => onEdit("new")}
          className="bg-indigo-600 text-white hover:bg-indigo-700 px-4 py-2 rounded-lg"
        >
          إضافة عنوان جديد
        </Button>
      </div>

      {userInfo.address ? (
        <div className="grid grid-cols-1 md:grid-cols-1 gap-4">
          <AddressCard
            address={userInfo?.address}
            onEdit={() => onEdit(userInfo?.address.id)}
          />
        </div>
      ) : (
        <div className="text-center py-8 text-gray-500">لا يوجد عنوان مسجل</div>
      )}
    </div>
  );
};

const AddressCard = ({
  address,
  onEdit,
}: {
  address: Address;
  onEdit: () => void;
}) => {
  return (
    <div
      className="border border-gray-200 rounded-xl p-4 hover:shadow-md transition-shadow"
      dir="rtl"
    >
      <div className="flex justify-between items-start mb-2">
        <h3 className="font-semibold text-gray-800">
          {address.province?.name} - {address.city?.name}
        </h3>
        <button
          onClick={onEdit}
          className="text-indigo-600 hover:text-indigo-800 text-sm"
        >
          تعديل
        </button>
      </div>

      <p className="text-gray-600 mb-2">{address?.address}</p>
      <p className="text-gray-500 text-sm">
        الرمز البريدي: {address?.postal_code}
      </p>
    </div>
  );
};

interface AddressFormProps {
  initialData?: Address;
  onSubmit: (values: Omit<Address, "id" | "is_default">) => Promise<void>;
  onCancel: () => void;
}

const AddressForm = ({ initialData, onSubmit, onCancel }: AddressFormProps) => {
  const { provinces, cities, loading, fetchCities } = useProvincesAndCities();

  const initialValues = {
    province_id: initialData?.province?.id || "",
    city_id: initialData?.city?.id || "",
    postal_code: initialData?.postal_code || "",
    address: initialData?.address || "",
  };

  useEffect(() => {
    if (initialData?.province?.id) {
      fetchCities(parseInt(initialData.province.id));
    }
  }, [initialData?.province?.id]);

  const handleSubmit = async (values: any, { setSubmitting }: any) => {
    try {
      const province =
        provinces.find((p) => p.id.toString() === values.province_id)?.name ||
        "";
      const city =
        cities.find((c) => c.id.toString() === values.city_id)?.name || "";

      await onSubmit({
        ...values,
        province,
        city,
      });
    } finally {
      setSubmitting(false);
    }
  };

  const provinceOptions = provinces.map((p) => ({
    value: p.id.toString(),
    label: p.name,
  }));

  const cityOptions = cities.map((c) => ({
    value: c.id.toString(),
    label: c.name,
  }));

  return (
    <div
      className="w-full bg-white rounded-3xl shadow-lg border border-gray-100 p-6 sm:p-8"
      dir="rtl"
    >
      <h2 className="text-xl font-bold text-gray-800 mb-6">
        {initialData ? "تعديل العنوان" : "إضافة عنوان جديد"}
      </h2>

      <Formik
        initialValues={initialValues}
        validationSchema={addressSchema}
        onSubmit={handleSubmit}
        enableReinitialize={true}
      >
        {({ setFieldValue, values, isSubmitting, errors, touched }) => (
          <Form className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="province_id"
                  className="block mb-2 text-sm font-medium text-gray-900"
                >
                  المحافظة
                </label>
                <Select
                  id="province_id"
                  name="province_id"
                  options={provinceOptions}
                  value={
                    provinceOptions.find(
                      (option) => option.value === values.province_id,
                    ) || null
                  }
                  onChange={(option: any) => {
                    setFieldValue("province_id", option ? option.value : "");
                    setFieldValue("city_id", "");
                    if (option) {
                      fetchCities(parseInt(option.value));
                    }
                  }}
                  defaultInputValue={initialData?.province?.name}
                  placeholder="اختر المحافظة"
                  isClearable
                  isLoading={loading.provinces}
                  isDisabled={loading.provinces}
                  classNamePrefix="react-select"
                  className={`text-sm text-gray-700 ${
                    errors.province_id && touched.province_id
                      ? "border-red-500"
                      : ""
                  }`}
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
                  المدينة
                </label>
                <Select
                  id="city_id"
                  name="city_id"
                  options={cityOptions}
                  value={
                    cityOptions.find(
                      (option) => option.value === values.city_id,
                    ) || null
                  }
                  onChange={(option: any) => {
                    setFieldValue("city_id", option ? option.value : "");
                  }}
                  placeholder={
                    loading.cities ? "جارٍ تحميل المدن..." : "اختر المدينة"
                  }
                  defaultInputValue={initialData?.city?.name}
                  isClearable
                  isLoading={loading.cities}
                  isDisabled={!values.province_id || loading.cities}
                  classNamePrefix="react-select"
                  className={`text-sm text-gray-700 ${
                    errors.city_id && touched.city_id ? "border-red-500" : ""
                  }`}
                />
                <ErrorMessage
                  name="city_id"
                  component="div"
                  className="text-red-500 text-xs mt-1"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="postal_code"
                className="block mb-2 text-sm font-medium text-gray-900"
              >
                الرمز البريدي
              </label>
              <Field
                type="text"
                id="postal_code"
                name="postal_code"
                className="w-full rounded-lg border border-gray-300 bg-gray-50 p-2.5 text-sm text-gray-900 focus:border-indigo-500 focus:ring-indigo-500"
                maxLength="10"
              />
              <ErrorMessage
                name="postal_code"
                component="div"
                className="text-red-500 text-xs mt-1"
              />
            </div>

            <div>
              <label
                htmlFor="address"
                className="block mb-2 text-sm font-medium text-gray-900"
              >
                العنوان التفصيلي
              </label>
              <Field
                as="textarea"
                id="address"
                name="address"
                rows={4}
                className="w-full rounded-lg border border-gray-300 bg-gray-50 p-2.5 text-sm text-gray-900 focus:border-indigo-500 focus:ring-indigo-500"
              />
              <ErrorMessage
                name="address"
                component="div"
                className="text-red-500 text-xs mt-1"
              />
            </div>

            <div className="flex justify-end gap-4 pt-4">
              <Button
                type="button"
                onClick={onCancel}
                className="bg-gray-200 text-gray-700 hover:bg-gray-300 px-6 py-2 rounded-lg"
              >
                إلغاء
              </Button>

              <Button
                type="submit"
                disabled={isSubmitting}
                className="bg-indigo-600 text-white hover:bg-indigo-700 px-6 py-2 rounded-lg disabled:opacity-50"
              >
                {isSubmitting ? "جارٍ الحفظ..." : "حفظ العنوان"}
              </Button>
            </div>
          </Form>
        )}
      </Formik>
    </div>
  );
};

export { UserAddress, AddressForm };
