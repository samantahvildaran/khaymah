import React from "react";
import Image from "next/image";
import TitleSection from "../common/TitleSection";

interface Personnel {
  image: string;
  name: string;
  position: string;
}

interface TeamAndMapProps {
  personnel: Personnel[];
}

export const AboutTeamSection: React.FC<TeamAndMapProps> = ({
  personnel = [],
}) => {
  console.log(personnel);

  return (
    <section className="w-full" dir="ltr">
      <div className="px-4 md:px-8 lg:px-16 xl:px-32 py-12 w-full">
        <TitleSection title="Maryam Abadi Tent House Team" />

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-6 overflow-x-auto 2xl:gap-6 gap-4 justify-center w-full py-3">
          {personnel.map((item, index) => (
            <article
              key={index}
              className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300 p-4 w-full"
              itemScope
              itemType="https://schema.org/Person"
            >
              <div className="relative  w-full">
                <Image
                  src={item.image}
                  alt={`Photo of ${item.name} - ${item.position}`}
                  width={300}
                  height={300}
                  className="object-cover w-full h-full"
                  loading="lazy"
                  unoptimized={true}
                />
                <div className="absolute inset-0 bg-gradient-to-b from-transparent to-emerald-800/70 opacity-90"></div>
              </div>
              <div className="p-4 text-center">
                <h3 className="font-semibold text-gray-800" itemProp="jobTitle">
                  {item.position}
                </h3>
                <p className="text-emerald-700 mt-1" itemProp="name">
                  {item.name}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
