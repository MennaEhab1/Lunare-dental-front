// function Home() {
//   return (
//     <div className="w-full h-screen flex items-center justify-center text-white bg-[#152044]">
//       <h1 className="text-4xl font-bold">Welcome to Lunare Dental</h1>
//     </div>
//   );
// }

// export default Home;









// import { useState, useEffect } from 'react';

// export default function Hero() {
//   const [isVisible, setIsVisible] = useState(false);

//   useEffect(() => {
//     setIsVisible(true);
//   }, []);

//   return (
//     <section className="relative w-full min-h-screen bg-[#1e2b4d] flex items-center overflow-hidden">
//       {/* Background pattern */}
//       <div className="absolute inset-0 opacity-10">
//         <div className="absolute top-20 left-10 w-72 h-72 bg-amber-400 rounded-full blur-3xl"></div>
//         <div className="absolute bottom-20 right-10 w-72 h-72 bg-blue-500 rounded-full blur-3xl"></div>
//       </div>

//       <div className="relative w-full px-4 sm:px-6 lg:px-12 py-16 lg:py-0">
//         <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center min-h-screen lg:min-h-fit">
//           {/* Left Content */}
//           <div
//             className={`flex flex-col justify-center space-y-6 sm:space-y-8 transition-all duration-1000 transform ${
//               isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'
//             }`}
//           >
//             <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-amber-300 leading-tight">
//               Brighter Smiles,
//               <br />
//               healthier Lives.
//             </h1>

//             <p className="text-base sm:text-lg text-gray-200 leading-relaxed max-w-xl">
//               Neque porro quisquam est qui dolorem ipsum quia dolor sit amet, consectetur, adipisci velit..
//             </p>

//             <div className="pt-4">
//               <button className="w-full sm:w-auto px-8 sm:px-10 py-3 sm:py-4 bg-gradient-to-r from-amber-500 to-amber-600 text-slate-900 font-bold text-base sm:text-lg rounded-lg hover:shadow-2xl hover:shadow-amber-500/50 transition-all duration-300 transform hover:scale-105 hover:from-amber-400 hover:to-amber-500">
//                 Book An Appointment
//               </button>
//             </div>
//           </div>

//           {/* Right Image */}
//           <div
//             className={`flex items-center justify-center transition-all duration-1000 transform ${
//               isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'
//             }`}
//           >
//             <div className="relative w-full h-auto flex justify-center">
//               {/* Gradient background circle */}
//               <div className="absolute inset-0 flex items-center justify-center">
//                 <div className="w-80 h-80 sm:w-96 sm:h-96 lg:w-full lg:h-96 bg-gradient-to-br from-amber-400/20 to-amber-300/10 rounded-full blur-2xl"></div>
//               </div>

//               {/* Doctor image container */}
//               <div className="relative z-10 w-64 sm:w-80 lg:w-full max-w-md">
//                 <img
//                   src="/src/assets/landing image.png"
//                   alt="Dentist with teeth model"
//                   className="w-full h-auto object-contain drop-shadow-2xl transition-transform duration-500 hover:scale-105"
//                 />
//               </div>            
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Scroll indicator */}
//       <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex flex-col items-center space-y-2 animate-bounce">
//         <p className="text-gray-300 text-xs sm:text-sm font-medium">Scroll</p>
//         <svg
//           className="w-5 h-5 sm:w-6 sm:h-6 text-amber-400"
//           fill="none"
//           stroke="currentColor"
//           viewBox="0 0 24 24"
//         >
//           <path
//             strokeLinecap="round"
//             strokeLinejoin="round"
//             strokeWidth={2}
//             d="M19 14l-7 7m0 0l-7-7m7 7V3"
//           />
//         </svg>
//       </div>
//     </section>
//   );
// }







// import { useState, useEffect } from "react";

// export default function Hero() {
//   const [isVisible, setIsVisible] = useState(false);

//   useEffect(() => {
//     setIsVisible(true);
//   }, []);

//   return (
//     <section className="relative w-full min-h-screen bg-[#1e2b4d] flex items-center overflow-hidden">

//       {/* خلفية بسيطة */}
//       <div className="absolute inset-0 opacity-20 bg-[url('/src/assets/landing bg text.png')] bg-cover bg-center"></div>

//       <div className="relative w-full px-4 sm:px-6 lg:px-12 py-16 lg:py-0">
//         <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center min-h-screen lg:min-h-fit">

//           {/* النصوص */}
//           <div
//             className={`flex flex-col justify-center space-y-6 sm:space-y-8 transition-all duration-1000 transform ${
//               isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-10"
//             }`}
//           >
//             <h1
//               className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight text-[#c6ad7e]"
//               style={{ fontFamily: '"Playwrite US Trad Guides", cursive' }}
//             >
//               Brighter Smiles,
//               <br />
//               healthier Lives.
//             </h1>

//             <p className="text-base sm:text-lg text-gray-200 leading-relaxed max-w-xl">
//               Neque porro quisquam est qui dolorem ipsum quia dolor sit amet, consectetur, adipisci velit..
//             </p>

//             <div className="pt-4">
//               <button
//                 className="w-full sm:w-auto px-8 sm:px-10 py-3 sm:py-4 
//                 bg-[#c6ad7e] text-[#1e2b4d] font-bold text-base sm:text-lg rounded-lg 
//                 shadow-lg transition-all duration-300 transform 
//                 hover:scale-105 hover:bg-[#b7996c]"
//               >
//                 Book An Appointment
//               </button>
//             </div>
//           </div>

