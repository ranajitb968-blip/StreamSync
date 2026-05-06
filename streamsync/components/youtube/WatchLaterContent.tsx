



"use client";

import { formatDistanceToNow } from "date-fns";
import Link from "next/link";
import { MoreVertical, Search } from "lucide-react";
import React, { useEffect, useState } from "react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "../ui/dropdown-menu";
import { Button } from "../ui/button";
import WatchLater from "@/app/(youtube)/WatchLater/page";

interface WatchLaterItem {
  _id: string;
  videoid: string;
  viewer: string;
  watchedon: string;
  video: {
    _id: string;
    videotitle: string;
    videochannel: string;
    views: number;
    createdAt: string;
  };
}

export default function WatchLaterContent() {

  const [WatchLater, setWatchLater] = useState<WatchLaterItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadWatchLater();
  }, []);

  const loadWatchLater = async () => {

    const data: WatchLaterItem[] = [
      {
        _id: "h1",
        videoid: "1",
        viewer: "1",
        watchedon: new Date(Date.now() - 3600000).toISOString(),
        video: {
          _id: "1",
          videotitle: "Amazing Nature Documentary",
          videochannel: "Nature Channel",
          views: 45000,
          createdAt: new Date().toISOString(),
        },
      },
      {
        _id: "h2",
        videoid: "2",
        viewer: "1",
        watchedon: new Date(Date.now() - 7200000).toISOString(),
        video: {
          _id: "2",
          videotitle: "Cooking Tutorial: Perfect Pasta",
          videochannel: "Chef's Kitchen",
          views: 23000,
          createdAt: new Date(Date.now() - 86400000).toISOString(),
        },
      },
    ];

    setWatchLater(data);
    setLoading(false);
  };

  const handleRemoveWatchLater = (id: string) => {
    setWatchLater((prev) => prev.filter((item) => item._id !== id));
  };

  if (loading) return <div>Loading...</div>;

  const thumbnail = "/videos/drama.mp4";

  return (
    <div className="flex gap-10">

      {/* LEFT SIDE VIDEOS */}
      <div className="flex-1">

        <h1 className="text-3xl font-bold mb-6">
            Watch Later
        </h1>

        <p className="text-gray-500 mb-8">
          {WatchLater.length} videos
        </p>

        <div className="space-y-8">

          {WatchLater.map((item) => (

            <div
              key={item._id}
              className="flex justify-between items-start"
            >

              <div className="flex gap-4">

                {/* Thumbnail */}
                <Link href={`/watch/${item.videoid}`}>
                  <div className="w-56 h-32 bg-black rounded-lg overflow-hidden">
                    <video
                      src={thumbnail}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </Link>

                {/* Info */}
                <div>

                  <Link href={`/watch/${item.videoid}`}>
                    <h3 className="font-semibold text-lg">
                      {item.video.videotitle}
                    </h3>
                  </Link>

                  <p className="text-sm text-gray-600">
                    {item.video.videochannel}
                  </p>

                  <p className="text-sm text-gray-500">
                    {item.video.views.toLocaleString()} views •{" "}
                    {formatDistanceToNow(new Date(item.video.createdAt))} ago
                  </p>

                  <p className="text-sm text-gray-400 mt-1">
                   Added {formatDistanceToNow(new Date(item.watchedon))} ago
                  </p>

                </div>

              </div>

              {/* 3 DOT MENU */}
              <DropdownMenu>

                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="icon">
                    <MoreVertical />
                  </Button>
                </DropdownMenuTrigger>

                <DropdownMenuContent>

                  <DropdownMenuItem
                    onClick={() => handleRemoveWatchLater(item._id)}
                  >
                    Remove from watch later
                  </DropdownMenuItem>

                </DropdownMenuContent>

              </DropdownMenu>

            </div>

          ))}

        </div>

      </div>

      {/* RIGHT SIDE PANEL */}

      <div className="w-72 space-y-6">

        <div className="flex items-center border rounded-lg px-3 py-2">

          <Search className="w-4 h-4 mr-2" />

          <input
            placeholder="Search watch history"
            className="outline-none w-full text-sm"
          />

        </div>

        <button className="text-sm block">
          Clear all watch later videos
        </button>

        <button className="text-sm block">
          Pause watch later videos
        </button>

        <button className="text-sm block">
          Manage all watch later videos
        </button>

      </div>

    </div>
  );
}
