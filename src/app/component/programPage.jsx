"use client";
import React, { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import { foundationData } from "../data/foundationData";

export default function ProgramPage({ data }) {
    const [open, setOpen] = useState(false);
    const [selected, setSelected] = useState(foundationData);

    //     const [selectedId, setSelectedId] = useState(null);
    // const [open, setOpen] = useState(false);

    // const selected = cards.find(
    //   item => item.id === selectedId
    // );

    console.log(selected)
    console.log(selected?.desc)
    return (
        <div>
            {/* SECTION 1 */}
            <section className="bg-lime-100">
                <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-8 px-6 py-16">
                    <div>
                        <h1 className="text-4xl font-extrabold text-yellow-400">
                            {data.title}
                        </h1>

                        <div className="mt-6 space-y-3 text-gray-700 text-sm md:text-base">
                            {data.info.map((item, i) => (
                                <p className="mb-1" key={i}>
                                    <strong>{item.label}: </strong> {item.value}
                                </p>
                            ))}
                        </div>

                        <div className="mt-4 text-gray-600">
                            {data.infoTitle.map((item, i) => (
                                <div key={i} className="mb-4">
                                    <h4 className="text-xl font-semibold mb-1">
                                        {item.title}
                                    </h4>
                                    <p>
                                        {item.description}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>

                    <img
                        src={data.heroImage}
                        className="w-full h-[400px] object-cover rounded-2xl"
                    />
                </div>
            </section>

            {/* SECTION 2 */}
            {/* SECTION 2 (SAFE FIXED LOGIC) */}
            <section className="bg-gradient-to-r from-lime-100 to-lime-50 py-16">
                <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center group">

                    {/* LEFT */}
                    {data?.secondPara?.description && (
                        <p className="text-gray-700 leading-relaxed">
                            {data.secondPara.description}
                        </p>
                    )}

                    {/* RIGHT IMAGE */}
                    {data?.secondPara?.image && (
                        <img
                            src={data.secondPara.image}
                            className="w-full rounded-xl shadow group-hover:ring-4 ring-yellow-300/40 "
                            alt={data.secondPara.alt || "image"}
                        />
                    )}

                </div>
            </section>

            {/* TEXT + TEXT SECTION */}
            {(data?.secondParanextleft || data?.secondParanextright) && (
                <section className="bg-lime-50 py-16">
                    <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12">

                        {data?.secondParanextleft && (
                            <div>
                                <h2 className="text-xl font-bold text-yellow-400">
                                    {data.secondParanextleft.heading}
                                </h2>
                                <p className="mt-3 text-gray-600">
                                    {data.secondParanextleft.content}
                                </p>
                            </div>
                        )}

                        {data?.secondParanextright && (
                            <div>
                                <h2 className="text-xl font-bold text-yellow-400">
                                    {data.secondParanextright.heading}
                                </h2>

                                <div
                                    className="mt-3 text-gray-600"
                                    dangerouslySetInnerHTML={{
                                        __html: data.secondParanextright.content || ""
                                    }}
                                />
                            </div>
                        )}

                    </div>
                </section>
            )}

            {/* SLIDER */}
            <Swiper
                modules={[Navigation, Pagination, Autoplay]}
                slidesPerView={1}
                navigation
                pagination={{ clickable: true }}
                autoplay={{ delay: 2500 }}
                breakpoints={{
                    640: {
                        slidesPerView: 2,
                        spaceBetween: 15,
                    },
                    1024: {
                        slidesPerView: 3,
                        spaceBetween: 20,
                    },
                    1280: {
                        slidesPerView: 3,
                        
                    },
                }}
                loop={true}>
                {data.cards.map((card) => (
                    <SwiperSlide
                        key={card.id}
                        onClick={() => {
                            setSelected(card);
                            setOpen(true);
                        }}
                        className="relative group h-[400px] cursor-pointer overflow-hidden"
                    >
                        {/* Image */}
                        <img
                            src={card.img}
                            alt={card.title}
                            className="w-full h-full object-cover transition duration-500 group-hover:scale-110"
                        />

                        {/* Dark Overlay */}
                        <div className="absolute inset-0 bg-black/30 group-hover:bg-black/60 transition duration-500"></div>

                        {/* Extra Overlay */}
                        <div className="absolute inset-0 z-30 bg-black/0 transition-all duration-700 group-hover:bg-black/75"></div>

                        {/* 🔥 Animation Content */}
                        <div className="absolute inset-0 z-40 flex flex-col items-center justify-center text-white text-2xl opacity-0 invisible transition-all duration-700 group-hover:opacity-100 group-hover:visible">

                            <p className="relative transition-all duration-700 group-hover:-translate-y-6">
                                {card.title}
                            </p>

                            <div className="relative mt-4 w-12 h-12 flex items-center justify-center">

                                {/* Horizontal */}
                                <div className="absolute flex gap-1">
                                    <span className="h-[2px] w-24 bg-white transition-all duration-500 group-hover:w-4"></span>
                                    <span className="h-[2px] w-24 bg-white transition-all duration-500 group-hover:w-4"></span>
                                </div>

                                {/* Vertical */}
                                <div className="absolute flex gap-1 rotate-90">
                                    <span className="h-[2px] w-24 bg-white transition-all duration-500 group-hover:w-4"></span>
                                    <span className="h-[2px] w-24 bg-white transition-all duration-500 group-hover:w-4"></span>
                                </div>

                            </div>
                        </div>
                    </SwiperSlide>
                ))}
            </Swiper>
            {/* MODAL */}
            {open && selected && (
                <div
                    className="fixed inset-0 z-50 flex items-center justify-center bg-black/70"
                    onClick={() => setOpen(false)}>
                    <div
                        className="w-[90%] max-w-7xl bg-white rounded-lg overflow-hidden shadow-lg flex flex-col md:flex-row"
                        onClick={(e) => e.stopPropagation()}
                    >

                        {/* LEFT IMAGE */}
                        <div className="md:w-1/2 h-64 md:h-auto animate-left">
                            <img
                                src={selected.img}
                                alt={selected.title}
                                className="w-full h-full object-cover"
                            />
                        </div>

                        {/* RIGHT CONTENT */}
                        <div className="md:w-1/2 p-6 overflow-y-auto max-h-[90vh] animate-right">
                            {/* Close */}
                            <div className="flex justify-end">
                                <button
                                    onClick={() => setOpen(false)}
                                    className="text-gray-500 hover:text-black text-xl"
                                >
                                    ✖
                                </button>
                            </div>

                            <h2 className="font-bold mb-4 text-2xl text-[var(--green-int)]">
                                {selected.title}
                            </h2>

                            <div
                                className="text-gray-700 font-bold mb-2"
                                dangerouslySetInnerHTML={{
                                    __html: selected?.htmldescription
                                }}
                            />

                            <ul className="text-gray-700 font-bold pl-4 space-y-2">
                                {selected.modal?.points?.map((point, i) => (
                                    <li key={i}>{i + 1}) {point}</li>
                                ))}
                            </ul>

                            <p className="text-gray-700 font-bold mt-4">
                                {selected?.modal?.conclusion}
                            </p>

                            {/* {selected?.modal?.points ? (
                                <ul className="list-disc pl-6">
                                    {selected.modal.points.map((point, i) => (
                                        <li key={i}>{point}</li>
                                    ))}
                                </ul>
                            ) : (
                                <div className="space-y-4">
                                    {selected?.modal?.title1 && (
                                        <div>
                                            <h4>{selected.modal.title1}</h4>
                                            <p>{selected.modal.des}</p>
                                        </div>
                                    )}

                                    {selected?.modal?.title2 && (
                                        <div>
                                            <h4>{selected.modal.title2}</h4>
                                            <p>{selected.modal.des2}</p>
                                        </div>
                                    )}

                                    {selected?.modal?.title3 && (
                                        <div>
                                            <h4>{selected.modal.title3}</h4>
                                            <p>{selected.modal.des3}</p>
                                        </div>
                                    )}
                                </div>
                            )} */}

                            <button
                                onClick={() => setOpen(false)}
                                className="bg-red-600 text-white px-4 py-2 rounded-lg mt-4"
                            >
                                Close
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {data.thirdPara?.description || data.thirdPara?.image ? (
                <section className="bg-lime-100 py-16">
                    <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">

                        {/* TEXT */}
                        {data.thirdPara?.description && (
                            <div className="max-w-xl">
                                <p className="text-gray-800 leading-relaxed text-[15px] md:text-base">
                                    {data.thirdPara.description}
                                </p>
                            </div>
                        )}

                        {/* IMAGE */}
                        {data.thirdPara?.image && (
                            <div className="relative flex justify-center group">
                                <div className="absolute w-72 h-72 bg-purple-400/20 blur-3xl rounded-full"></div>

                                <div className="relative bg-white/40 backdrop-blur-md p-4 rounded-2xl shadow-xl">
                                    <img
                                        src={data.thirdPara.image}
                                        alt={data.thirdPara.alt || "image"}
                                        className="h-72 object-contain drop-shadow-2xl"
                                    />

                                    <div className="absolute inset-0 rounded-2xl ring-0 group-hover:ring-4 ring-yellow-300/40 transition duration-300"></div>
                                </div>
                            </div>
                        )}

                    </div>
                </section>
            ) : null}
        </div>
    );
}