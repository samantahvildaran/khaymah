import React from "react";
import VideoBox from "./VideoBox";

interface VideoCardProps {
  image: string;
  poster: string;
}

const VideoCardAbout: React.FC<VideoCardProps> = ({ image, poster }) => {
  const data = {
    textSection: {
      title: "Introduction Video of Maryam Abadi Tent House",
      subtitle: "Tent Sewing",
      description: `Haj Asadollah was born in 1317 in a devout and religious family. He is one of the warm-hearted people of the Khalaf Bagh neighborhood in Yazd. Due to his interest in tailoring, he began tailoring work as an apprentice alongside skilled masters, sewing suits. His passion, expertise, and cleverness in tailoring led him to become the head of the Yazd tailors' guild for several years. Haj Asadollah Maryam Abadi began his service to Imam Hussein from 1340 with the first sewing of coverings for Fatemiyeh Yazd. His skill in drafting, design, decoration, and sewing coverings and tents for ceremonies made him one of the most renowned servants and organizers of mourning ceremonies for the Master of Martyrs. Among his honors are sewing tents for the Great Husseiniyeh of Imamzadeh Jafar Yazd and Shahzadeh Fazel Husseiniyeh of Yazd.`,
    },
  };

  return (
    <section
      className="bg-white bg-opacity-90 p-2 md:p-4"
      aria-labelledby="video-section-title"
      itemScope
      itemType="https://schema.org/VideoObject"
      dir="ltr"
    >
      <div
        className="flex flex-col md:flex-row gap-6 md:gap-8 p-6 md:p-8 rounded-3xl"
        style={{
          background:
            "linear-gradient(285deg, rgba(238,255,246,0.92) 67%, #FFFFFF 100%)",
        }}
      >
        {/* Text Content */}
        <div className="w-full md:w-5/12 space-y-4">
          <h2
            id="video-section-title"
            className="text-2xl font-extrabold text-gray-900 text-left"
            itemProp="name"
          >
            {data.textSection.title}
          </h2>

          <p className="text-gray-700 font-medium text-left">
            {data.textSection.subtitle}
          </p>

          <div className="w-12 h-1 bg-emerald-600 rounded-full"></div>

          <p
            className="text-gray-600 leading-relaxed text-justify text-sm"
            itemProp="description"
          >
            {data.textSection.description}
          </p>

          {/* <Link
            href="/about-us#more-videos"
            className="inline-block mt-4 text-emerald-700 hover:text-emerald-800 font-medium"
            aria-label="View more tent production videos"
          >
            View More Videos →
          </Link> */}
        </div>

        <div className="w-full md:w-7/12">
          <div className="relative aspect-video w-full rounded-xl overflow-hidden shadow-lg">
            <VideoBox image={image} poster={poster} />

            <meta itemProp="thumbnailUrl" content={poster} />
            <meta itemProp="uploadDate" content="2023-01-01" />
            <meta itemProp="duration" content="PT2M30S" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default VideoCardAbout;
