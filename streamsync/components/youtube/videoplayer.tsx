


"use client";
import { useRef } from "react";


const Videoplayer = ({ video }: any) => {
    const videos ="/videos/drama.mp4";
    const videoRef = useRef<HTMLVideoElement>(null);

    return <div className="aspect-video bg-black rounded-lg overflow-hidden">
        <video
        ref={videoRef} className="w-full h-full" controls>
            {/* <source src={video} type="video/mp4" /> */}
              <source src={video.filepath} type="video/mp4" />
            your browser does not support the video tag.
        </video>
    </div>
};

export default Videoplayer;  