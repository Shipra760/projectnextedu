"use client";
import React, { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";

export default function ProgramPage({ data }) {
    const [open, setOpen] = useState(false);
    const [selected, setSelected] = useState(null);

    //     const [selectedId, setSelectedId] = useState(null);
    // const [open, setOpen] = useState(false);

    // const selected = cards.find(
    //   item => item.id === selectedId
    // );

    console.log(selected);
    console.log(selected?.desc);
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
                            <div className="mt-4 text-gray-600">
                                {data.infoTitle.map((item, i) => (
                                    <div key={i} className="mb-4">
                                        <h4 className="text-xl font-semibold mb-1">{item.title}</h4>
                                        <p>{item.description}</p>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="mt-4 text-gray-600">
                            {data.infoTitle.map((item, i) => (
                                <div key={i} className="mb-4">
                                    <h4 className="text-xl font-semibold mb-1">{item.title}</h4>
                                    <p>{item.description}</p>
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
                                    <div
                                        dangerouslySetInnerHTML={{
                                            __html: data.secondParanextleft.content
                                        }}
                                    />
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
                                        __html: data.secondParanextright.content || "",
                                    }}
                                />
                            </div>
                        )}
                    </div>
                </section>
            )}
        </div>
    );
}
