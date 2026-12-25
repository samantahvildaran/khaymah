import Image from "next/image";
import React from "react";

type CardData = {
  title: string;
  subtitle: string;
  description: string;
  details?: string[];
  footer?: string;
  image: string;
  reverseLayout?: boolean;
  gradientDirection?: "left" | "right";
};

const cardsData: CardData[] = [
  {
    title: "واحد تولید",
    subtitle: "دوخت خیمه",
    description: `خیمه سرای مریم آبادی با بهره گیری از دستگاه های حرفه ای و روز دنیا و همچنین پرسنل متبحر امکان تولید  و تحویل بزرگترین و زیباترین خیمه های حسینیه ها، مساجد، تکایا، نمایشگاه ها و  سالن ها را دارد . عمده فعالیت های ما : 
    گلدوزی و دوخت و چاپ انواع پشت منبری و پرچم و علم های مذهبی …
    ساخت و تهیه پوش و چادرهای مسافرتی روکش و باربند ماشین …
    تولید و دوخت انواع پرده های سلفونی پارچه ای …
`,
    image: "/assets/images/tolid.jpg",
    gradientDirection: "left",
  },
  {
    title: "فروشگاه پرچم",
    subtitle: "ملزومات مراسم",
    description: `فروشگاه پرچم و ملزومات مذهبی  عرضه  انواع پرچم، کتیبه، شال، سربند و ادوات مذهبی با کیفیت بالا و طراحی فروشگاهی به مساحت 300 متر 
ما با امکان چاپ و دوخت سفارشی، همراه مراسم‌ها و آیین‌های مذهبی شما هستیم.
ارسال سریع به سراسر کشور و مشاوره تخصصی از ویژگی‌های خدمات ماست.`,
    details: [
      "پرچم دستی",
      "پرچم رومیزی",
      "پرچم ایستاده",
      "بیرق‌های مثلثی و مستطیلی",
      "پرچم مذهبی گلدوزی‌شده",
    ],
    image: "/assets/images/parcham.jpeg",
    reverseLayout: true,
    gradientDirection: "right",
  },
  {
    title: "فروشگاه ملزومات هیئت",
    subtitle: "دوخت خیمه",
    description:
      "ملزومات هیئت شامل پرچم‌های دستی، رومیزی و بیرق‌های بزرگ، کتیبه و پارچه‌نوشته با مضامین مذهبی، شال و سربند برای عزاداران، و طبل و سنج و زنجیر برای دسته‌جات است.",
    details: [
      "کتیبه و پارچه‌نوشته",
      "شال و سربند",
      "لباس خدمت و عبایی",
      "طبل، سنج و زنجیر",
      "پرده و دکور صحنه",
      "تابلو و قاب خطاطی مذهبی",
    ],
    footer:
      "هر یک از این اقلام قابلیت سفارش‌سازی با طرح، رنگ و متن دلخواه شما را دارند. با فروزش، هر آنچه برای برپایی با شکوه یک مجلس مذهبی نیاز دارید، در دسترس شماست.",
    image: "/assets/images/heyat.jpg",
    gradientDirection: "left",
  },
  {
    title: "واحد بازرگانی و فروش",
    subtitle: "ملزومات مراسم",
    description:
      "واحد بازرگانی خیمه سرای مریم‌آبادی با شبکه گسترده توزیع در سراسر کشور آماده خدمت‌رسانی به مشتریان گرامی است. ما با ارائه مشاوره تخصصی و قیمت‌های رقابتی، خرید مطمئن و بهینه را برای شما به ارمغان می‌آوریم.",
    image: "/assets/images/smp1.jpeg",
    reverseLayout: true,
    gradientDirection: "right",
  },
];

const AboutCard: React.FC<CardData> = ({
  title,
  subtitle,
  description,
  details = [],
  footer,
  image,
  reverseLayout = false,
  gradientDirection = "left",
}) => {
  const gradientClass =
    gradientDirection === "right"
      ? "bg-gradient-to-r from-emerald-50 to-white"
      : "bg-gradient-to-l from-emerald-50 to-white";

  return (
    <div className="w-full p-2 md:p-4 bg-white bg-opacity-90">
      <div
        className={`flex flex-col ${
          reverseLayout ? "md:flex-row-reverse" : "md:flex-row"
        } gap-4 md:gap-6 w-full`}
      >
        <div
          className={`w-full md:w-8/12 md:p-4 p-6 lg:p-8 rounded-3xl ${gradientClass}`}
        >
          <div className="flex flex-col gap-4">
            <h2 className="text-2xl font-extrabold text-gray-900">{title}</h2>

            <p className="text-gray-700 font-medium">{subtitle}</p>

            <div className="w-12 h-1 bg-emerald-600 rounded-full"></div>

            <p className="text-gray-600 leading-relaxed text-justify">
              {description}
            </p>

            {details.length > 0 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2 mt-2">
                {details.map((item, index) => (
                  <div key={index} className="flex items-center gap-3 mt-1.5">
                    <div className="flex-shrink-0">
                      <div className="w-5 h-5 rounded-full bg-emerald-200"></div>
                    </div>
                    <p className="text-black text-sm">{item}</p>
                  </div>
                ))}
              </div>
            )}

            {footer && (
              <p className="text-gray-600 leading-relaxed text-sm text-justify mt-4">
                {footer}
              </p>
            )}
          </div>
        </div>

        <div className="w-full md:w-5/12 p-2 md:p-4 relative">
          <div className="relative w-full h-full rounded-xl overflow-hidden shadow-lg">
            <Image
              src={image}
              alt={title}
              width={400}
              height={300}
              className="object-cover w-full h-full lg:min-h-[320px] min-w-[200px]"
              priority
            />

            <div className="absolute inset-0 flex items-center justify-center">
              <div className="bg-emerald-600 flex items-center justify-center rounded-full w-16 h-16 p-2 pulse">
                <Image
                  src="/assets/images/icon.png"
                  alt="آیکون"
                  width={40}
                  height={40}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

function AboutCards() {
  return (
    <section className="space-y-8 py-8">
      {cardsData.map((card, index) => (
        <AboutCard key={index} {...card} />
      ))}
    </section>
  );
}

export default AboutCards;
