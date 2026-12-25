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
    title: "وحدة الإنتاج",
    subtitle: "خياطة الخيمة",
    description: `تقوم خيمة سراي مريم آبادي بالاعتماد على أحدث الأجهزة الاحترافية والكوادر الخبيرة بإنتاج وتسليم أكبر وأجمل خيام الحسينيات والمساجد والتكايا والمعارض والقاعات. ومن أبرز أنشطتنا:
تطريز وخياطة وطباعة مختلف أنواع الرايات واليافطات والمنابر والأعلام الدينية...
تصنيع وتجهيز الأغطية والخيام السفرية وأغطية السيارات وحوامل الأمتعة...
إنتاج وخياطة مختلف أنواع الستائر السلفونية والقماشية...`,
    image: "/assets/images/tolid.jpg",
    gradientDirection: "left",
  },
  {
    title: "متجر الأعلام",
    subtitle: "مستلزمات المناسبات",
    description: `متجر الأعلام والمستلزمات الدينية يقدّم مختلف أنواع الأعلام، والكتائب، والأوشحة، والعصبات، والأدوات الدينية بجودة عالية وتصميم مميز ضمن متجر بمساحة 300 متر.
كما نتيح خدمة الطباعة والخياطة حسب الطلب لنكون إلى جانب مناسباتكم وشعائركم الدينية.
ومن مزايا خدماتنا الشحن السريع إلى جميع أنحاء البلاد والاستشارات المتخصصة.`,
    details: [
      "علم يدوي",
      "علم مكتبي",
      "علم قائم",
      "رايات مثلثة ومستطيلة",
      "علم ديني مطرز",
    ],
    image: "/assets/images/parcham.jpeg",
    reverseLayout: true,
    gradientDirection: "right",
  },
  {
    title: "متجر مستلزمات الهيئة",
    subtitle: "خياطة الخيمة",
    description:
      "تشمل مستلزمات الهيئة الأعلام اليدوية والمكتبية والرايات الكبيرة، والكتائب واللافتات القماشية ذات المضامين الدينية، والأوشحة والعصبات للمُعزّين، وكذلك الطبول والصنوج والسلاسل للمواكب.",
    details: [
      "كتائب ولافتات قماشية",
      "أوشحة وعصبات",
      "ملابس الخدمة والعباءات",
      "طبول وصنوج وسلاسل",
      "ستائر وديكور المسرح",
      "لوحات وإطارات خط ديني",
    ],
    footer:
      "كل واحد من هذه المنتجات قابل للتخصيص حسب التصميم واللون والنص الذي ترغبون به. مع فروزش، كل ما تحتاجونه لإقامة مجلس ديني مهيب سيكون في متناولكم.",
    image: "/assets/images/heyat.jpg",
    gradientDirection: "left",
  },
  {
    title: "وحدة التجارة والمبيعات",
    subtitle: "مستلزمات المناسبات",
    description:
      "وحدة التجارة في خيمة سراي مريم آبادي، من خلال شبكة توزيع واسعة في جميع أنحاء البلاد، على أتم الاستعداد لخدمة العملاء الكرام. نحن نقدم استشارات متخصصة وأسعارًا تنافسية لنمنحكم تجربة شراء موثوقة ومثالية.",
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
    <div className="w-full p-2 md:p-4 bg-white bg-opacity-90" dir="rtl">
      <div
        className={`flex flex-col ${
          reverseLayout ? "md:flex-row-reverse" : "md:flex-row"
        } gap-4 md:gap-6 w-full`}
      >
        <div
          className={`w-full md:w-8/12 md:p-4 p-6 lg:p-8 rounded-3xl ${gradientClass}`}
        >
          <div className="flex flex-col gap-4 text-right">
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
                  alt="أيقونة"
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
    <section className="space-y-8 py-8" dir="rtl">
      {cardsData.map((card, index) => (
        <AboutCard key={index} {...card} />
      ))}
    </section>
  );
}

export default AboutCards;
