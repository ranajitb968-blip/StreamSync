"use client";
import HistoryContent from "@/components/youtube/HistoryContent";

import React, {Suspense, useEffect} from "react";


const history = () => {
    
   

    return (
        <div>
            <div>
                {/* <h1>Watch History</h1> */}
                <Suspense fallback={<div>Loading...</div>}>
                <HistoryContent/>
                </Suspense>
            </div>
        </div>
    );
}
export default history;