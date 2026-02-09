// import { Link } from "react-router-dom";
// import { MdVerified } from "react-icons/md";

// export default function QualitySection() {
//   return (
//     <section className="py-16 md:py-24 bg-gray-50 px-6">
//       <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
        
//         <div className="relative">
//           <div className="rounded-[1.5rem] md:rounded-[2.5rem] overflow-hidden shadow-2xl relative">
//             <img src="/lookbook.png" 
//                  className="w-full h-[400px] md:h-[600px] object-cover" alt="Lifestyle" />
//           </div>

//           <div className="absolute -bottom-6 -right-2 md:-right-6 bg-black text-white p-5 md:p-8 rounded-2xl md:rounded-3xl max-w-[180px] md:max-w-[240px] shadow-2xl z-20">
//             <MdVerified className="text-blue-400 text-2xl md:text-4xl mb-2 md:mb-4" />
//             <p className="font-bold text-xs md:text-lg leading-tight uppercase italic">"Designed for the Hustle."</p>
//             <div className="w-8 md:w-12 h-1 bg-blue-500 mt-2 md:mt-4"></div>
//           </div>
//         </div>

//         <div className="space-y-6 md:space-y-10">
//           <h2 className="text-4xl md:text-6xl font-black text-gray-950 leading-[0.9] uppercase italic tracking-tighter">
//             Quality <br /> Without <br /> 
//             <span className="text-blue-600">Compromise</span>
//           </h2>
//           <p className="text-gray-600 text-base md:text-lg leading-relaxed font-medium">
//             Humare tracksuits performance aur style ka perfect balance hain. Teezy Club ensures you stay at the top of your game.
//           </p>
          
//           <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
//             {["Breathable 4-Way Stretch","Anti-Fade Technology","Deep Utility Pockets","Precision Tailored Fit"].map((item,i)=>(
//               <div key={i} className="flex items-center gap-3">
//                 <div className="min-w-[8px] h-[8px] bg-blue-500 rotate-45"></div>
//                 <span className="font-black text-[10px] md:text-xs uppercase tracking-widest text-gray-800">{item}</span>
//               </div>
//             ))}
//           </div>

//           <div className="pt-4">
//             <Link to="/shop" className="inline-block w-full sm:w-auto text-center bg-black text-white px-10 py-4 md:py-5 rounded-full font-black tracking-widest hover:bg-blue-600 transition-all shadow-xl active:scale-95">
//               JOIN THE CLUB
//             </Link>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }

import { Link } from "react-router-dom";
import { MdVerified } from "react-icons/md";

export default function QualitySection() {
  return (
    <section className="py-16 md:py-24 bg-gray-50 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
        
        <div className="relative">
          <div className="rounded-[1.5rem] md:rounded-[2.5rem] overflow-hidden shadow-2xl relative bg-white">
            {/* Added 'object-top' to ensure the face (top of image) is visible */}
            <img 
              src="/look.png" 
              className="w-full h-[450px] md:h-[650px] object-cover object-top transition-transform duration-700 hover:scale-105" 
              alt="Lifestyle" 
            />
          </div>

          <div className="absolute -bottom-6 -right-2 md:-right-6 bg-black text-white p-5 md:p-8 rounded-2xl md:rounded-3xl max-w-[180px] md:max-w-[240px] shadow-2xl z-20">
            <MdVerified className="text-blue-400 text-2xl md:text-4xl mb-2 md:mb-4" />
            <p className="font-bold text-xs md:text-lg leading-tight uppercase italic">"Designed for the Hustle."</p>
            <div className="w-8 md:w-12 h-1 bg-blue-500 mt-2 md:mt-4"></div>
          </div>
        </div>

        <div className="space-y-6 md:space-y-10">
          <h2 className="text-4xl md:text-6xl font-black text-gray-950 leading-[0.9] uppercase italic tracking-tighter">
            Quality <br /> Without <br /> 
            <span className="text-blue-600">Compromise</span>
          </h2>
          <p className="text-gray-600 text-base md:text-lg leading-relaxed font-medium">
            Humare tracksuits performance aur style ka perfect balance hain. Teezy Club ensures you stay at the top of your game.
          </p>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {["Breathable 4-Way Stretch","Anti-Fade Technology","Deep Utility Pockets","Precision Tailored Fit"].map((item,i)=>(
              <div key={i} className="flex items-center gap-3">
                <div className="min-w-[8px] h-[8px] bg-blue-500 rotate-45"></div>
                <span className="font-black text-[10px] md:text-xs uppercase tracking-widest text-gray-800">{item}</span>
              </div>
            ))}
          </div>

          <div className="pt-4">
            <Link to="/shop" className="inline-block w-full sm:w-auto text-center bg-black text-white px-10 py-4 md:py-5 rounded-full font-black tracking-widest hover:bg-blue-600 transition-all shadow-xl active:scale-95">
              JOIN THE CLUB
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}