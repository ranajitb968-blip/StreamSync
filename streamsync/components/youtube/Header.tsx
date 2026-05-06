

// "use client";

// import {Bell, Menu, Mic, Search, User, VideoIcon} from "lucide-react";
// import React, {useState} from "react";

// import Image from "next/image";
// import  Link from "next/link";
// import { Button } from "../ui/button";
// import { Input } from "../ui/input";
// import { Avatar, } from "../ui/avatar";
// import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from "../ui/dropdown-menu";
// import {  AvatarImage } from "../ui/avatar";
// import { AvatarFallback } from "../ui/avatar";

// // const Header = () => {
// const Header = ({ toggleSidebar }: any) => {


//      const user =
//      {
//         id: "1",
//         name: "John Doe",
//         email: "john.doe@example.com",
//         image: "https://i.pravatar.cc/150?img=1",
//     };
//     const [searchQuery, setSearchQuery] = useState("");
//     return (
//         <header className="flex items-center justify-between px-4 py-2 bg-white border-b">
//             <div className="flex items-center gap-4">
//                 <Button variant="ghost" size="icon" onClick={toggleSidebar}>
//                  <Menu className="w-6 h-6" />
//                     </Button>
//                     <Link href="/" className="flex items-center gap-1">
//                     <div className="  p-1 rounded">
//                         {/* <svg width="24" height="24" viewBox="0 0 24 24" fill="white">
//                             <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136c19.505 3.545 12 3.545s-7.505 0-9 0c-19.505 0-12 0-12 0s7.505 0 9 0"></path>
//                             <path d="M19.615 3.184C21.403 3.659 22.5 5.293 22.5 7.11v9.78c0 1.817-1.097 3.451-2.885 3.926C17.64 21.5 12 21.5 12 21.5s-5.64 0-7.615-.684C2.597 20.341 1.5 18.707 1.5 16.89V7.11c0-1.817 1.097-3.451 2.885-3.926C6.36 2.5 12 2.5 12 2.5s5.64 0 7.615.684zM10 15.5l5-3.5-5-3.5v7z"/>
//                             </svg> */}


//                             <Image
//                            src="/assets/youtube.svg"
//                            alt="YouTube"
//                            width={30}
//                           height={30}
//                            />
//                     </div>
//                     <span className="text-xl font-medium">YouTube</span>
//                     <span className="text-xs text-gray-400 ml-1">IN</span>
//                     </Link>
//             </div>
//             <form className="flex items-center gap-2 flex-1 max-w-2xl mx-4">
//                 <div className="flex flex-1">
//                     <Input 
//                     placeholder="Search"
//                     value={searchQuery}
//                     onChange={(e) => setSearchQuery(e.target.value)}
//                     className="rounded-l-full border-r-0 focus-visible::ring-0"
//                     />
//                     <Button
//                     type="submit"
//                     className="rounded-r-full px-6 bg-gray-50 hover:bg-gray-100 text-gray-600 border border-l-0"
//                    >
//                   <Search className="w-5 h-5" />
//                     </Button>
//                 </div>
//                 <Button variant="ghost" size="icon" className="rounded-full">
//                 <Mic className="w-5 h-5" />
//                 </Button>
//             </form>
//             <div className="flex items-center gap-2">
//                 {user ? (
//                     <>
//             <Button variant="ghost" size="icon">
//             <VideoIcon className="w-6 h-6"/>
//             </Button> <Button variant="ghost" size="icon">
//                 <Bell className="w-6 h-6"/>
//             </Button>
//             <DropdownMenu>
//                 <DropdownMenuTrigger asChild>
//                     <Button
//                     variant="ghost"
//                     className="relative h-8 w-8 rounded-full">
//                         <Avatar className="h-8 w-8">
//                             <AvatarImage src={user.image ||  ""} alt={user.name || ""}  />
//                             <AvatarFallback>{user.name?.[0] || "U"}</AvatarFallback>
//                         </Avatar>
//                     </Button>
//                 </DropdownMenuTrigger>
//                 <DropdownMenuContent className="w-56" align="end" forceMount>
//                     <DropdownMenuItem asChild>
//                         <Link href={`/channel/${user.id}`}> your channel</Link>
//                     </DropdownMenuItem>
//                    <DropdownMenuItem asChild>
//                         <Link href={"/history"}> History</Link>
//                     </DropdownMenuItem>
//                     <DropdownMenuItem asChild>
//                         <Link href={"/liked"}> Liked videos</Link>
//                     </DropdownMenuItem>
//                     <DropdownMenuItem asChild>
//                         <Link href={"/watch Later"}> Watch Later</Link>
//                     </DropdownMenuItem>
//                     <DropdownMenuItem asChild>
//                         <Link href={"/Downloads"}> Downloads</Link>
//                     </DropdownMenuItem>
//                     <DropdownMenuSeparator />
//                     <DropdownMenuItem>
//                         Sign out
//                     </DropdownMenuItem>
//                 </DropdownMenuContent>
//             </DropdownMenu>
//                     </>
//                 ) : (
//                     <>
//                     <Button className="flex items-center gap-2">
//                         <User className="w-4 h-4" />
//                         Sign in
//                     </Button>
//                     </>
//                 )} {" "}
//             </div>
//         </header>

