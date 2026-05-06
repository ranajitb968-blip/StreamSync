
// "use client";

// import ChannelHeader from "@/components/youtube/ChannelHeader";
// import Channeltabs from "@/components/youtube/Channeltabs";
// import ChannelVideos from "@/components/youtube/ChannelVideos";
// import VideoUploader from "@/components/youtube/VideoUploader";
// import { useUser } from "@clerk/nextjs";
// import { Channel } from "diagnostics_channel";
// import error from "next/error";
// // import ChannelHeader from "@/components/youtube/ChannelHeader";

// // import error from "next/error";

// import { notFound, useParams,  } from "next/navigation";
// import { useRouter } from "next/router";
// import { channel } from "process";
// import React from "react";

// const ChannelPage = () => {
//  const router = useRouter();
//   const params = useParams();
//   const { id } = params.id;
//   const {user} = useUser();


// //   const user: any = {
// //      id:"1",
// //             name:"John Doe",
// //             email:"john.doe@example.com",
// //             image:"https://i.pravatar.cc/150?img=3",
// //         };
      

//         try {
//            let channel = user
//            if(!channel){
//             notFound();
//            }
//         //    {
//         //     _id: id,
//         //     name: "Tech channel",
//         //     email: "tech@example.com",
//         //     description: 
//         //     "welcome to our tech channel! we cover the laqtest in technology, reviews, and tutorials.",
//         //     joinedOn: new Date(Date.now()- 365 * 24* 60*60*1000).toISOString(),
//         //    };
//          const videos = [
//         {
//             _id: "1",
//             videotitle: "Amazing Nature Documentary",
//             channelname: "Nature Channel",
//             views: "1.2M views",
//             timestamp: "2 days ago",
//             filename:"drama.mp4",
//             filetype:"video/mp4",
//             thumbnail:"/thumbnails/nature.jpg",
//             avatar:"/assets/avatar-1.svg",
//             filepath:"/videos/drama.mp4",
//             Like: "4.5M",
//             uploader:"Nature_lover",
//            createAt: "2024-03-01",
//         },
//         {
//             _id: "2",
//             videotitle: "Top 10 Tech Innovations of 2024",
//             channelname: "Tech World",
//             views: "800K views",
//             timestamp: "1 week ago",
//             filename:"drama1.mp4",
//             filetype:"video/mp4",
//             avatar:"/assets/avatar-boy1.svg",
//             filepath:"/videos/drama1.mp4",
//             thumbnail:"/thumbnails/nature.jpg",
//             Like: "2.3M",
//             uploader:"TechGuru",
//            createAt: new Date(Date.now() - 172800000).toISOString(),
//         },
        
//     ];     
//     return(
//         <div className="min-h-screen bg-white">
//             <div className="max-w-7xl mx-auto">
//               <ChannelHeader channel={channel} user={user} />
//             <Channeltabs/>
//             <div>
//                 <VideoUploader channelId={id} channelName={channel.channelname} />
//             </div>
//             <div>
//                 <ChannelVideos videos={videos} />
//             </div>
//             </div>
//         </div>
//     )
// }
// catch(error) {}
//   console.error("Error fetching channel data:", error);
//     notFound();
//     };
 
//  export default ChannelPage; 

















"use client";

import ChannelHeader from "@/components/youtube/ChannelHeader";
import Channeltabs from "@/components/youtube/Channeltabs";
import ChannelVideos from "@/components/youtube/ChannelVideos";
import VideoUploader from "@/components/youtube/VideoUploader";
import { useUser } from "@clerk/nextjs";
import { notFound, useParams } from "next/navigation";
import React from "react";

const ChannelPage = () => {
  const params = useParams();
  const id = params.id as string;

  const { user } = useUser();

  try {
    let channel = user;

    if (!channel) {
      notFound();
    }

    const videos = [
      {
        _id: "1",
        videotitle: "Amazing Nature Documentary",
        channelname: "Nature Channel",
        views: "1.2M views",
        timestamp: "2 days ago",
        filename: "drama.mp4",
        filetype: "video/mp4",
        thumbnail: "/thumbnails/nature.jpg",
        avatar: "/assets/avatar-1.svg",
        filepath: "/videos/drama.mp4",
        Like: "4.5M",
        uploader: "Nature_lover",
        createAt: "2024-03-01",
      },
      {
        _id: "2",
        videotitle: "Top 10 Tech Innovations of 2024",
        channelname: "Tech World",
        views: "800K views",
        timestamp: "1 week ago",
        filename: "drama1.mp4",
        filetype: "video/mp4",
        avatar: "/assets/avatar-boy1.svg",
        filepath: "/videos/drama1.mp4",
        thumbnail: "/thumbnails/nature.jpg",
        Like: "2.3M",
        uploader: "TechGuru",
        createAt: new Date(
          Date.now() - 172800000
        ).toISOString(),
      },
    ];

    return (
      <div className="min-h-screen bg-white">
        <div className="max-w-7xl mx-auto">

          <ChannelHeader
            channel={channel}
            user={user}
          />

          <Channeltabs />

          <div>
            <VideoUploader
              channelId={id}
              channelName={user?.username || "My Channel"}
            />
          </div>

          <div>
            <ChannelVideos videos={videos} />
          </div>

        </div>
      </div>
    );
  } catch (error) {
    console.error(
      "Error fetching channel data:",
      error
    );
    notFound();
  }
};

export default ChannelPage;