import Image from "next/image";

type LandingHeadProps = {
  image: string;
  title: string;
  short_description: string;
};

export default function LandingHead({
  image,
  title,
  short_description,
}: LandingHeadProps) {
  return (
    <div className="w-full landing-head relative">
      <div className="container container-2 mx-auto">
        <div className="grid lg:grid-cols-12 grid-cols-1 xl:items-start items-center justify-between container container-2 mx-auto px-4 xl:pl-32 gap-4">
          <div className="xl:text-left text-center xl:pt-16 2xl:pt-40 col-span-7">
            <h1 className="font-bold xl:text-4xl text-2xl text-[#CA8F27] relative md:top-7 xl:-top-16">
              {title}
            </h1>
            <div className="gold-line max-w-sm w-full h-0.5 md:top-7 xl:-top-16 relative mt-4"></div>
            <p className=" text-[#50493D] mt-4 text-justify xl:leading-10 leading-8 relative md:top-7 xl:-top-16 land-head-text">
              {short_description}
            </p>
          </div>
          <div className="relative col-span-5">
            <Image
              src={image}
              alt={title}
              className="object-contain xl:mb-0 mt-4 landing-head-img relative lg:-bottom-10 xl:-bottom-12 2xl:bottom-16 2xl:-right-4"
              width={730}
              height={650}
              priority
              sizes="(max-width: 768px) 120vw, (max-width: 1200px) 50vw, 40vw"
              quality={90}
              unoptimized={true}
            />
            <div className="absolute inset-x-0 bottom-0 h-1/12 bg-gradient-to-t from-white to-transparent opacity-80  lg:-bottom-10 xl:-bottom-12 2xl:bottom-16 mt-4"></div>
          </div>
        </div>
      </div>
    </div>
  );
}
