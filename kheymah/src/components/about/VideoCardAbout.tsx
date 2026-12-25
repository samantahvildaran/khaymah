import React from "react";
import VideoBox from "./VideoBox";

interface VideoCardProps {
  image: string;
  poster: string;
}

const VideoCardAbout: React.FC<VideoCardProps> = ({ image, poster }) => {
  const data = {
    textSection: {
      title: "ویدیو معرفی خیمه سرای مریم‌آبادی",
      subtitle: "دوخت خیمه",
      description: `حاج اسدالله در سال ۱۳۱۷ در خانواده ای متدین و مذهبی دیده به جهان گشود وی از اهالی خونگرم محله ی خلف باغ یزد است. با علاقه ای که به خیاطی داشت کار خیاطی را با شاگردی کنار استادان ماهر به دوخت کت و شلوار پرداخت. علاقه ، تبحر ، زیرکی وی در خیاطی وی را برای چندین سال به ریاست صنف خیاطان یزد در آورد. حاج اسدالله مریم آبادی خادم الحسینی خود را از سال ۱۳۴۰ با اولین دوخت پوش برای فاطمیه یزد شروع کرد. مهارت وی در نقشه کشی ، طراحی و تزئین و دوخت پوش و خیمه های مجالس وی را در این حرفه به یکی از نام آورترین خادم برگزارکننده مجالس سوگواری سالار شهیدان رسانده است.از جمله افتخارات وی دوخت خیمه برای حسینیه اعظم امامزاده جعفر یزد ،حسینیه شاهزاده فاضل یزد.`,
    },
  };

  return (
    <section
      className="bg-white bg-opacity-90 p-2 md:p-4"
      aria-labelledby="video-section-title"
      itemScope
      itemType="https://schema.org/VideoObject"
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
            className="text-2xl font-extrabold text-gray-900"
            itemProp="name"
          >
            {data.textSection.title}
          </h2>

          <p className="text-gray-700 font-medium">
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
            aria-label="مشاهده ویدیوهای بیشتر از تولید خیمه"
          >
            مشاهده ویدیوهای بیشتر →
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