//           {/* الصورة */}
//           <div
//             className={`flex items-center justify-center transition-all duration-1000 transform ${
//               isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-10"
//             }`}
//           >
//             <div className="relative w-full h-auto flex justify-center">
//               {/* background glow */}
//               <div className="absolute inset-0 flex items-center justify-center">
//                 <div className="w-80 h-80 sm:w-96 sm:h-96 lg:w-full lg:h-96 
//                   bg-gradient-to-br from-[#c6ad7e]/30 to-[#c6ad7e]/10 
//                   rounded-full blur-2xl">
//                 </div>
//               </div>

//               {/* صورة البنت */}
//               <div className="relative z-10 w-64 sm:w-80 lg:w-full max-w-md">
//                 <img
//                   src="/src/assets/landing image.png"
//                   alt="Dentist with teeth model"
//                   className="w-full h-auto object-contain drop-shadow-2xl transition-transform duration-500 hover:scale-105"
//                 />
//               </div>
//             </div>
//           </div>

//         </div>
//       </div>

//       {/* Scroll indicator */}
//       <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex flex-col items-center space-y-2 animate-bounce">
//         <p className="text-gray-300 text-xs sm:text-sm font-medium">Scroll</p>
//         <svg className="w-5 h-5 sm:w-6 sm:h-6 text-[#c6ad7e]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//           <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
//         </svg>
//       </div>

//     </section>
//   );
// }








// import { useEffect, useState } from "react";

// export default function Hero() {
//   const [isVisible, setIsVisible] = useState(false);

//   useEffect(() => {
//     setIsVisible(true);
//   }, []);

//   return (
//     <section className="relative w-full min-h-screen bg-[#101b36] flex items-center overflow-hidden">

//       {/* Background text image */}
//       <img
//         src="/src/assets/landing bg text.png"
//         alt="background text"
//         className="absolute inset-0 w-full h-full object-contain opacity-[0.7] pointer-events-none select-none"
//       />


//       {/* Content grid */}
//       <div className="relative w-full px-6 lg:px-20 py-16 lg:py-0">
//         <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center min-h-screen">

//           {/* LEFT SIDE TEXT */}
//           <div
//             className={`transition-all duration-[1200ms] transform ${
//               isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-10"
//             }`}
//           >
//             <h1
//               className="text-[42px] sm:text-[52px] lg:text-[65px] leading-tight font-bold"
//               style={{ fontFamily: `"Playwrite US Trad Guides", cursive`, color: "#c6ad7e" }}
//             >
//               Brighter Smiles,<br />healthier Lives.
//             </h1>

//             <p className="text-gray-300 mt-6 text-lg max-w-lg">
//               Neque porro quisquam est qui dolorem ipsum quia dolor sit amet, consectetur, adipisci velit..
//             </p>

//             <button
//               className="mt-8 px-10 py-4 text-lg font-semibold rounded-lg transition-all duration-300 shadow-lg"
//               style={{ backgroundColor: "#c6ad7e", color: "#0f1a33" }}
//               onMouseOver={(e) => (e.currentTarget.style.backgroundColor = "#b5986c")}
//               onMouseOut={(e) => (e.currentTarget.style.backgroundColor = "#c6ad7e")}
//             >
//               Book An Appointment
//             </button>
//           </div>

//           {/* RIGHT SIDE IMAGE */}
//           <div
//             className={`relative flex justify-center transition-all duration-[1200ms] ${
//               isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-10"
//             }`}
//           >
//             {/* Doctor Image */}
//             <img
//               src="/src/assets/landing image.png"
//               alt="doctor"
//               className="relative z-10 w-300px sm:w-[380px] lg:w-[600px] drop-shadow-2xl"
//             />
//           </div>
//         </div>
//       </div>

//     </section>
//   );
// }









import { useEffect, useState } from "react";


export default function Hero() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <section className="relative w-full min-h-screen bg-[#0d1530] flex items-center overflow-hidden">
      {/* Background text image */}
      <img
        src="/src/assets/landing bg text.png"
        alt="background text"
        className="absolute inset-0 w-full h-full object-contain opacity-40 pointer-events-none select-none"
      />

      {/* Content grid */}
      <div className="relative w-full px-6 lg:px-20 py-16 lg:py-0">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center min-h-screen">
          {/* LEFT SIDE TEXT */}
          <div
            className={`transition-all duration-[1200ms] transform ${
              isVisible
                ? "opacity-100 translate-x-0"
                : "opacity-0 -translate-x-10"
            }`}
          >
            {/* العنوان بخط Playwrite */}
            <h1
  className="playwrite-us-trad-guides-regular text-[40px] sm:text-[52px] lg:text-[64px] leading-tight font-bold text-[#f3c56a]"
>
  Brighter Smiles,
  <br />
  healthier Lives.
</h1>

            {/* النص تحت العنوان */}
            <p className="text-[#d5d8e3] mt-6 text-lg max-w-lg leading-relaxed">
              Neque porro quisquam est qui dolorem ipsum quia dolor sit amet,
              consectetur, adipisci velit..
            </p>

            {/* الزر */}
            <button
              className="mt-10 px-10 py-4  text-lg font-bold  rounded-md shadow-lg text-white
                         bg-gradient-to-r from-[#c3963c] to-[#f8d888] transition-transform duration-200
                         hover:scale-[1.03]"
            >
              Book An Appointment
            </button>
          </div>

          {/* RIGHT SIDE IMAGE */}
          <div
            className={`relative flex justify-center transition-all duration-[1200ms] ${
              isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-10"
            }`}
          >
            <img
              src="/src/assets/landing image.png"
              alt="doctor"
              className="relative z-10 w-[260px] sm:w-[360px] lg:w-[530px] drop-shadow-[0_25px_45px_rgba(0,0,0,0.7)]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
