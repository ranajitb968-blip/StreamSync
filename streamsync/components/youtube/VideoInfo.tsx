

"use client";

import { formatDistanceToNow } from "date-fns";
import React, { useEffect, useState } from "react";
import { Avatar, AvatarFallback } from "../ui/avatar";
import { Button } from "../ui/button";
import {
  Download,
  MoreHorizontal,
  Share,
  ThumbsUp,
  ThumbsDown,
} from "lucide-react";

const VideoInfo = ({ video }: any) => {
  const [likes, setLikes] = useState(video.Like || 0);
  const [dislikes, setDislikes] = useState(video.dislike || 0);
  const [isLiked, setIsLiked] = useState(false);
  const [isDisliked, setIsDisliked] = useState(false);
  const [showFullDescription, setShowFullDescription] = useState(false);

  const user: any = {
    id: "1",
    name: "John Doe",
  };

  useEffect(() => {
    setLikes(video.Like || 0);
    setDislikes(video.dislike || 0);
    setIsLiked(false);
    setIsDisliked(false);
  }, [video]);

  const handleLike = () => {
    if (!user) return;

    if (isLiked) {
      setLikes((prev: number) => prev - 1);
      setIsLiked(false);
    } else {
      setLikes((prev: number) => prev + 1);
      setIsLiked(true);

      if (isDisliked) {
        setDislikes((prev: number) => prev - 1);
        setIsDisliked(false);
      }
    }
  };

  const handleDislike = () => {
    if (!user) return;

    if (isDisliked) {
      setDislikes((prev: number) => prev - 1);
      setIsDisliked(false);
    } else {
      setDislikes((prev: number) => prev + 1);
      setIsDisliked(true);

      if (isLiked) {
        setLikes((prev: number) => prev - 1);
        setIsLiked(false);
      }
    }
  };

  return (
    <div className="mt-4">

      {/* Video Title */}
      <h1 className="text-2xl font-semibold mb-3">{video.videotitle}</h1>

      {/* Channel + Buttons */}
      <div className="flex items-center justify-between flex-wrap gap-4">
      
        {/* Channel Section */}
        <div className="flex items-center gap-4">
          <Avatar className="w-10 h-10">
            <AvatarFallback>
              {video?.channelname?.charAt(0) || "U"}
            </AvatarFallback>
          </Avatar>

          <div>
            <h3 className="font-medium">{video.channelname}</h3>
            <p className="text-sm text-gray-600">1.2M subscribers</p>
          </div>

          <Button className="ml-2">Subscribe</Button>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-2">

          <Button onClick={handleLike} variant="secondary" className="rounded-full">
            <ThumbsUp className="w-4 h-4 mr-2" />
            {likes.toLocaleString()}
          </Button>

          <Button onClick={handleDislike} variant="secondary" className="rounded-full">
            <ThumbsDown className="w-4 h-4 mr-2" />
            {dislikes.toLocaleString()}
          </Button>

          <Button variant="secondary" className="rounded-full">
            <Share className="w-4 h-4 mr-2" />
            Share
          </Button>

          <Button variant="secondary" className="rounded-full">
            <Download className="w-4 h-4 mr-2" />
            Download
          </Button>

          <Button
            variant="ghost"
            size="icon"
            className="bg-gray-100 rounded-full"
          >
            <MoreHorizontal className="w-5 h-5" />
          </Button>

        </div> 
      </div>

      
      {/* Description Box */}
      <div className="bg-gray-100 rounded-lg p-4 mt-4">

        <div className="flex gap-4 text-sm font-medium mb-2">
          <span>{video.views?.toLocaleString()} views</span>
          <span>
            {formatDistanceToNow(new Date(video.createAt))} ago
          </span>
        </div>

        <div
          className={`text-sm ${
            showFullDescription ? "" : "line-clamp-3"
          }`}
        >
          <p>
            Sample video description. This would contain the actual video
            description from the database. It can be quite long, so we show
            only a part of it by default. Users can click "Show More" to read
            the full description.
          </p>
        </div>

        <Button
          variant="ghost"
          size="sm"
          className="mt-2 p-0 h-auto font-medium"
          onClick={() => setShowFullDescription(!showFullDescription)}
        >
          {showFullDescription ? "Show Less" : "Show More"}
        </Button>

      </div>
    </div>
  );
};

export default VideoInfo;