//     );
// };


// export default Header;





"use client";

import { Bell, Menu, Mic, Search, User, VideoIcon } from "lucide-react";
import React, { useState } from "react";
import { Button } from "../ui/button";
import Link from "next/link";
import Image from "next/image";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "../ui/dropdown-menu";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import Channeldialogue from "./channeldialogue";
// import { useRouter } from "next/dist/client/components/navigation";
import { useRouter } from "next/navigation";
import { useUser } from "@/lib/AuthContext";


// const Header =() => {
 const Header = ({ toggleSidebar }: any) => {
  //  const user:any =null; // That is use for no user sign in .  Replace with actual user data fetching logic 

// this is just a placeholder user object. In a real application, you would fetch this data from your authentication provider or user management system.
    const {user, logout, handlegooglesignin} = useUser();

// const user: any = {
    //    id: "1",
    //     name: "John Doe",
    //     avatar: "https://i.pravatar.cc/150?img=3",
    //     email: "john.doe@example.com",
    //     image: "https://i.pravatar.cc/150?img=3",
    // };

   
    const [searchQuery, setSearchQuery] = useState("");
    const[isdialogeopen,setisdialogeopen]=useState(false);
    const router = useRouter();
    const handleSearch=(e: React.FormEvent) => {
        e.preventDefault();
        if(searchQuery.trim()){
            router.push(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
        }
    };

    const handlekeypress=(e: React.KeyboardEvent) => {
        if(e.key === "Enter"){
            handleSearch(e as any);
        }
      };
    
    return (
    <header className="flex items-center justify-between px-4 py-2 bg-white border-b">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" onClick={toggleSidebar}>
          <Menu className="w-6 h-6" />
        </Button>

        <Link href="/" className="flex items-center gap-2">
          <Image
            src="/assets/youtube.svg"
            alt="YouTube Logo"
            width={30}
            height={30}
          />
          <span className="text-xl font-medium">YouTube</span>
          <span className="text-sm text-gray-500">IN</span>
        </Link>
      </div>
       <form onSubmit={handleSearch} className="flex items-center flex-1 max-w-2xl mx-6">

  <div className="flex flex-1">

    {/* Input */}
    <input
      type="text"
      placeholder="Search"
      value={searchQuery}
      onChange={(e) => setSearchQuery(e.target.value)}
      onKeyPress={handlekeypress}
      className="
        flex-1
        h-10
        px-4
        border
        border-gray-300
        rounded-l-full
        focus:outline-none
      "
    />

    {/* Search Button */}
    <button
      type="submit"
      className="
        h-10
        px-6
        border
        border-gray-300
        border-l-0
        bg-gray-100
        rounded-r-full
        hover:bg-gray-200
        flex
        items-center
        justify-center
      "
    >
      <Search className="w-5 h-5 text-gray-600" />
    </button>

  </div>

  {/* Mic */}
  <button
    type="button"
    className="ml-4 h-10 w-10 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center"
  >
    <Mic className="w-5 h-5" />
  </button>

   </form>
   { user ? (
    <>
          <div className="flex items-center gap-1">
           <Button variant="ghost" size="icon">
    <VideoIcon className="w-5 h-5" />
  </Button>

  <Button variant="ghost" size="icon">
    <Bell className="w-5 h-5" />
  </Button>

  <DropdownMenu>
    <DropdownMenuTrigger asChild>
      <Button variant="ghost" className="p-0 rounded-full">
        <Avatar>
          <AvatarImage src={user.avatar} alt={user.name} />
          <AvatarFallback>
            {user.name.charAt(0).toUpperCase()}
          </AvatarFallback>
        </Avatar>
      </Button>
    </DropdownMenuTrigger>
         <DropdownMenuContent
         
  align="end"
  className="w-56"
  forceMount
>
  {user?.channelname ? (
  <DropdownMenuItem asChild>
    <Link href="/channel/my-channel">
      Your channel
    </Link>
  </DropdownMenuItem>

  
  ):(
    <div className="px-2 py-1.5">
      <Button 
      variant="secondary"
      size="sm"
      className="w-full"
      onClick={() => setisdialogeopen(true)}
      >
        Create Channel
      </Button>
    </div>
  )}


  <DropdownMenuItem asChild>
    <Link href="/history">
      History
    </Link>
  </DropdownMenuItem>

  <DropdownMenuItem asChild>
    <Link href="/liked">
      Liked videos
    </Link>
  </DropdownMenuItem>

  <DropdownMenuItem asChild>
    <Link href="/watch-later">
      Watch later
    </Link>
  </DropdownMenuItem>

  <div className="border-t my-1" />

  <DropdownMenuItem
    // onClick={() => console.log("Sign out")}
    className="text-red-500"
    onClick={logout}
  >
    Sign out
  </DropdownMenuItem>
</DropdownMenuContent>
        </DropdownMenu>
      </div>
      </>
      ) : (
      <>
      <Button onClick={handlegooglesignin}>
        <User/>
        Sign In
      </Button>
      </>
      ) } {" "}
      
     <Channeldialogue
     isopen={isdialogeopen}
      onclose={()=>setisdialogeopen(false)}
      mode="create"
      />

    </header>
  );
};

export default Header;











