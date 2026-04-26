// "use client";
// import React from "react";
// import { useState } from "react";
// import { Swiper, SwiperSlide } from "swiper/react";
// // import { Navigation } from "swiper/modules";
// import { Navigation, Pagination, Autoplay } from "swiper/modules";

// import "swiper/css";
// import "swiper/css/navigation";

// export default function dummyIn() {
//   const [open, setOpen] = useState(false);
//   const [selected, setSelected] = useState(null);

//   const cards = [
//     {
//       id: 1,
//       title: "Pedagogical Approach",
//       img: "https://tmssurat.org/mls/Foundational-Years-Programme/img/lm/4.jpg",
//       desc: "A child-centered pedagogical approach in the foundational years program emphasizes experiential learning.",
//     },
//     {
//       id: 2,
//       title: "Curriculum",
//       img: "https://tmssurat.org/mls/Foundational-Years-Programme/img/lm/2.jpg",
//       desc: "Curriculum focuses on structured and progressive learning methods.",
//     },
//     {
//       id: 3,
//       title: "Evaluation and Assesment",
//       img: "https://tmssurat.org/mls/Foundational-Years-Programme/img/lm/1.jpg",
//       desc: "Curriculum focuses on structured and progressive learning methods.",
//     },
//     {
//       id: 4,
//       title: "Lesson Plans",
//       img: "https://tmssurat.org/mls/Foundational-Years-Programme/img/lm/3.jpg",
//       desc: "Curriculum focuses on structured and progressive learning methods.",
//     },
//     {
//       id: 5,
//       title: "Lesson Plans",
//       img: "https://tmssurat.org/mls/Foundational-Years-Programme/img/lm/3.jpg",
//       desc: "Curriculum focuses on structured and progressive learning methods.",
//     },
//   ];

//   return (
//     <div>
//       <section className="bg-lime-100">
//         <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-8 items-center px-6 py-16">
//           <div>
//             <h1 className="text-4xl md:text-5xl font-extrabold text-yellow-400 leading-tight">
//               Foundational Years Programme
//             </h1>

//             <div className="mt-6 space-y-3 text-gray-700 text-sm md:text-base">
//               <p>
//                 <strong>Pre Primary - Nursery: </strong> (Pre Primary 1), (Pre
//                 Primary 2), class I
//               </p>
//               <p>
//                 <strong>Age Group: </strong> 3 to 6 Years
//               </p>
//               <p>
//                 <strong>Pedagogy: </strong>Play Based (Story based, language
//                 acquisition programme, Little Thinkers, workbooks) designed as
//                 recommended by NEP and NCF.
//               </p>
//             </div>

//             <h2 className="mt-6 text-gray-700 text-sm md:text-base">
//               <strong>Academics</strong>
//             </h2>
//             <p className="text-gray-600 leading-relaxed">
//               The Millennium School, Surat has partnered with Chrysalis
//               ThinkRoom, a research-based pedagogy that delivers a holistic
//               curriculum transformation, enhanced by advanced AI technology to
//               achieve effective learning outcomes. This forward-thinking
//               learning and assessment program utilizes the innovative
//               Meta-Thinking Method, empowering children to become meta-thinkers.
//               It emphasizes the importance of foundational literacy and
//               numeracy.
//             </p>
//           </div>

//           <div className="relative">
//             <img
//               src="https://tmssurat.org/mls/Foundational-Years-Programme/img/background/lm-bg-child.jpg"
//               alt="Child learning"
//               className="w-full h-[400px] md:h-[500px] object-cover rounded-2xl shadow-lg"
//             />

//             <div className="absolute inset-0 bg-linear-to-t from-black/20 to-transparent rounded-2xl"></div>
//           </div>
//         </div>
//       </section>

//       <section className="bg-linear-to-r from-lime-100 to-lime-50 py-16">
//         <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
//           <div>
//             <h2 className="text-3xl md:text-4xl font-bold text-gray-800 leading-snug">
//               Building a Strong Foundation for Every Child 🌱
//             </h2>

