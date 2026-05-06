
"use client";

import { useState } from "react";

const tabs = [
  { id: "home", label: "Home" },
  { id: "videos", label: "Videos" },
  { id: "shorts", label: "Shorts" },
  { id: "playlists", label: "Playlists" },
  { id: "community", label: "Community" },
  { id: "channels", label: "Channels" },
  { id: "about", label: "About" },
];

const ChannelTabs = () => {
  const [activeTab, setActiveTab] = useState("videos");

  return (
    <div className="border-b border-gray-300 mt-4">
      <div className="flex gap-8 px-6">

        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`relative py-3 text-sm font-medium transition-colors
              
              ${activeTab === tab.id
                ? "text-black"
                : "text-gray-500 hover:text-black"}
              
            `}
          >
            {tab.label}

            {/* active underline */}
            {activeTab === tab.id && (
              <span className="absolute left-0 bottom-0 w-full h-[2px] bg-black"></span>
            )}
          </button>
        ))}

      </div>
    </div>
  );
};

export default ChannelTabs;