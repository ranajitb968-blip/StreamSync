"use client";

import React from "react";
import Videocard from "./Videocard";

const ChannelVideos = ({ videos }: any) => {

  if (!videos || videos.length === 0) {
    return (
      <div className="p-6 text-gray-500">
        NO videos uploaded yet
      </div>
    );
  }

  return (
    <div className="p-6">

      <h2 className="text-xl font-semibold mb-4">
        Videos
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">

        {videos.map((video: any) => (
          <Videocard key={video._id} video={video} />
        ))}

      </div>

    </div>
  );
};

export default ChannelVideos;