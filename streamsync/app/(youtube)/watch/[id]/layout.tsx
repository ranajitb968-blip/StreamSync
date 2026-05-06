"use client";



export default function WatchLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-white">

     

      <div className="flex">


        {/* Page Content */}
        <main className="flex-1 p-4">
          {children}
        </main>

      </div>
    </div>
  );
}