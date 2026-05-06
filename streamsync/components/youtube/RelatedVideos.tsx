


"use client";

import { formatDistanceToNow } from "date-fns";
import Link from "next/link";
import React, { useRef } from "react";

const videorc = "/videos/drama.mp4";

const RelatedVideos = ({ videos }: any) => {
  return (
    <div>

      {videos.map((video: any) => {

        const videoRef = useRef<HTMLVideoElement>(null);

        const handlePlay = () => {
          videoRef.current?.play();
        };

        const handlePause = () => {
          if (videoRef.current) {
            videoRef.current.pause();
            videoRef.current.currentTime = 0;
          }
        };

        return (

          <Link key={video._id} href={`/watch/${video._id}`}>

            <div className="flex gap-3 mb-4">

              <video
                ref={videoRef}
                src={videorc}
                muted
                loop
                poster="/thumbnails/thumb1.jpg"
                className="w-40 h-24 object-cover rounded-lg"
                onMouseEnter={handlePlay}
                onMouseLeave={handlePause}
              />

              <div>
                <h3 className="font-semibold text-sm">
                  {video.videotitle}
                </h3>

                <p className="text-sm text-gray-500">
                  {video.videochannel}
                </p>

                <p className="text-sm text-gray-500">
                  {video.views?.toLocaleString()} views{" "}
                  {video.createdAt
                    ? formatDistanceToNow(new Date(video.createdAt)) + " ago"
                    : "Recently"}
                </p>
              </div>

            </div>

          </Link>

        );
      })}
    </div>
  );
};

export default RelatedVideos;