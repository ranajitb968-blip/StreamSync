
"use client";

import LikedContent from "@/components/youtube/LikedContent";


import React, {Suspense, useEffect} from "react";


const    liked= () => {
    
   

    return (
        <div>
            <div>
                {/* <h1>Watch History</h1> */}
                <Suspense fallback={<div>Loading...</div>}>
                <LikedContent/>
                </Suspense>
            </div>
        </div>
    );
}
export default    liked;