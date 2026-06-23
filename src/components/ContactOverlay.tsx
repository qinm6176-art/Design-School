import { motion } from 'motion/react';
import { ArrowLeft } from 'lucide-react';
import React from 'react';
import { asset } from '../utils/assets';

interface ContactOverlayProps {
  onClose: () => void;
}

export default function ContactOverlay({ onClose }: ContactOverlayProps) {
  return (
    <motion.div
      className="fixed inset-0 bg-white z-[5000] overflow-y-auto flex flex-col"
      initial={{ y: '100%', opacity: 0 }}
      animate={{ y: '0%', opacity: 1 }}
      exit={{ y: '100%', opacity: 0 }}
      transition={{ duration: 0.8, ease: [0.23, 1, 0.32, 1] }}
    >
      {/* Top Header */}
      <div className="sticky top-0 z-[5200] w-full bg-white flex flex-col">
        <div className="flex justify-between items-center px-4 md:px-8 h-14 border-b border-gray-100">
          <div className="flex items-center gap-6">
            <button onClick={onClose} className="hover:opacity-60 transition-opacity flex items-center gap-2">
              <ArrowLeft size={24} strokeWidth={2} />
            </button>
            <span className="font-extrabold text-xl tracking-tight uppercase">ECNU.DESIGN</span>
            <span className="text-gray-500 text-sm hidden md:inline ml-4 hover:text-black cursor-pointer">Contact Us</span>
          </div>
        </div>
        {/* Blue Bar */}
        <div className="w-full bg-[#0041ff] border-solid px-4 md:px-8 py-2.5">
          <span className="text-white text-xs font-medium tracking-wide">Contact</span>
        </div>
      </div>

      <div className="flex-1 flex flex-col md:flex-row w-full h-[calc(100vh-56px)]">
        {/* Left Side: Image */}
        <div className="w-full md:w-1/2 h-[50vh] md:h-full border-b md:border-b-0 md:border-r border-black relative">
          <img 
            src={asset('images/campus-map.png')}
            alt="Contact" 
            className="w-full h-full object-cover"
          />
        </div>

        {/* Right Side: Information */}
        <div className="w-full md:w-1/2 p-8 md:p-16 lg:p-24 flex flex-col justify-center bg-white relative">
          <div className="w-12 h-12 mb-16 relative">
             <div className="absolute inset-0 bg-gray-200/50 mix-blend-multiply pattern-dots"></div>
             {/* Simple geometric icon */}
             <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full text-black">
                <path fillRule="evenodd" clipRule="evenodd" d="M10 0H0V10H10V0ZM20 20H10V10H20V20ZM30 30H20V20H30V30ZM40 40H30V30H40V40ZM30 10H40V0H30V10ZM20 20H30V10H20V20ZM10 30H20V20H10V30ZM0 40H10V30H0V40Z" fill="currentColor"/>
             </svg>
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-7xl font-bold tracking-tighter text-black mb-12">
            Contact <br /> us.
          </h1>
          <div className="flex flex-col gap-6 text-base md:text-lg text-gray-800 font-medium" style={{ fontFamily: "'Google Sans', sans-serif" }}>
            <div className="flex items-start gap-4">
               <span className="font-bold min-w-[70px]">联系地址:</span>
               <span>上海市普陀区中山北路3663号</span>
            </div>
            <div className="flex items-start gap-4">
               <span className="font-bold min-w-[70px]">联系电话:</span>
               <span>+86-21-62237313</span>
            </div>
            <div className="flex items-start gap-4">
               <span className="font-bold min-w-[70px]">传真:</span>
               <span>+86-21-62606775</span>
            </div>
            <div className="flex items-start gap-4">
               <span className="font-bold min-w-[70px]">联系邮箱:</span>
               <a href="mailto:DESIGN@DESIGN.ECNU.EDU.CN" className="hover:text-blue-600 transition-colors uppercase">DESIGN@DESIGN.ECNU.EDU.CN</a>
            </div>
          </div>
        </div>
      </div>
      
      {/* Scroll Down Bar reference from user image */}
      <div className="absolute bottom-0 right-0 w-full md:w-1/2 h-12 md:h-16 border-t border-black flex items-center justify-between px-8 bg-white z-10 hidden md:flex">
         <span className="text-[10px] font-bold uppercase tracking-[0.2em]">Contact Information</span>
         <ArrowLeft size={16} strokeWidth={2} className="-rotate-90" />
      </div>
    </motion.div>
  );
}