//             <p className="mt-4 text-gray-600 leading-relaxed">
//               Children are inherently curious and eager to explore the world
//               around them. The Foundational Years Programme nurtures this
//               curiosity by promoting their cognitive, physical, and
//               socio-emotional development. With a "whole-child" approach, the
//               Chrysalis Foundational Years Programme creates a supportive
//               environment for children from Nursery to className 1, helping them
//               reach important developmental milestones. The program utilizes
//               research-based learning methods and globally informed practices to
//               equip children with the skills they need for a seamless transition
//               to the Primary Years, fostering a passion for lifelong learning.
//             </p>
//           </div>

//           <div className="relative group">
//             <img
//               src="https://tmssurat.org/mls/Foundational-Years-Programme/img/whole-img.png"
//               alt="Whole Child Development"
//               className="w-full object-cover rounded-2xl shadow-xl border border-white/50"
//             />

//             <div className="absolute inset-0 bg-linear-to-t from-black/20 to-transparent rounded-2xl"></div>

//             <div className="absolute inset-0 rounded-2xl ring-0 group-hover:ring-4 ring-yellow-300/40 transition duration-300"></div>
//           </div>
//         </div>
//       </section>

//       <section className="bg-lime-100 py-16">
//         <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
//           <div className="max-w-xl">
//             <p className="text-gray-800 leading-relaxed text-[15px] md:text-base">
//               Chrysalis ThinkRoom Genie is an augmented reality-enabled teaching
//               console that transforms classNamerooms by integrating AR
//               technology with a digital platform. It enhances learning by
//               allowing students to visualize complex concepts in 3D and teachers
//               to project lifelike AR visuals like the solar system and human
//               anatomy. With personalized support and real-time feedback, Genie
//               fosters creativity, critical thinking, and deeper comprehension.
//               The Genie kit also brings lessons to life through AR books, making
//               learning enjoyable, engaging, and accessible for students of all
//               ages.
//             </p>
//           </div>

//           <div className="relative flex justify-center group">
//             <div className="absolute w-72 h-72 bg-purple-400/20 blur-3xl rounded-full"></div>

//             <div className="relative bg-white/40 backdrop-blur-md p-4 rounded-2xl shadow-xl">
//               <img
//                 src="https://tmssurat.org/mls/Foundational-Years-Programme/img/image.png"
//                 alt="Genie Device"
//                 className="h-72 object-contain drop-shadow-2xl"
//               />

//               <div className="absolute inset-0 rounded-2xl ring-0 group-hover:ring-4 ring-yellow-300/40 transition duration-300"></div>
//             </div>
//           </div>
//         </div>
//       </section>

//       <div className="grid grid-cols-12 mb-3">
//         <div className="col-span-12">
//           <Swiper
//             modules={[Navigation, Pagination, Autoplay]}
//             spaceBetween={0}
//             slidesPerView={3}
//             navigation
//             pagination={{ clickable: true }}
//             loop={true}
//             autoplay={{ delay: 2500, disableOnInteraction: false }}
//             breakpoints={{
//               320: { slidesPerView: 1 },
//               768: { slidesPerView: 2 },
//               1024: { slidesPerView: 3 },
//             }}
//           >
//             {cards.map((card, index) => (
//               <SwiperSlide
//                 onClick={() => {
//                   setSelected(card);
//                   setOpen(true);
//                 }}
//                 className="relative group overflow-hidden h-[500px] cursor-pointer"
//               >
//                 {/* Image */}
//                 <img
//                   src={card.img}
//                   alt={card.title}
//                   className="w-full h-full object-cover transition duration-500 group-hover:scale-110"
//                 />

//                 {/* Overlay (original) */}
//                 <div className="absolute inset-0 bg-black/30 group-hover:bg-black/60 transition duration-500"></div>

//                 {/* Overlay (new added) */}
//                 <div className="absolute inset-0 z-30 bg-black/0 transition-all duration-700 group-hover:bg-black/75"></div>

//                 {/* Original Content */}
//                 {/* <div className="absolute inset-0 flex flex-col items-center justify-center text-white opacity-0 group-hover:opacity-100 transition duration-500">
//                 <h3 className="text-xl font-semibold">{card.title}</h3> */}
//                 {/* <p className="text-sm">Click to know more...</p> */}
//                 {/* <span className="text-3xl mt-2">+</span>
//               </div> */}

