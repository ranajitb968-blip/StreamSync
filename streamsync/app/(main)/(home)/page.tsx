
"use client";



import {
  FaFacebookSquare,
  FaGoogle,
  FaAmazon,
} from "react-icons/fa";


import { useEffect, useState } from "react";

export default function HomePage() {
  /* HERO TEXT ANIMATION */
  const heroText = "Welcome To Your YouTube Website ";
  const [heroDisplay, setHeroDisplay] = useState("");

  /* FEATURES TEXT ANIMATION */
  const featureText = "Our Features Are Available";
  const [featureDisplay, setFeatureDisplay] = useState("");

  useEffect(() => {
    let i = 0;

    const heroInterval = setInterval(() => {
      setHeroDisplay(heroText.slice(0, i + 1));
      i++;

     if (i > heroText.length) {
     i = 0;
      }

    }, 250);

    return () => clearInterval(heroInterval);
  }, []);

  useEffect(() => {
    let j = 0;

    const featureInterval = setInterval(() => {
      setFeatureDisplay(featureText.slice(0, j + 1));
      j++;

      if (j === featureText.length) {
        clearInterval(featureInterval);
      }
    }, 300);

    return () => clearInterval(featureInterval);
  }, []);

  return (
    <div className="bg-gray-50 text-gray-800">

      {/* HERO SECTION */}
      <section className="bg-[#dff6f7] py-20 px-10">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 items-center gap-10">

          {/* Left Side */}
          <div>
            <h2 className="text-6xl font-bold leading-tight min-h-[180px]">
              <span className="text-red-500">
                {heroDisplay}
              </span>
              <span className="animate-pulse text-blue-600"></span>
            </h2>

            <p className="mt-6 text-gray-600 text-lg">
              Watch videos 📺, upload content ⬆️, enjoy streaming 😍
            </p>

            <button className="mt-8 px-8 py-3 bg-red-500 text-white rounded-full hover:bg-red-600 transition">
              Explore Now 🔥
            </button>
          </div>

          {/* Right Side */}
          <div className="flex justify-center">
            <img
              src="/assets/imag.png"
              alt="Streaming"
              className="w-full max-w-xl"
            />
          </div>

        </div>
      </section>

      {/* FEATURES SECTION */}
      <section className="py-20 px-6 bg-gray-100">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">

          {/* Left Side */}
          <div>
            <h4 className="text-5xl font-bold text-blue-500 min-h-[80px]">
              {featureDisplay}
              <span className="animate-pulse"></span>
            </h4>

            <p className="mt-6 text-gray-700 text-lg leading-8">
              Welcome to our modern YouTube platform 🎬 where you can
              enjoy powerful features made for entertainment and
              communication.
            </p>

            <p className="mt-4 text-gray-700 text-lg leading-8">
              📺 Watch Unlimited Videos <br />
              ⬆️ Upload Your Own Content <br />
              👍 Like, 👎 Dislike & 💬 Comment System <br />
              🌍 Translate Comments in Any Language <br />
              📞 Real-time Video Calling <br />
              💎 Premium Subscription Features
            </p>

            <button className="mt-8 px-8 py-3 bg-red-500 text-white rounded-full hover:bg-red-600 transition">
              Explore Features 🔥
            </button>
          </div>

          {/* Right Side */}
          <div className="flex justify-center">
            <img
              src="/assets/image2.png"
              alt="Features"
              className="w-full max-w-2xl"
            />
          </div>

        </div>
      </section>

    

    {/* VIDEO CALL SECTION */}
<section className="py-20 px-6 bg-white">
  <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">

    {/* Left Side Image */}
    <div className="flex justify-center">
      <img
        src="/assets/videocall.jpg"
        alt="Video Call"
        className="w-full max-w-2xl rounded-2xl shadow-lg"
      />
    </div>

    {/* Right Side Text */}
    <div>
      <h2 className="text-5xl font-bold text-green-500">
        Smart Video Call Features 📞
      </h2>

      <p className="mt-6 text-gray-700 text-lg leading-8">
        Connect with friends, family, and teammates instantly through
        our secure and high-quality video calling system.
      </p>

      <p className="mt-4 text-gray-700 text-lg leading-8">
        🎥 HD Video Calling <br />
        🔊 Crystal Clear Audio <br />
        👥 Group Video Meetings <br />
        💬 Live Chat During Calls <br />
        🌍 Global Connectivity <br />
        🔒 Safe & Secure Calling
      </p>

      <button className="mt-8 px-8 py-3 bg-green-500 text-white rounded-full hover:bg-green-600 transition">
        Start Calling 🚀
      </button>
    </div>

     </div>
</section>


{/* TWO REVIEW BOX SIDE BY SIDE */}
<section className="py-16 px-6 bg-gray-100">
  <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-19">

    {/* VIDEO CALL BOX */}
    <div className="bg-white rounded-2xl shadow-md p-6 flex gap-6 items-center h-[380px]">

      {/* Image */}
      <div className="w-1/2">
        <img
          src="/assets/videocallreviwe.jpg"
          alt="Video Call"
          className="w-full h-[300px] object-cover rounded-xl"
        />
      </div>

      {/* Content */}
      <div className="w-1/2">
        <h2 className="text-3xl font-bold text-blue-500">
          Video Call Reviews ⭐
        </h2>

        <p className="mt-3 text-gray-700">
          Thousands enjoy smooth secure video calls daily.
        </p>

        <p className="mt-3 text-gray-700 leading-7">
          😊 Friendly <br />
          🎥 HD Quality <br />
          🔊 Clear Sound <br />
          🌍 Worldwide <br />
          🔒 Secure
        </p>

        <button className="mt-4 px-5 py-2 bg-blue-500 text-white rounded-full">
          Start Calling 🚀
        </button>
      </div>
    </div>


    {/* YOUTUBE BOX */}
    <div className="bg-white rounded-2xl shadow-md p-6 flex gap-6 items-center h-[380px]">

      {/* Image */}
      <div className="w-1/2">
        <img
          src="/assets/youtubereview.jpg"
          alt="YouTube Review"
          className="w-full h-[300px] object-cover rounded-xl"
        />
      </div>

      {/* Content */}
      <div className="w-1/2">
        <h2 className="text-3xl font-bold text-red-500">
          YouTube Reviews ⭐
        </h2>

        <p className="mt-3 text-gray-700">
          Millions enjoy streaming & entertainment.
        </p>

        <p className="mt-3 text-gray-700 leading-7">
          📺 Watch Videos <br />
          ⬆️ Upload Fast <br />
          👍 Like Comment <br />
          🌍 Translate <br />
          ⚡ Fast Speed
        </p>

        <button className="mt-4 px-5 py-2 bg-red-500 text-white rounded-full">
          Watch Now 🎬
        </button>
      </div>
    </div>

      </div>
   </section>


  {/* FOOTER */}
      {/* <footer className="bg-black text-white text-center py-6">
        <p>© 2026 StreamSync | All Rights Reserved</p>
      </footer> */}



    <footer className="w-full mt-20">

      {/* BACK TO TOP */}
      <div className="bg-[#37475a] text-white text-center py-4 hover:bg-[#485769] cursor-pointer transition">
        <a href="#">Back to top</a>
      </div>

      {/* MAIN FOOTER */}
      <div className="bg-[#232f3e] text-white py-14 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10">

          {/* COL 1 */}
          <div>
            <h2 className="font-bold text-xl mb-4">Get to Know Us</h2>

            <ul className="space-y-2 text-gray-300">
              <li>Careers</li>
              <li>Blog</li>
              <li>About Us</li>
              <li>Sustainability</li>
              <li>Press Center</li>
              <li>Investor Relations</li>
              <li>Devices</li>
              <li>Science</li>
            </ul>
          </div>

          {/* COL 2 */}
          <div>
            <h2 className="font-bold text-xl mb-4">
              Make Money with Us
            </h2>

            <ul className="space-y-2 text-gray-300">
              <li>Sell products</li>
              <li>Sell Business</li>
              <li>Sell apps</li>
              <li>Become Affiliate</li>
              <li>Advertise Products</li>
              <li>Self Publish</li>
              <li>Host Hub</li>
              <li>More Options</li>
            </ul>
          </div>

          {/* COL 3 */}
          <div>
            <h2 className="font-bold text-xl mb-4">
              Payment Products
            </h2>

            <ul className="space-y-2 text-gray-300">
              <li>Business Card</li>
              <li>Shop with Points</li>
              <li>Reload Balance</li>
              <li>Currency Converter</li>
            </ul>
          </div>

          {/* COL 4 */}
          <div>
            <h2 className="font-bold text-xl mb-4">
              Let Us Help You
            </h2>

            <ul className="space-y-2 text-gray-300">
              <li>Your Account</li>
              <li>Your Orders</li>
              <li>Shipping Rates</li>
              <li>Returns</li>
              <li>Manage Devices</li>
              <li>Assistant</li>
              <li>Help</li>
            </ul>
          </div>

        </div>
      </div>

      {/* SOCIAL */}
      <div className="bg-[#232f3e] border-t border-gray-500 py-8">
        <div className="flex justify-center gap-8 text-white text-5xl">
          <FaFacebookSquare className="hover:text-blue-500 cursor-pointer transition" />
          <FaGoogle className="hover:text-red-500 cursor-pointer transition" />
          <FaAmazon className="hover:text-yellow-400 cursor-pointer transition" />
        </div>
      </div>

      {/* COPYRIGHT */}
      <div className="bg-[#131a22] text-white text-center py-8 text-sm space-y-2">
        <p>
          Conditions of Use & Sale | Privacy Notice |
          Interest-Based Ads © 2026 StreamSync Inc.
        </p>

        <p>
          © 2026 StreamSync.com, Inc. or its affiliates
        </p>
      </div>

    </footer>




 
    </div>
  );
}