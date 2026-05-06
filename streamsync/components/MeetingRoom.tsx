
'use client'

import { useUser } from "@clerk/nextjs";
import { CallControls, CallingState, CallParticipantsList, CallStatsButton, PaginatedGridLayout, SpeakerLayout, useCallStateHooks } from "@stream-io/video-react-sdk";
import { useState } from "react";
import Loading from "./Loading";
import { usePathname, useRouter } from "next/navigation";
import { Button } from "./ui/button";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from "./ui/dropdown-menu";
import { LayoutList, Users } from "lucide-react";
import EndCallButton from "./EndCallButton";




type CallLayoutType = 'grid' | 'speaker-left' | 'speaker-right';

const MeetingRoom = () => {
    const [layout, setLayout] = useState<CallLayoutType>('speaker-left');
    const [showParticipants, setShowParticipants] = useState(false);
    const router = useRouter();
    const pathname = usePathname()  
    const { user } = useUser();
    if(!user) return
    const { useCallCallingState } = useCallStateHooks()
    const callingState = useCallCallingState()
    if (callingState !== CallingState.JOINED) return <Loading />;

    const CallLayout = () => {
        switch (layout) {
          case 'grid':
            return <PaginatedGridLayout />;
          case 'speaker-right':
            return <SpeakerLayout participantsBarPosition="left" />;
          default:
            return <SpeakerLayout participantsBarPosition="right" />;
        }
      };

      return (
       
        <section className="relative h-screen w-full overflow-hidden pt-4 text-white">

            <Button className='ml-5  font-semibold bg-gray-900 hover:scale-110 rounded-3xl'
                onClick={() => {
                    const meetingLink = `${process.env.NEXT_PUBLIC_BASE_URL}${pathname}`
                    navigator.clipboard.writeText(meetingLink);
                    toast('Meeting Link Copied',{ 
                    duration: 3000,
                    className: '!bg-gray-300 !rounded-3xl !py-8 !px-5 !justify-center',
                });
                }}
                >
                    Invite People
            </Button>


            <div className="relative flex size-full items-center justify-center">
                <div className=" flex size-full max-w-[1000px] items-center animate-fade-in">
                <CallLayout/>
                </div>
                <div
                className={cn('h-[calc(100vh-86px)] hidden ml-2', {
                    'show-block': showParticipants,
                })}
                >
                <CallParticipantsList onClose={() => setShowParticipants(false)} />
                </div>
            </div>

            {/* call controls */}
            
            <div className="fixed bottom-0 flex w-full items-center justify-center gap-5">
                <CallControls onLeave={() => router.push(`/`)} />

                <DropdownMenu>
                <div className="flex items-center">
                    <DropdownMenuTrigger className="cursor-pointer rounded-2xl bg-[#19232d] px-4 py-2 hover:bg-[#4c535b]  ">
                    <LayoutList size={20} className="text-white" />
                    </DropdownMenuTrigger>
                </div>
                <DropdownMenuContent className="border-black bg-black text-white">
                    {['Grid', 'Speaker-Left', 'Speaker-Right'].map((item, index) => (
                    <div key={index}>
                        <DropdownMenuItem
                        onClick={() =>
                            setLayout(item.toLowerCase() as CallLayoutType)
                        }
                        >
                        {item}
                        </DropdownMenuItem>
                        <DropdownMenuSeparator className="border-black" />
                    </div>
                    ))}
                </DropdownMenuContent>
                </DropdownMenu>
                <CallStatsButton />
                <button onClick={() => setShowParticipants((prev) => !prev)}>
                <div className=" cursor-pointer rounded-2xl bg-[#19232d] px-4 py-2 hover:bg-[#4c535b]  ">
                    <Users size={20} className="text-white" />
                </div>
                </button>
                <EndCallButton />
            </div>
         </section>
      
      )


}

export default MeetingRoom;







//ata  use korla double audio and video ascha . 



/*

'use client'

import {
  CallControls,
  CallingState,
  CallParticipantsList,
  CallStatsButton,
  PaginatedGridLayout,
  SpeakerLayout,
  ScreenShareButton,
  ToggleAudioPublishingButton,
  ToggleVideoPublishingButton,
  useCallStateHooks,
} from "@stream-io/video-react-sdk";

import { useState } from "react";
import { useUser } from "@clerk/nextjs";
import { useRouter, usePathname } from "next/navigation";
import { Button } from "./ui/button";
import { LayoutList, Users } from "lucide-react";
import Loading from "./Loading";
import EndCallButton from "./EndCallButton";

type CallLayoutType = "grid" | "speaker-left" | "speaker-right";

const MeetingRoom = () => {
  const { user } = useUser();
  const router = useRouter();
  const pathname = usePathname();

  const [layout, setLayout] = useState<CallLayoutType>("speaker-left");
  const [showParticipants, setShowParticipants] = useState(false);

  const { useCallCallingState } = useCallStateHooks();
  const callingState = useCallCallingState();

  if (!user) return null;
  if (callingState !== CallingState.JOINED) return <Loading />;

  const CallLayout = () => {
    switch (layout) {
      case "grid":
        return <PaginatedGridLayout />;
      case "speaker-right":
        return <SpeakerLayout participantsBarPosition="left" />;
      default:
        return <SpeakerLayout participantsBarPosition="right" />;
    }
  };

  return (
    <section className="relative h-screen w-full bg-black text-white">

      {/* Invite Button */  /*
      <Button
        className="absolute top-5 left-5 z-50"
        onClick={() => {
          const link = `${process.env.NEXT_PUBLIC_BASE_URL}${pathname}`;
          navigator.clipboard.writeText(link);
          alert("Meeting link copied!");
        }}
      >
        Invite People
      </Button>

      {/* Layout */  /*
      <div className="flex h-full items-center justify-center">
        <CallLayout />

        {showParticipants && (
          <div className="absolute right-0 top-0 h-full w-[300px] bg-gray-900">
            <CallParticipantsList onClose={() => setShowParticipants(false)} />
          </div>
        )}
      </div>

      {/* Controls */ /*
      <div className="fixed bottom-5 flex w-full justify-center gap-4">

        {/* Mic */  /*
        <ToggleAudioPublishingButton />

        {/* Camera */  /*
        <ToggleVideoPublishingButton />

        {/* Screen Share */  /*
        <ScreenShareButton />

        {/* Default Controls */   /*
        <CallControls onLeave={() => router.push("/")} />

        {/* Stats */  /*
        <CallStatsButton />

        {/* Participants */    /*
        <button
          onClick={() => setShowParticipants((prev) => !prev)}
          className="bg-gray-700 p-3 rounded-full"
        >
          <Users />
        </button>

        {/* Layout Change */    /*
        <button
          onClick={() =>
            setLayout(layout === "grid" ? "speaker-left" : "grid")
          }
          className="bg-gray-700 p-3 rounded-full"
        >
          <LayoutList />
        </button>

        {/* End Call */  /*
        <EndCallButton />

      </div>
    </section>
  );
};

// export default MeetingRoom
// */
