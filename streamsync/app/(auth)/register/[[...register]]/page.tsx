import { SignUp } from "@clerk/nextjs";
import { neobrutalism } from "@clerk/themes";
import Image from "next/image";

const Registerpage = () => {
    return (
        <>
            <main className="flex flex-col items-center p-5 gap-10 animate-fade-in">
                <section className="flex flex-col items-center">
                   <Image
                   src="/assets/streaming-logo.svg" 
                   alt="StreamSync Logo"
                    width={100} 
                    height={100} className="mb-4" />
                   {/* <h1 className="text-2xl font-bold">Welcome to StreamSync.<br>Connect, Communicate, Collaborate in Real-Time</br></h1> */}
                   <h1 className="text-lg font-extrabold lg:text-2xl">Welcome to StreamSync <br />Connect, Communicate, Collaborate</h1>
                   <p className="text-gray-600">Please sign up to continue</p>
        
                </section>
                <div className="mt-3">
                    <SignUp
                    appearance={{
                        baseTheme: neobrutalism
                    }
                    }
                    />
        
                </div>
            </main>
        </>
    );   
};

export default Registerpage;