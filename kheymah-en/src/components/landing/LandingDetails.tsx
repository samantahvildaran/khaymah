import { Landing } from "@/types/landingTypes";
import LandingHead from "./LandingHead";
import Image from "next/image";
import Projects from "../home/Projects";

export default function LandingDetails({ landing }: { landing: Landing }) {
  console.log(landing);

  return (
    <div className="bg-[#eee] text-gray-800">
      <LandingHead
        image={landing?.image}
        title={landing?.title}
        short_description={landing?.short_description}
      />
      <div className="my-20"></div>
      <div className="container mx-auto rounded-lg p-4 pt-0">
        <h2 className="text-center text-gray-700 font-black mb-6 relative md:-top-5 -top-3 text-xl md:text-4xl">
          {landing?.title}
        </h2>
        <div className="relative w-full mb-6 overflow-hidden">
          <Image
            width={70}
            height={70}
            alt={"icon"}
            src={"/assets/images/landing-half.png"}
            className="mx-auto absolute right-[50%] translate-x-[50%] z-10 -top-22 -rotate-90"
            priority
          />

          <Image
            width={70}
            height={70}
            alt={"icon"}
            src={"/assets/images/landing-half.png"}
            className="mx-auto absolute -rotate-180 md:right-8 -right-5 top-0"
            priority
          />
          <Image
            width={70}
            height={70}
            alt={"icon"}
            src={"/assets/images/landing-half.png"}
            className="mx-auto absolute  md:left-8 -left-5 top-0"
            priority
          />
          <div className="text-center mx-auto rounded-2xl p-4 relative bg-cus pt-12 p-line-h">
            <div
              className="blog-content"
              dangerouslySetInnerHTML={{ __html: landing?.content }}
            />
          </div>
        </div>
        <div className="sm:flex flex-col sm:flex-row grid grid-cols-2 md:gap-20 gap-8 gap-y-14 justify-center px-4 my-20">
          {landing?.attributes?.map((item) => {
            return (
              <div
                key={item?.id}
                className="flex flex-col items-center gap-2 bg-cus-2 relative w-full justify-center"
              >
                <Image
                  width={224}
                  height={100}
                  alt={"icon"}
                  src={"/assets/images/69999.png"}
                  className="mx-auto absolute left-0 -top-4 z-0"
                  priority
                />
                <span className="font-black text-[#8C7777]  text-sm z-10 mt-4">
                  {item?.name}
                </span>
                <span className="text-black text-xs z-10">{item?.value}</span>
              </div>
            );
          })}
        </div>
        <div className="grid grid-cols-12 items-center gap-4 mt-10">
          <div className="bg-[#D9D9D9] h-full md:col-span-4 col-span-12 w-full rounded-xl flex items-center justify-center">
            {" "}
            Photo
          </div>
          {landing?.video ? (
            <div className="px-4 md:col-span-8 col-span-12">
              <div className="max-w-5xl mx-auto rounded-2xl overflow-hidden">
                <video
                  controls
                  preload="metadata"
                  className="w-full object-cover h-[420px]"
                  itemProp="contentUrl"
                >
                  <source src={landing?.video} type="video/mp4" />
                </video>
              </div>
            </div>
          ) : (
            ""
          )}
        </div>
        <div className="my-10"></div>
        {landing?.projects ? (
          <Projects
            projects={landing?.projects || []}
            sideImageAlt="Projects icon"
            title="Projects"
          />
        ) : (
          ""
        )}
      </div>
      <div className="py-10"></div>
    </div>
  );
}
