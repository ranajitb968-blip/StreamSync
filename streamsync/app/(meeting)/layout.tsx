import StreamProvider from "@/providers/StreamProvider";

export default function MeetingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <StreamProvider>
      {/* <main className="min-h-screen bg-black text-white"> */}
      <main className="min-h-screen bg-black text-white flex flex-col">
        {children}
      </main>
    </StreamProvider>
  );
}