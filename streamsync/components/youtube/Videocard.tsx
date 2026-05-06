
"use client";
import Link from "next/link";
import { formatDistanceToNow } from "date-fns";
import {Avatar, AvatarFallback, AvatarImage} from "@/components/ui/avatar"; 

const videos ="/videos/drama.mp4";

export default function Videocard({ video }: any ) {

    return (
     <Link href={`/watch/${video._id}`} className="group">
        <div className="space-y-3">
          <div className="relative aspect-video rounded-lg overflow-hidden bg-gray-100">
            {/* <video
            src={videos}
            className="object-cover group-hover:scale-105 transition-transform duration-200">
              </video> */}
             
              <video
              src={video.filepath}
              className="w-full h-full object-cover"
              muted
              loop
              playsInline
              onMouseEnter={(e) => e.currentTarget.play()}
              onMouseLeave={(e) => {e.currentTarget.pause();e.currentTarget.currentTime = 0;
              }}
              />

              <div className="absolute bottom-2 right-2 bg-black/80 text-white text-xs px-1 rounded">
                {video.timestamp}
                10.42
              </div>
          </div>
          <div className="flex gap-3">
            <Avatar className="w-9 h-9 flex-shrink-0">
               <AvatarImage src={video.avatar} alt="Avatar" />
              {/* <AvatarImage src="/assets/avatar-1.svg" alt="Avatar" /> */}
              <AvatarFallback>{video.channelname?.charAt(0).toUpperCase()}</AvatarFallback>
              </Avatar>
              <div className="flex-1 min-w-0">
                <h3 className="font-medium text-sm line-clamp-2 group-hover:text-blue-600">
                  {video.videotitle}
                </h3>
                <p className="text-sm text-gray-600 mt-1">{video.channelname}</p>
                <p className="text-sm text-gray-600">
                  {video.views.toLocaleString()} • {" "}
                  {formatDistanceToNow(new Date(video.createAt),)} ago 
                </p>
              </div>
          </div>
        </div>
        </Link>
    );
};