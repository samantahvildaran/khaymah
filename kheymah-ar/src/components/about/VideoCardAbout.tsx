import React from "react";
import VideoBox from "./VideoBox";

interface VideoCardProps {
  image: string;
  poster: string;
}

const VideoCardAbout: React.FC<VideoCardProps> = ({ image, poster }) => {
  const data = {
    textSection: {
      title: "فيديو التعريف بخيمة سراي مريم‌آبادي",
      subtitle: "خياطة الخيمة",
      description: `وُلد الحاج أسد الله عام 1317 هـ ش في أسرة متدينة ومؤمنة، وهو من أهالي حي خلف باغ بمدينة يزد المعروفين بطيبة أخلاقهم. ومنذ صغره أبدى اهتمامًا كبيرًا بالخياطة، فبدأ هذا العمل بالتتلمذ على أيدي أساتذة مهرة في خياطة البدلات الرجالية. وبسبب شغفه ومهارته وذكائه في هذا المجال، تولّى لعدة سنوات رئاسة نقابة الخياطين في يزد. وقد بدأ الحاج أسد الله مريم‌آبادي خدمته الحسينية منذ عام 1340 هـ ش، عندما قام بخياطة أول غطاء لفاطمية يزد. كما أن مهارته في رسم التصاميم، والتخطيط، والزخرفة، وخياطة الأغطية والخيام الخاصة بالمجالس، جعلته من أبرز الأسماء في خدمة وإقامة مجالس عزاء سيد الشهداء. ومن بين أبرز إنجازاته خياطة خيمة حسينية الإمامزاده جعفر في يزد، وكذلك حسينية شاهزاده فاضل في يزد.`,
    },
  };

  return (
    <section
      className="bg-white bg-opacity-90 p-2 md:p-4"
      aria-labelledby="video-section-title"
      itemScope
      itemType="https://schema.org/VideoObject"
      dir="rtl"
    >
      <div
        className="flex flex-col md:flex-row gap-6 md:gap-8 p-6 md:p-8 rounded-3xl"
        style={{
          background:
            "linear-gradient(285deg, rgba(238,255,246,0.92) 67%, #FFFFFF 100%)",
        }}
      >
        <div className="w-full md:w-5/12 space-y-4 text-right">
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
