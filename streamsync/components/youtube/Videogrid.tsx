
"use client";

import { Video } from "lucide-react";
import React from "react";
import Videocard from "./Videocard";


const Videogrid = () => {
    const videos = [
        {
            _id: "1",
            videotitle: "Amazing Nature Documentary",
            channelname: "Nature Channel",
            views: "1.2M views",
            timestamp: "2 days ago",
            filename:"drama.mp4",
            filetype:"video/mp4",
            thumbnail:"/thumbnails/nature.jpg",
            avatar:"/assets/avatar-1.svg",
            filepath:"/videos/drama.mp4",
            Like: "4.5M",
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
            thumbnail:"/thumbnails/nature.jpg",
            Like: "2.3M",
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
            thumbnail:"/thumbnails/nature.jpg",
            Like: "1.8M",
            uploader:"ProGamer",
            createAt: new Date(Date.now() - 86400000).toISOString(),
        },
    ];
return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {videos.map((videos) => (
            <Videocard key={videos._id} video={videos} />
        ))}
    </div>
)
}


export default Videogrid;
