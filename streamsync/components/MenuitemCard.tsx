'use client'

import Image from "next/image";
/*
interface MenuitemCardProps {
    img: string;
    title: string;
    bgcolor: string;
    hovercolor: string;
    handleClick: () => void;
}
*/
interface MenuitemCardProps {
    img: string;
    title: string;
    bgColor: string;
    hoverColor: string;
    handleClick?: () => void;
}
 /*
const MenuitemCard = ({ img, title, bgcolor, hovercolor, handleClick }: MenuitemCardProps) => {
   return (
    <section 
    className={`bg-${bgcolor} hover:bg-${hovercolor} menu-item-card shadow-2xl`}
    onClick={handleClick}
    >
     <div>
        <Image src={img} alt="meeting" width={50} height={50} />
     </div>
     
     <div className="">
        <h1 className="text-xl text-white font-black">{title}</h1>
     </div>
    </section>
     );
    
    }
*/

const MenuitemCard = ({
    img,
    title,
    bgColor,
    hoverColor,
    handleClick
}: MenuitemCardProps) => {
   return (
    <section 
      className={`${bgColor} ${hoverColor} menu-item-card shadow-2xl`}
      onClick={handleClick}
    >
      <Image src={img} alt="meeting" width={50} height={50} />
      <h1 className="text-xl text-white font-black">{title}</h1>
    </section>
   );
}




export default MenuitemCard;