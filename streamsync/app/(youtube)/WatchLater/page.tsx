
"use client";

import WatchLaterContent from "@/components/youtube/WatchLaterContent";


import React, {Suspense, useEffect} from "react";


const    WatchLater= () => {
    
   

    return (
        <div>
            <div>
                {/* <h1>Watch History</h1> */}
                <Suspense fallback={<div>Loading...</div>}>
                <WatchLaterContent/>
                </Suspense>
            </div>
        </div>
    );
}
export default WatchLater;