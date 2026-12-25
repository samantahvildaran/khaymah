"use client";

import ContactForm from "@/components/contactus/ContactForm";
import ContactInfoCard from "@/components/contactus/ContactInfoCard";
import SocialMediaLinks from "@/components/contactus/SocialMediaLinks";
import StoreLocationCard from "@/components/contactus/StoreLocationCard";
import { fetchAbout, fetchSettings } from "@/libs/api/dataFetcher";
import { ApiResponseAbout } from "@/types/aboutUsTypes";
import { SettingsResult } from "@/types/headerTypes";
import { useEffect, useState } from "react";

const ContactUs = () => {
  const [dataAbout, setDataAbout] = useState<ApiResponseAbout>();
  const [setting, setSettingData] = useState<SettingsResult>();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [settings, about] = await Promise.all([
          fetchSettings(),
          fetchAbout(),
        ]);
        setSettingData(settings.result);
        setDataAbout(about);
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };

    fetchData();
  }, []);

  return (
    <section className="bg-gray-50" dir="rtl" lang="ar">
      <div className="container mx-auto px-4 py-8">
        <div className="text-center py-8">
          <h2 className="md:text-4xl text-2xl font-black text-cyan-600 mb-4">
            التواصل مع الإدارة
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-4">
          {dataAbout?.stores.map((store, index) => (
            <StoreLocationCard key={index} store={store} />
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-4">
          <ContactForm />

          <div className="space-y-4">
            <ContactInfoCard
              phone={setting?.info_tel}
              workingHours="من السبت إلى الأربعاء من الساعة 9 صباحاً حتى 7 مساءً"
              description="نحن مستعدون لمساعدتك والإجابة عن أي سؤال لديك."
            />

            <SocialMediaLinks socialMedia={dataAbout?.contact?.social_media} />
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactUs;
