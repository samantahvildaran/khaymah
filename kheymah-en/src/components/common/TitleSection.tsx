import Image from "next/image";
import headImg from "../../../public/assets/images/Group-3-min.png";
import bottomImg from "../../../public/assets/images/bttitlec.png";

export default function TitleSection({ title }: { title: string | undefined }) {
  return (
    <div className="flex flex-col items-center" dir="ltr">
      <Image
        className="md:w-12 w-6 "
        alt="headImg"
        src={headImg.src}
        width={48}
        height={24}
        unoptimized={true}
      />
      <div className="relative categoryImageBg pt-3 text-lg md:text-xl font-bold text-cyan-600 text-center">
        {title}
      </div>
      <div className="-mt-12 -md:mt-12  xl:-mt-8">
        <Image
          width={170}
          height={100}
          className=""
          src={bottomImg.src}
          alt="Bottom Title"
          unoptimized={true}
        />
      </div>
    </div>
  );
}