//                 {/* New Design Content */}
//                 <div className="absolute inset-0 z-40 flex flex-col items-center justify-center text-white text-2xl opacity-0 invisible transition-all duration-700 group-hover:opacity-100 group-hover:visible">
//                   <p className="relative transition-all duration-700 group-hover:-translate-y-6">
//                     {card.title}
//                   </p>

//                   <div className="relative mt-4 w-12 h-12 flex items-center justify-center">
//                     <div className="absolute flex gap-1">
//                       <span className="h-[2px] w-24 bg-white transition-all duration-500 group-hover:w-4"></span>
//                       <span className="h-[2px] w-24 bg-white transition-all duration-500 group-hover:w-4"></span>
//                     </div>

//                     <div className="absolute flex gap-1 rotate-90">
//                       <span className="h-[2px] w-24 bg-white transition-all duration-500 group-hover:w-4"></span>
//                       <span className="h-[2px] w-24 bg-white transition-all duration-500 group-hover:w-4"></span>
//                     </div>
//                   </div>
//                 </div>
//               </SwiperSlide>
//             ))}
//           </Swiper>
//         </div>
//       </div>

//       {/* ✅ Modal */}
//       {open && selected && (
//         <div
//           className="fixed inset-0 z-50 flex items-center justify-center bg-black/70"
//           onClick={() => setOpen(false)}>
//           <div
//             className="w-[90%] max-w-7xl bg-white rounded-lg overflow-hidden shadow-lg flex flex-col md:flex-row"
//             onClick={(e) => e.stopPropagation()}>
//             <div className="md:w-1/2 h-64 md:h-auto animate-left">
//               <img
//                 src={selected.img}
//                 alt={selected.title}
//                 className="w-full h-full object-cover"
//               />
//             </div>

//             {/* RIGHT CONTENT */}
//             <div className="md:w-1/2 p-6 overflow-y-auto max-h-[90vh] animate-right">
//               {/* Close Button */}
//               <div className="flex justify-end">
//                 <button
//                   onClick={() => setOpen(false)}
//                   className="text-gray-500 hover:text-black text-xl"
//                 >
//                   ✖
//                 </button>
//               </div>

//               {/* Title */}
//               <h2 className="color font-bold mb-4 text-2xl text-[var(--green-int)]">{selected.title}</h2>
//               <p className="text-gray-700 font-bold mb-3">
//                 A child-centered pedagogical approach in the foundational years
//                 program (FYP) emphasizes experiential learning and inquiry-based
//                 methods. This educational philosophy prioritizes fostering
//                 critical thinking, creativity, and emotional intelligence
//                 instead of rote memorization. The approach includes the
//                 following key elements:
//               </p>
//               <ul className="icon-list text-gray-700 font-bold" style={{ paddingLeft: "1rem" }}>
//                 <li>
//                   1) Inquiry-Based Learning: Encourages students to ask questions,
//                   explore, and actively participate in their learning process.
//                 </li>
//                 <li>
//                   2) Experiential Learning: Provides hands-on activities and
//                   real-life experiences to enhance understanding and retention
//                   of concepts.
//                 </li>
//                 <li>
//                   3) Emotional and Social Learning: Prioritizes emotional
//                   intelligence and self-awareness to help children understand
//                   and manage their emotions while fostering a supportive and
//                   inclusive environment. Holistic Development: Focuses on the
//                   overall development of children, including cognitive,
//                   emotional, physical, and social aspects, ensuring that they
//                   grow in a well-rounded manner.
//                 </li>
//                 <li>
//                   4) Active Teacher Facilitation: Teachers act as facilitators,
//                   guiding children through their learning journey while
//                   providing support and creating an engaging learning
//                   environment.
//                 </li>

//               </ul>

//               <p className="text-gray-700 font-bold mb-3">
//                 This approach helps children develop deeper conceptual
//                 understanding, problem-solving skills, and a love for learning,
//                 catering to their individual learning styles and needs.
//               </p>

//               <button
//                 onClick={() => setOpen(false)}
//                 className="bg-red-600 text-white px-4 py-2 rounded-lg"
//               >
//                 Close
//               </button>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

import ProgramPage from "@/app/component/programPage";
import { foundationData } from "@/app/data/foundationData";

export default function Page() {
  return
   <ProgramPage data={foundationData} />;
}