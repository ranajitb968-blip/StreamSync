"use client";

import Comments from "@/components/youtube/Comments";
import CurrentCity from "@/components/youtube/CurrentCity";
import RelatedVideos from "@/components/youtube/RelatedVideos";
import VideoInfo from "@/components/youtube/VideoInfo";
import Videoplayer from "@/components/youtube/videoplayer";
import { notFound } from "next/navigation";
// import { useRouter } from "next/router";
import { useParams } from "next/navigation";
import { useMemo } from "react";

export default function WatchPage(){
    const { id } = useParams();
   

    const relatedVideos = 
     [
        {
            _id: "1",
            videotitle: "Amazing Nature Documentary",
            channelname: "Nature Channel",
            views: "1.2M views",
            timestamp: "2 days ago",
            filename:"drama.mp4",
            filetype:"video/mp4",
            avatar:"/assets/avatar-1.svg",
            filepath:"/videos/drama.mp4",
            Like: 4500000,
            dislike: 50,
            uploader:"Nature_lover",
           createAt: "2024-03-01",
        },
        {
            _id: "2",
            videotitle: "Top 10 Tech Innovations of 2024",
            channelname: "Tech World",
            views: "800K views",
            timestamp: "1 week ago",
            filename:"drama1.mp4",
            filetype:"video/mp4",
            avatar:"/assets/avatar-boy1.svg",
            filepath:"/videos/drama1.mp4",
            Like: 2300000,
               dislike: 10,
            uploader:"TechGuru",
           createAt: new Date(Date.now() - 172800000).toISOString(),
        },
        {
            _id: "3",
            videotitle: "Epic Gaming Highlights",
            channelname: "Gamer's Paradise",
            views: "500K views",
            timestamp: "3 days ago",
            filename:"sintel.mp4",
            filetype:"video/mp4",
            avatar:"/assets/avatar-girl.svg",
            filepath:"/videos/sintel.mp4",
            Like: 1800000,
            dislike: 100,
            uploader:"ProGamer",
            createAt: new Date(Date.now() - 86400000).toISOString(),
        },
    ];
    const video = useMemo(() => {
        const stringid = Array.isArray(id) ? id[0] : id;
        return relatedVideos.find((video) => video._id === stringid);
    }, [id]);
    if(!video){
        return notFound();
    }
   return (
   <div className="min-h-screen bg-white">
    <div className="max-w-7xl mx-auto p-4">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-4">
              <Videoplayer video={video} />
              <VideoInfo video={video} />
                  <CurrentCity />
              <Comments videoId="1" />
          
                {/* <Comments videoId={ id} /> */}
            </div>
            <div className="space-y-4">
                <RelatedVideos videos={relatedVideos} />
            </div>
        </div>
    </div>
   </div>
   );
};

