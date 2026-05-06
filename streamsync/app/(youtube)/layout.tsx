
// "use client";

// import CategoryTabs from "@/components/youtube/CategoryTabs";
// import Header from "@/components/youtube/Header";
// import Sidebar from "@/components/youtube/Sidebar";
// // import "@/styles/globals.css";
// import type {AppProps} from "next/app";
// import { useState } from "react";
// // import { UserProvider } from "@/lib/AuthContext";



// export default function YoutubeLayout({

//   children,
// }: {
//   children: React.ReactNode;
// }) {
//   return (
//     // <UserProvider>
      
//       <div className="min-h-screen bg-white text-black">
//         <Header />

//         <div className="flex">
//           <Sidebar />

//           <main className="flex-1 p-4">
//             <CategoryTabs />
//             {children}
//           </main>
//         </div>
//       </div>
//     // </UserProvider>
//   );
// }





"use client";

import { useState } from "react";
import CategoryTabs from "@/components/youtube/category-tabs";
import Header from "@/components/youtube/Header";
import Sidebar from "@/components/youtube/Sidebar";
import { UserProvider } from "@/lib/AuthContext";

export default function YoutubeLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isOpen, setIsOpen] = useState(true); // 🔥 sidebar state

  return (
    <UserProvider>
    <div className="min-h-screen bg-white text-black">
      
      {/* Header */}
      <Header toggleSidebar={() => setIsOpen(!isOpen)} />

      <div className="flex">
        
        {/* Sidebar with animation */}
        <div
          className={`transition-all duration-300 ${
            isOpen ? "w-60" : "w-0 overflow-hidden"
          }`}
        >
          <Sidebar />
        </div>

        {/* Main Content */}
        <main className="flex-1 p-4">
          <CategoryTabs />
          {children}
        </main>

      </div>
    </div>
     </UserProvider>
  );
}