import Image from "next/image";
import Link from "next/link";

interface Achievement {
  title: string;
  value: string;
}

interface Section1 {
  title: string;
  title2: string;
  subtitle: string;
  description: string;
}

interface Section2 {
  image: string;
}

interface Section3 {
  achivements: Achievement[];
}

interface PropsType {
  section1: Section1;
  section2: Section2;
  section3: Section3;
}

const Sec1 = ({ section1 }: { section1: Section1 }) => {
  return (
    <div className="flex flex-col p-6 px-3 text-gray-800" dir="ltr">
      <h1 className="text-xl md:text-2xl font-extrabold leading-tight mb-2 border-b border-[#dadddf] pb-4 text-left">
        {section1.title}
        <span className="text-[#68a49c]"> {section1.title2}</span>
      </h1>

      <p className="text-gray-600 mb-4 text-left">{section1.subtitle}</p>

      <p className="text-sm text-justify mb-6 leading-8">
        {section1.description}
      </p>

      <div className="flex gap-3">
        {/* <Link
          href="/aboutus"
          className="flex text-sm items-center gap-1 bg-[#68a49c] hover:bg-emerald-700 text-white px-4 py-2 rounded-lg transition-colors duration-300"
          aria-label="More information about Maryam Abadi Tent House"
        >
          More Information
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="w-4 h-4"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M15 19l-7-7 7-7"
            />
          </svg>
        </Link> */}

        <Link
          href="/products"
          className="bg-white text-sm text-[#68a49c] border border-[#68a49c] hover:bg-emerald-50 px-4 py-2 rounded-lg transition-colors duration-300"
          aria-label="View Maryam Abadi Tent House products"
        >
          Our Products
        </Link>
      </div>
    </div>
  );
};

const Sec2 = ({ image }: { image: string }) => {
  return (
    <div
      className="relative rounded-xl overflow-hidden flex justify-center h-full items-start pb-4"
      dir="ltr"
    >
      <Image
        src={image}
        alt="Maryam Abadi Tent House production workshop"
        className="object-cover relative z-20"
        width={250}
        height={350}
        priority
        unoptimized={true}
      />
      <Image
        width={450}
        height={450}
        alt={"icon"}
        src={"/assets/images/vectorn.png"}
        className="mx-auto absolute left-[50%] -translate-x-[50%] top-40 md:hidden lg:block z-10"
        priority
      />
    </div>
  );
};

const Sec3 = ({ section3 }: { section3: Section3 }) => {
  return (
    <div className="relative p-6 rounded-xl" dir="ltr">
      <div className="absolute inset-y-0 left-0 w-1/2 z-0"></div>

      <div className="relative z-10">
        {section3.achivements.map((item, index) => (
          <div key={index} className="flex items-center gap-2 mb-3">
            <div className="flex items-center justify-center rounded-xl bg-[#ddc181] text-[#5a3f02] w-10 h-10 text-sm">
              {item.value}
            </div>
            <h3 className="text-gray-800 text-left">{item.title}</h3>
          </div>
        ))}
        <Image
          src="/assets/images/bn12.png"
          alt="sign"
          className="object-cover w-24"
          width={100}
          height={100}
          priority
        />
        <Image
          src="/assets/images/tandis.png"
          alt="Statue"
          className="object-cover w-[74%]"
          width={300}
          height={100}
          priority
        />
      </div>
    </div>
  );
};

const BannerHeader = ({ section1, section2, section3 }: PropsType) => {
  return (
    <>
      {/* Desktop */}
      <div className="hidden lg:flex items-stretch gap-8" dir="ltr">
        <div className="flex-1">
          <Sec1 section1={section1} />
        </div>
        <div className="flex-1">
          <Sec2 image={section2.image} />
        </div>
        <div className="flex-1">
          <Sec3 section3={section3} />
        </div>
      </div>

      {/* Tablet */}
      <div className="hidden md:flex lg:hidden flex-col gap-8" dir="ltr">
        <div className="flex gap-8">
          <div className="flex-1">
            <Sec1 section1={section1} />
          </div>
          <div className="flex-1">
            <Sec2 image={section2.image} />
          </div>
        </div>
        <div className="w-full">
          <Sec3 section3={section3} />
        </div>
      </div>

      {/* Mobile */}
      <div className="flex md:hidden flex-col gap-8" dir="ltr">
        <Sec1 section1={section1} />
        <Sec2 image={section2.image} />
        <Sec3 section3={section3} />
      </div>
    </>
  );
};

export default BannerHeader;
