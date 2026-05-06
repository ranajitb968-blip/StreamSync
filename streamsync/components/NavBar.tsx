
/*
'use client';
import { SignedIn,  UserButton } from '@clerk/nextjs'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation';
import { navLinks } from '@/constants';
import { neobrutalism } from '@clerk/themes'
import { cn } from '@/lib/utils';


const NavBar = () => {
  const pathname = usePathname();

    return (
        <>
          <nav className="flex justify-between items-center fixed z-50 w-full h-28 bg-gray-200 px-10 gap-4 shadow-2xl">
              {/* Logo */ /*
              <Link href="/" className="flex items-center gap-1 hover:scale-150 duration-500 ">
                <Image
                  src="/assets/logo1.png"
                  width={60}
                  height={60}
                  alt="StreamSync Logo"
                />
              </Link>

              {/* Nav Links */ /*
              <section className="sticky top-0 flex justify-between text-black ">
                <div className="flex flex-1 max-sm:gap-0 sm:gap-6">
                  {navLinks.map((item) => {
                    const isActive = pathname === item.route || pathname.startsWith(`${item.route}/`);
                    
                    return (
                      <Link
                        href={item.route}
                        key={item.label}
                        className={
                          cn('flex gap-4 items-center p-4 rounded-lg justify-start hover:scale-150 duration-300 ',
                            isActive && 'bg-blue-100 rounded-3xl'
                          )
                        }
                      >
                        <Image
                          src={item.imgURL}
                          alt={item.label}
                          width={24}
                          height={24}
                        />
                        
                        
                        
                        <p className={cn(
                            "text-lg font-semibold max-lg:hidden",
                          )}>
                          {item.label}
                        </p>
                      </Link>
                    );
                  })}
                </div>
              </section>

              {/* User button */ /*
              <div className='hover:scale-150 duration-500 '>
                <SignedIn>
                    {/* Mount the UserButton component */      /*
                    <UserButton
                      appearance={{
                        baseTheme: neobrutalism,
                      }}
                    />
                </SignedIn>
        
              </div>
          </nav>
        </>
    )
}

export default NavBar;     




/*
const NavBar = () => {
  const pathname = usePathname();

  return (
    <nav className="flex justify-between items-center fixed z-50 w-full h-20 bg-gray-200 px-10 shadow-lg">

      {/* Logo */  /*
      <Link href="/" className="flex items-center gap-1">
        <Image
          src="/assets/logo1.png"
          width={50}
          height={50}
          alt="StreamSync Logo"
        />
      </Link>

      {/* Nav Links */   /*
      <div className="flex gap-6 text-black">
        {navLinks.map((item) => {
          const isActive =
            pathname === item.route ||
            pathname.startsWith(`${item.route}/`);

          return (
            <Link
              href={item.route}
              key={item.label}
              className={cn(
                'flex gap-2 items-center px-6 py-3 rounded-xl transition-all duration-300',
                isActive
                  ? 'bg-blue-500 text-white shadow-lg'
                  : 'hover:bg-blue-100'
              )}
            >
              <Image
                src={item.imgURL}
                alt={item.label}
                width={20}
                height={20}
              />
              <p className="text-md font-semibold max-lg:hidden">
                {item.label}
              </p>
            </Link>
          );
        })}
      </div>

      {/* User */  /*
      <SignedIn>
        <UserButton appearance={{ baseTheme: neobrutalism }} />
      </SignedIn>

    </nav>
  );
};

export default NavBar;        */





'use client';

import { SignedIn, UserButton } from '@clerk/nextjs';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { mainLinks, voipLinks } from '@/constants';
import { neobrutalism } from '@clerk/themes';
import { cn } from '@/lib/utils';
import ThemeToggle from "./ThemeToggle";
const NavBar = () => {
  // const pathname = usePathname();

  // const isVoipPage = pathname.startsWith('/voip');

  // // If inside VoIP → show expanded menu
  // const linksToShow = isVoipPage
  //   ? [
  //       { label: "Home", route: "/", imgURL: "/icons/home.svg" },
  //       ...voipLinks,
  //       { label: "Feedback", route: "/feedback", imgURL: "/icons/feedback.svg" },
  //     ]
  //   : mainLinks;
     const pathname = usePathname();

const isVoipPage =
  pathname === '/voip' ||
  pathname.startsWith('/voip/');

const linksToShow = isVoipPage
  ? [
      mainLinks[0], // Home
      ...voipLinks,
      mainLinks[2], // Feedback
    ]
  : mainLinks;
  return (
   <nav className="flex justify-between items-center fixed z-50 w-full h-15 bg-white dark:bg-black text-black dark:text-white border-b dark:border-gray-800 px-10 shadow-2xl transition-colors duration-300">
      {/* Logo */}
      <Link href="/" className="flex items-center gap-1 scale-110 duration-300">
        <Image
          src="/assets/logo1.png"
          width={30}
          height={30}
          alt="StreamSync Logo"
        />
      </Link>

      {/* Nav Links */}
      <div className="flex gap-6">
        {linksToShow.map((item) => {
          const isActive =
            pathname === item.route ||
            pathname.startsWith(`${item.route}/`);

          return (
            <Link
              key={item.label}
              href={item.route}
              className={cn(
                'flex gap-2 items-center px-5 py-3 rounded-xl transition-all duration-300',
                isActive
                  ? 'bg-blue-500 text-white shadow-lg'
                  : 'hover:bg-blue-100'
              )}
            >
              <Image
                src={item.imgURL}
                alt={item.label}
                width={20}
                height={20}
                className="dark:invert"
              />
              <p className="text-lg font-semibold max-lg:hidden">
                {item.label}
              </p>
            </Link>
          );
        })}
      </div>

      {/* User */}

      {/* <SignedIn>
        <UserButton appearance={{ baseTheme: neobrutalism }} />
      </SignedIn> */}
      
    {/* User + Theme */}
<SignedIn>
  <div className="flex items-center gap-4">
    <ThemeToggle />
    <UserButton appearance={{ baseTheme: neobrutalism }} />
  </div>
</SignedIn>
    </nav>
  );
};

export default NavBar;

 {/*// <nav className="flex justify-between items-center fixed z-50 w-full h-28 bg-gray-200 px-10 shadow-2xl"> */}







