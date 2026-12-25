import Image from "next/image";
import { ApiResponseAbout } from "@/types/aboutUsTypes";

interface AboutUsBannerProps {
  serverAbout?: ApiResponseAbout;
}

const AboutUsBanner = ({ serverAbout }: AboutUsBannerProps) => {
  return (
    <section
      aria-label="درباره خیمه سرای مریم آبادی"
      className="w-full md:mb-14 mb-10 mt-0"
      itemScope
      itemType="http://schema.org/AboutPage"
    >
      <div className="md:hidden w-full mt-6 relative">
        <div
          className="relative w-full bg-cover bg-[url('/assets/images/bgbn3.jpg')] rounded-xl pt-6 pb-6 min-h-[400px] flex flex-col items-center"
          itemScope
          itemType="http://schema.org/Organization"
        >
          <div className="absolute w-[135px] h-[75px] -left-0 -top-8 z-10 transform -translate-y-3/7">
            <Image
              width={135}
              height={75}
              className="rounded-br-3xl object-cover"
              alt="تیم خیمه سرای مریم آبادی"
              src="/assets/images/Group-15.png"
              sizes="(max-width: 768px) 135px"
              priority
            />
          </div>

          <div className="absolute top-0 flex flex-col items-center justify-center mb-4 left-1/2 transform -translate-x-1/2">
            <Image
              className="w-8 h-2.5"
              alt="تزئینات سربرگ"
              src="/assets/images/Asset-1-3-1.png"
              width={32}
              height={10}
              priority
            />
            <div className="flex flex-row space-x-2 items-center mt-1">
              <Image
                className="w-5 h-6"
                alt="تزئینات کناری"
                src="/assets/images/Group-2-1.png"
                width={20}
                height={24}
              />
              <div className="w-[107px] h-[45px] relative">
                <Image
                  alt="نام خیمه سرای مریم آبادی"
                  src="/assets/images/name-banner.png"
                  width={107}
                  height={45}
                  sizes="(max-width: 768px) 107px"
                  priority
                />
              </div>
              <Image
                className="w-5 h-6 rotate-180"
                alt="تزئینات کناری"
                src="/assets/images/Group-2-1.png"
                width={20}
                height={24}
              />
            </div>
          </div>

          <div className="px-3 mb-4 mt-10" itemProp="description">
            <p className="text-gray-200 text-xs text-justify leading-6">
              حاج اسدالله مریم آبادی با بیش از ۵۰ سال تجربه در دوخت خیمه‌های
              عزای امام حسین (ع)، هنری را به ارث برده که نسل به نسل منتقل شده و
              همواره در خدمت فرهنگ عاشورایی است. خدمات او نه تنها شامل دوخت
              خیمه‌های زیبا و با کیفیت است، بلکه به حفظ و ترویج سنت‌های مذهبی و
              فرهنگی نیز کمک می‌کند.
            </p>
          </div>

          <div className="w-[calc(100%-4rem)]">
            <div
              className="grid grid-cols-2 gap-3 mx-auto"
              style={{ maxWidth: "400px" }}
            >
              {serverAbout?.achievements.map((item, index) => (
                <div
                  key={index}
                  className="bg-white/95 rounded-[5px] shadow-lg"
                  itemProp="makesOffer"
                  itemScope
                  itemType="http://schema.org/Offer"
                >
                  <div className="rounded-t-[5px] w-full p-2 bg-[#dbbe80] text-gray-600 text-center text-sm">
                    <span itemProp="name">{item.title}</span>
                  </div>
                  <p className="p-4 text-gray-400 text-center text-sm leading-7">
                    <span className="text-gray-600 font-bold" itemProp="price">
                      {item.value}
                    </span>
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="hidden md:flex">
        <div className="relative w-full md:h-[390px] mt-0 mb-28">
          <div
            className="absolute w-full md:h-[340px] bg-cover bg-[url('/assets/images/bgbn3.jpg')] left-0 xl:top-1/5 top-0 rounded-xl"
            itemScope
            itemType="http://schema.org/Organization"
          >
            <div className="relative w-full h-full flex justify-center">
              <div className="absolute flex flex-col items-center justify-center top-0">
                <Image
                  className="w-10 h-3"
                  alt="تزئینات سربرگ"
                  src="/assets/images/Asset-1-3-1.png"
                  width={40}
                  height={12}
                  priority
                />
                <div className="flex flex-row space-x-3 items-center">
                  <Image
                    className="w-6 h-7"
                    alt="تزئینات کناری"
                    src="/assets/images/Group-2-1.png"
                    width={24}
                    height={28}
                  />
                  <div className="w-60 relative h-[60px]">
                    <Image
                      alt="نام خیمه سرای مریم آبادی"
                      src="/assets/images/name-banner.png"
                      priority
                      width={250}
                      height={250}
                    />
                  </div>
                  <Image
                    className="w-6 h-7 rotate-180"
                    alt="تزئینات کناری"
                    src="/assets/images/Group-2-1.png"
                    width={24}
                    height={28}
                  />
                </div>
              </div>

              <div className="absolute right-6 top-1/4" itemProp="description">
                <p className="text-gray-300 text-sm pt-[37px] pr-[58px] font-[410] text-justify md:w-11/12 xl:w-8/14 mb-9 lg:leading-9 leading-8">
                  حاج اسدالله مریم آبادی با بیش از ۵۰ سال تجربه در دوخت خیمه‌های
                  عزای امام حسین (ع)، هنری را به ارث برده که نسل به نسل منتقل
                  شده و همواره در خدمت فرهنگ عاشورایی است. خدمات او نه تنها شامل
                  دوخت خیمه‌های زیبا و با کیفیت است، بلکه به حفظ و ترویج سنت‌های
                  مذهبی و فرهنگی نیز کمک می‌کند. حاج اسدالله مریم آبادی با دقت و
                  مهارت خاص خود، خیمه‌هایی را می‌دوزد که نماد عشق و ارادت به اهل
                  بیت (ع) هستند و هر کدام از آن‌ها داستانی از وفاداری و تعهد به
                  ارزش‌های اسلامی را روایت می‌کنند.
                </p>
              </div>
            </div>
          </div>

          <div className="absolute w-[256px] h-[150px] xl:w-[435px] xl:h-[290px] left-0 -top-14 xl:top-0 ">
            <Image
              width={435}
              height={290}
              className="rounded-br-4xl object-cover"
              alt="تیم خیمه سرای مریم آبادی"
              src="/assets/images/Group-15.png"
              sizes="(min-width: 768px) 453px"
              priority
            />
          </div>

          <div className="absolute w-full h-fit xl:-bottom-24 md:-bottom-36 -bottom-32 left-0 flex justify-center">
            <div className="grid xl:grid-cols-4 grid-cols-2 mx-auto justify-center items-center xl:gap-8 gap-4">
              {serverAbout?.achievements.map((item, index) => (
                <div
                  key={index}
                  className="bg-white rounded-[5px] w-[14.3rem] shadow-lg"
                  itemProp="makesOffer"
                  itemScope
                  itemType="http://schema.org/Offer"
                >
                  <div className="rounded-t-[5px] w-full p-2 bg-[#dbbe80] text-gray-600 text-center text-sm">
                    <span itemProp="name">{item.title}</span>
                  </div>
                  <p className="p-5 text-gray-400 text-center text-sm leading-7">
                    <span className="text-gray-600 font-bold" itemProp="price">
                      {item.value}
                    </span>
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutUsBanner;
