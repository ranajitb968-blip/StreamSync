/*
import Link from "next/link";

export default function VoipDashboard() {
  return (
    <div className="grid grid-cols-2 gap-6 p-10">

      <Link href="/voip/my-room">My Room</Link>
      <Link href="/voip/upcoming">Upcoming</Link>
      <Link href="/voip/previous">Previous</Link>
      <Link href="/voip/recordings">Recordings</Link>

    </div>
  );
}
*/
import MainMenu from "@/components/MainMenu";
import StatusBar from "@/components/StatusBar";

const VoipPage = () => {
  return (
    <div className="flex flex-col gap-32 pt-20 pl-10 items-center max-md:gap-10 md:flex-row animate-fade-in">
    {/* // <div className="min-h-screen flex flex-col items-center justify-center gap-16 pt-28"> */}
      <StatusBar />
      <MainMenu />
     
    </div>
  );
};

export default VoipPage;