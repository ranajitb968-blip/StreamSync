
// "use client";


// import NavBar from "@/components/NavBar";

// import { Check, Crown, Star, Zap } from "lucide-react";

// const plans = [
//   {
//     name: "Free",
//     price: "Free",
//     icon: <Zap />,
//     features: [
//       "Watch 5 min / video",
//       "1 download per day",
//       "Basic video quality",
//       "Comment & like",
//     ],
//     current: true,
//   },
//   {
//     name: "Bronze",
//     price: "₹10/month",
//     icon: <Star />,
//     features: [
//       "Watch 7 min / video",
//       "Unlimited downloads",
//       "HD video quality",
//       "Comment & like",
//       "Priority support",
//     ],
//   },
//   {
//     name: "Silver",
//     price: "₹50/month",
//     icon: <Star />,
//     features: [
//       "Watch 10 min / video",
//       "Unlimited downloads",
//       "Full HD quality",
//       "Early access content",
//       "Priority support",
//       "Call recording",
//     ],
//   },
//   {
//     name: "Gold",
//     price: "₹100/month",
//     icon: <Crown />,
//     features: [
//       "Watch unlimited",
//       "Unlimited downloads",
//       "4K video quality",
//       "Exclusive content",
//       "Premium support",
//       "All premium features",
//     ],
//     popular: true,
//   },
// ];
// export default function PricingPage() {
//   return (
//     <div className="min-h-screen bg-gradient-to-r from-pink-500 to-purple-600 text-white">

//       {/* Navbar (TOP) */}
//       <NavBar />

//       {/* Content */}
//       <div className="py-16 px-6">

//         {/* Heading */}
//         <div className="text-center mb-12">
//           <p className="uppercase text-sm tracking-widest">
//             Upgrade Your Experience
//           </p>
//           <h1 className="text-4xl font-bold mt-2">Choose Your Plan</h1>
//           <p className="mt-3 text-sm opacity-90">
//             Unlock longer watch times, unlimited downloads, and premium features.
//           </p>
//         </div>

//         {/* Cards */}
//         <div className="grid md:grid-cols-4 gap-6 max-w-7xl mx-auto">
//           {plans.map((plan, index) => (
//             <div
//               key={index}
//               className={`relative p-6 rounded-2xl backdrop-blur-lg bg-white/10 border border-white/20 shadow-xl hover:scale-105 transition ${
//                 plan.popular ? "border-yellow-400" : ""
//               }`}
//             >
//               {plan.popular && (
//                 <span className="absolute top-3 right-3 bg-yellow-400 text-black text-xs px-2 py-1 rounded-full">
//                   Most Popular
//                 </span>
//               )}

//               <div className="mb-4 text-yellow-300">{plan.icon}</div>

//               <h2 className="text-xl font-semibold">{plan.name}</h2>
//               <p className="text-2xl font-bold mt-1">{plan.price}</p>

//               <ul className="mt-4 space-y-2 text-sm">
//                 {plan.features.map((f, i) => (
//                   <li key={i} className="flex items-center gap-2">
//                     <Check size={16} /> {f}
//                   </li>
//                 ))}
//               </ul>

//               <button
//                 className={`w-full mt-6 py-2 rounded-lg font-semibold ${
//                   plan.current
//                     ? "bg-gray-400 cursor-not-allowed"
//                     : plan.popular
//                     ? "bg-yellow-400 text-black"
//                     : "bg-white text-black"
//                 }`}
//               >
//                 {plan.current ? "Active" : `Upgrade`}
//               </button>
//             </div>
//           ))}
//         </div>

//       </div>
//     </div>
//   );
// }



import ProductCard from "@/components/product-card";

import axios from "axios";

export default async function Home() {
  const { data } = await axios.get(`${process.env.NEXT_PUBLIC_BACKEND_URL}/products`);
  console.log(data);
  const cards = data;
  return <ProductCard cards={cards} />;
}