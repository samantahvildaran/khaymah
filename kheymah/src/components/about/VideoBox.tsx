"use client"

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
        srcLang="fa"
        label="فارسی"
        src="/subtitles/about-video-fa.vtt"
      />
      مرورگر شما از پخش ویدیو پشتیبانی نمی‌کند.
    </video>
  );
};

export default VideoBox;
