"use client";

import React from "react";

interface VideoCardProps {
  image: string;
  poster: string;
}

const VideoBox: React.FC<VideoCardProps> = ({ image, poster }) => {
  return (
    <video
      controls
      preload="metadata"
      poster={poster}
      className="w-full h-full object-cover"
      itemProp="contentUrl"
    >
      <source src={image} type="video/mp4" />
      <track
        kind="captions"
        srcLang="ar"
        label="العربية"
        src="/subtitles/about-video-ar.vtt"
      />
      متصفحك لا يدعم تشغيل الفيديو.
    </video>
  );
};

export default VideoBox;
