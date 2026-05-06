"use client";

import Link from "next/link";
import React, { useState } from "react";
import { Clock,  Compass, Home, ThumbsUp , History, User, PlaySquare} from "lucide-react";
import { GraduationCap, ListVideo, Clapperboard , ArrowDownToLine } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useUser } from "@clerk/nextjs";
import Channeldialogue from "@/components/youtube/channeldialogue";

const Sidebar = () => {
 const {user} =useUser();

 const [isdialogeopen,setisdialogeopen] =useState(false);
    return (
       
        <aside  className="w-64 bg-white border-r min-h-screen p-2">
            <nav className="space-y-1">
                <Link href="/video">
                <Button variant="ghost" className="w-full justify-start">
                    <Home className="w-5 h-5 mr-3" />
                    Home
                </Button>
                </Link>
                <Link href="/explore">
                <Button variant="ghost" className="w-full justify-start">
                    <Compass className="w-5 h-5 mr-3" />
                    Explore
                </Button>
                </Link>

                 
                <Link href="/Shorts">
                <Button variant="ghost" className="w-full justify-start">
                    <Clapperboard className="w-5 h-5 mr-3" />
                    Shorts
                </Button>
                </Link>

             
                <Link href="/subscriptions">
                <Button variant="ghost" className="w-full justify-start">
                    <PlaySquare className="w-5 h-5 mr-3" />
                    Subscriptions
                </Button>
                </Link>

                {user &&(
                    <>
                    <div className="border-t pt-2 mt-2">
                <Link href="/history">
                <Button variant="ghost" className="w-full justify-start">
                    <History className="w-5 h-5 mr-3" />
                    History
                </Button>
                </Link>


                    
                <Link href="/Playlists">
                <Button variant="ghost" className="w-full justify-start">
                    <ListVideo className="w-5 h-5 mr-3" />
                    Playlists
                </Button>
                </Link>
                

             
                <Link href="/likedvideo">
                <Button variant="ghost" className="w-full justify-start">
                    <ThumbsUp className="w-5 h-5 mr-3" />
                    Liked-Videos
                </Button>
                </Link>

                
                <Link href="/downloads">
                <Button variant="ghost" className="w-full justify-start">
                    <ArrowDownToLine className="w-5 h-5 mr-3" />
                    Downloads
                </Button>
                </Link>

                
                <Link href="/watch-later">
                <Button variant="ghost" className="w-full justify-start">
                    <Clock className="w-5 h-5 mr-3" />
                    Watch Later
                </Button>
                </Link>

                 
                <Link href="/Courses">
                <Button variant="ghost" className="w-full justify-start">
                    <GraduationCap className="w-5 h-5 mr-3" />
                    Courses
                </Button>
                </Link>
                {/*akhana channelname chilo error chilo bola username dilam ok */ }
              {user?.username? (

                <Link href={`/channel/${user.id}`}>
                <Button variant="ghost" className="w-full justify-start">
                    <User className="w-5 h-5 mr-3" />
                    Your Channel
                </Button>
                </Link>
              ):(
                <div className="px-2 py-1.5">
                <Button 
                variant="secondary"
                    size="sm"
                    className="w-full"
                onClick={() =>setisdialogeopen(true)}
                   >
                     create channel
                     </Button>                
                </div>
              )}
                </div>
                    </>
                )}
            </nav>
              
     <Channeldialogue
     isopen={isdialogeopen}
      onclose={()=>setisdialogeopen(false)}
      mode="create"
      />

        </aside>
    );
    };

    export default Sidebar;