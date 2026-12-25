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
    title: "Production Unit",
    subtitle: "Tent Sewing",
    description: `Maryam Abadi Tent House, by utilizing professional and modern equipment as well as skilled personnel, is capable of producing and delivering the largest and most beautiful tents for Husseiniyehs, mosques, tekyehs, exhibitions, and halls. Our main activities include:
    Embroidery, sewing, and printing of various pulpit backdrops, flags, and religious standards…
    Manufacturing and supplying covers, travel tents, car covers, and roof racks…
    Production and sewing of various cellophane and fabric curtains…`,
    image: "/assets/images/tolid.jpg",
    gradientDirection: "left",
  },
  {
    title: "Flag Store",
    subtitle: "Ceremony Supplies",
    description: `The flag and religious supplies store offers various types of flags, banners, scarves, headbands, and religious equipment with high quality and a store design covering an area of 300 square meters.
With custom printing and sewing options, we stand by your religious ceremonies and rituals.
Fast nationwide shipping and specialized consultation are among the features of our services.`,
    details: [
      "Hand Flags",
      "Table Flags",
      "Standing Flags",
      "Triangular and Rectangular Banners",
      "Embroidered Religious Flags",
    ],
    image: "/assets/images/parcham.jpeg",
    reverseLayout: true,
    gradientDirection: "right",
  },
  {
    title: "Heyat Supplies Store",
    subtitle: "Tent Sewing",
    description:
      "Heyat supplies include hand flags, table flags, and large banners, inscriptions and printed fabrics with religious themes, scarves and headbands for mourners, as well as drums, cymbals, and chains for processions.",
    details: [
      "Inscriptions and Printed Fabrics",
      "Scarves and Headbands",
      "Service and Aba Clothing",
      "Drums, Cymbals, and Chains",
      "Curtains and Stage Decoration",
      "Religious Calligraphy Frames and Panels",
    ],
    footer:
      "Each of these items can be customized with your desired design, color, and text. With Forouzesh, everything you need to hold a magnificent religious gathering is available to you.",
    image: "/assets/images/heyat.jpg",
    gradientDirection: "left",
  },
  {
    title: "Commercial and Sales Unit",
    subtitle: "Ceremony Supplies",
    description:
      "The commercial unit of Maryam Abadi Tent House, with a wide distribution network across the country, is ready to serve valued customers. By providing specialized consultation and competitive prices, we bring you a reliable and optimized purchasing experience.",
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
    <div className="w-full p-2 md:p-4 bg-white bg-opacity-90" dir="ltr">
      <div
        className={`flex flex-col ${
          reverseLayout ? "md:flex-row-reverse" : "md:flex-row"
        } gap-4 md:gap-6 w-full`}
      >
        <div
          className={`w-full md:w-8/12 md:p-4 p-6 lg:p-8 rounded-3xl ${gradientClass}`}
        >
          <div className="flex flex-col gap-4">
            <h2 className="text-2xl font-extrabold text-gray-900 text-left">
              {title}
            </h2>

            <p className="text-gray-700 font-medium text-left">{subtitle}</p>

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
                    <p className="text-black text-sm text-left">{item}</p>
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
                  alt="Icon"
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
    <section className="space-y-8 py-8" dir="ltr">
      {cardsData.map((card, index) => (
        <AboutCard key={index} {...card} />
      ))}
    </section>
  );
}

export default AboutCards;
