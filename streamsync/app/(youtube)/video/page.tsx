// "use client";
// import Videogrid from "@/components/youtube/Videogrid";
// import {Suspense } from "react";


// export default function VideoPage() {
//   return (
//    <main className="flex-1 p-4">
//     <Suspense fallback={<div>Loading video...</div>}>
//     </Suspense>
//     <Videogrid />
//    </main>
//   );
// }


"use client";

import Videogrid from "@/components/youtube/Videogrid";
import { Suspense } from "react";

export default function VideoPage() {
  return (
    <main className="flex-1 p-4">
      <Suspense fallback={<div>Loading video...</div>}>
        <Videogrid />
      </Suspense>

      {/* Comment Section */}
      <div className="mt-10">

      </div>
    </main>
  );
}