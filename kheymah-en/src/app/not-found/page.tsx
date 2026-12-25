import Image from "next/image";
import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center h-screen ">
      <Image
        src="/assets/not-found.webp"
        alt="404 Error"
        width={300}
        height={300}
        className="mb-6"
      />
      <h1 className="text-4xl font-bold">Page Not Found</h1>
      <p className="text-lg mt-4 text-center">
        We are sorry, the page you are looking for does not exist.
      </p>
      <Link
        className="mt-6 px-4 py-2 bg-purple-500 text-white rounded
       hover:bg-purple-700"
        href={"/"}
      >
        Back to Home
      </Link>
    </div>
  );
}
