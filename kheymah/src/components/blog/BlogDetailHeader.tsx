import Image from "next/image";

interface BlogDetailHeaderProps {
  title: string;
  image: string;
}

const BlogDetailHeader = ({ title, image }: BlogDetailHeaderProps) => {
  return (
    <header className="relative">
      <div className="absolute inset-0 bg-black/30 z-10 bottom-2 head-bg-gray"></div>

      <div className="relative h-64 md:h-96 w-full head-bg-gray">
        <Image
          src={image}
          alt={title}
          fill
          className="object-cover "
          priority
          sizes="(max-width: 768px) 100vw, 80vw"
          unoptimized={true}
        />
      </div>

      <div className="container relative z-20 px-4 mx-auto -mt-16 md:-mt-24">
        <div className="bg-white p-4 md:p-8 rounded-lg shadow-xl max-w-4xl mx-auto">
          <h1 className="md:text-3xl text-center font-bold text-gray-900 mb-2">
            {title}
          </h1>
        </div>
      </div>
    </header>
  );
};

export default BlogDetailHeader;
