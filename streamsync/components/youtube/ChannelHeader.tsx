"use client";

import React,{useState} from "react";
import { Avatar, AvatarFallback } from "../ui/avatar";
import { Button } from "../ui/button";

const  ChannelHeader =({channel,user}:any) => {
    const [isSubscribed, setIsSubscribed] = useState(false);
    return(
        <div className="w-full">
            {/* <div className="relative h-32 md:h-48 lg:h-64 bg-gradient-to-r from-blue-400 to-purple-500 overflow-hidden"></div>*/}
              <div className="relative h-48 bg-gradient-to-r from-blue-400 to-purple-500"></div>
      
               
          <div className="flex items-center gap-6 p-6"> 
            
     
     


                <Avatar className="w-20 h-20">
                    <AvatarFallback className="text-black font-bold text-xl">
                        {channel.channelname[0]}
                    </AvatarFallback>
                </Avatar>
                <div>
                    <h1 className="text-xl font-bold">
                        {channel.name}
                    </h1>
                    <div>
                        <span className="text-gray-500">
                            @{channel.name.toLowerCase().replace(/\s+/g, '')}</span>
                    </div>
                    {channel.description && <p className="text-sm text-gray-600 mt-1">
                        {channel.description}</p>}
                </div>
                {user && user.id === channel._id &&(
               <div>
                <Button onClick={() => setIsSubscribed(!isSubscribed)}>
                    {isSubscribed ? 'Unsubscribe' : 'Subscribe'}
                 </Button>
                 </div>
                 
               )}
            </div>
            </div>        
       
    );
};
export default ChannelHeader;