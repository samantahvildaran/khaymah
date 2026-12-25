import Image from "next/image";
import lineBg from "../../../public/assets/images/linebg.png";

export default function DividerLine() {
  return (
    <div
      className="flex items-center justify-center py-4 w-full"
      aria-hidden="true"
    >
      <div className="relative w-full h-4 max-w-3xl">
        <Image
          src={lineBg}
          alt="Decorative divider line"
          fill
          className="object-contain"
          sizes="(max-width: 768px) 100vw, 80vw"
          priority
        />
      </div>
    </div>
  );
}
