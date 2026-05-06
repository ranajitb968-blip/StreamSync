"use client";

import Link from "next/link";
import React, { useEffect, useState } from "react";

const SearchResult = ({ query }: any) => {

  const [videos, setVideos] = useState<any[]>([]);

  useEffect(() => {

    const allvideos = [
      {
        _id: "1",
        videotitle: "Amazing Nature Documentary",
        channelname: "Nature Channel",
        views: "45,000 views",
        timestamp: "less than a minute ago",
        description:
          "Sample video description that would show search-relevant content and help users understand what the video is about before clicking.",
        filepath: "/videos/drama.mp4",
      },
      {
        _id: "2",
        videotitle: "Top 10 Tech Innovations of 2024",
        channelname: "Tech World",
        views: "800K views",
        timestamp: "1 week ago",
        description:
          "Explore the latest technology innovations of 2024 including AI, robotics, and futuristic devices.",
        filepath: "/videos/drama1.mp4",
      },
      {
        _id: "3",
        videotitle: "Epic Gaming Highlights",
        channelname: "Gamer's Paradise",
        views: "500K views",
        timestamp: "3 days ago",
        description:
          "Watch the most epic gaming highlights from competitive esports and casual gaming moments.",
        filepath: "/videos/sintel.mp4",
      },
    ];

    const results = allvideos.filter((video) =>
      video.videotitle.toLowerCase().includes(query.toLowerCase()) ||
      video.channelname.toLowerCase().includes(query.toLowerCase())
    );

    setVideos(results);

  }, [query]);

  if (!query.trim()) {
    return (
      <div className="text-center py-12">
        Enter a search term to find videos
      </div>
    );
  }

  if (videos.length === 0) {
    return (
      <div className="text-center py-12">
        <h2 className="text-xl font-semibold mb-2">No results found</h2>
      </div>
    );
  }

  return (
    <div className="space-y-8">

      {videos.map((video) => (

        <div key={video._id} className="flex gap-4">

          {/* Thumbnail */}
          <Link href={`/watch/${video._id}`}>
            <div className="w-[360px] h-[200px] bg-gray-200 rounded-lg overflow-hidden">
              <video
                src={video.filepath}
                className="w-full h-full object-cover"
              />
            </div>
          </Link>

          {/* Info */}
          <div className="flex flex-col">

            <h2 className="text-lg font-semibold">
              {video.videotitle}
            </h2>

            <p className="text-sm text-gray-600">
              {video.views} • {video.timestamp}
            </p>

            <p className="text-sm text-gray-500 mt-1">
              {video.channelname}
            </p>

            <p className="text-sm text-gray-600 mt-2 max-w-2xl">
              {video.description}
            </p>

          </div>

        </div>

      ))}

    </div>
  );
};

export default SearchResult;