"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";
import Image from "next/image";
import Link from "next/link";
import { useTranslations } from "next-intl";

export default function AutoSwiper() {
    const t = useTranslations("banner");

    return (
        <Swiper
            modules={[Autoplay]}
            spaceBetween={0}
            slidesPerView={1}
            autoplay={{ delay: 4000, disableOnInteraction: false }}
            loop
            // ✅ Adaptive container
            className="w-full max-w-[1400px] rounded-[28px] h-[280px] sm:h-[400px] md:h-[500px] lg:h-[600px]"
        >
            <SwiperSlide>
                <Slide
                    image={t("slide1.image")}
                    alt={t("slide1.alt")}
                    title={t("slide1.title")}
                    subtitle={t("slide1.subtitle")}
                    primary={t("slide1.buttons.primary")}
                    secondary={t("slide1.buttons.secondary")}
                    totalClients={t("slide1.stats.totalClients")}
                    totalClientsText={t("slide1.stats.totalClientsText")}
                    activeClients={t("slide1.stats.activeClients")}
                    activeClientsText={t("slide1.stats.activeClientsText")}
                />
            </SwiperSlide>

            <SwiperSlide>
                <Slide
                    image={t("slide2.image")}
                    alt={t("slide2.alt")}
                    title={t("slide2.title")}
                    subtitle={t("slide2.subtitle")}
                    primary={t("slide2.buttons.primary")}
                    secondary={t("slide2.buttons.secondary")}
                    totalClients={t("slide2.stats.totalClients")}
                    totalClientsText={t("slide2.stats.totalClientsText")}
                    activeClients={t("slide2.stats.activeClients")}
                    activeClientsText={t("slide2.stats.activeClientsText")}
                />
            </SwiperSlide>

            <SwiperSlide>
                <Slide
                    image={t("slide3.image")}
                    alt={t("slide3.alt")}
                    title={t("slide3.title")}
                    subtitle={t("slide3.subtitle")}
                    primary={t("slide3.buttons.primary")}
                    secondary={t("slide3.buttons.secondary")}
                    totalClients={t("slide3.stats.totalClients")}
                    totalClientsText={t("slide3.stats.totalClientsText")}
                    activeClients={t("slide3.stats.activeClients")}
                    activeClientsText={t("slide3.stats.activeClientsText")}
                />
            </SwiperSlide>
        </Swiper>
    );
}

function Slide({
    image,
    alt,
    title,
    subtitle,
    primary,
    secondary,
    totalClients,
    totalClientsText,
    activeClients,
    activeClientsText,
}: any) {
    return (
        <div className="relative w-full h-full flex">
            <Image src={image} alt={alt} fill className="object-cover" />
            <div className="absolute inset-0 flex flex-col items-center justify-center px-6 sm:px-12 text-white bg-black/40 animate-fadeIn">
                <h1 className="text-xl sm:text-2xl md:text-4xl font-bold mb-4">
                    {title}
                </h1>
                <p className="text-sm sm:text-base md:text-lg mb-6 max-w-xl text-center">
                    {subtitle}
                </p>

                <div className="flex flex-col sm:flex-row gap-4 mb-8">
                    <Link
                        href="/partners"
                        className="bg-yellow-500 hover:bg-yellow-600 w-[150px] sm:w-[177px] h-[48px] sm:h-[52px] flex items-center justify-center rounded-[100px] text-black font-semibold transition transform hover:scale-105 active:scale-95"
                    >
                        {primary}
                    </Link>
                    <Link
                        href="/contact"
                        className="bg-transparent border-[2px] text-[14px] sm:text-[15px] border-yellow-500 text-yellow-500 w-[150px] sm:w-[177px] h-[48px] sm:h-[52px] flex items-center justify-center rounded-[100px] font-semibold transition transform hover:scale-105 active:scale-95"
                    >
                        {secondary}
                    </Link>
                </div>

                <div className="flex flex-col sm:flex-row gap-8 sm:gap-12 text-xs sm:text-sm text-center">
                    <div>
                        <p className="text-lg sm:text-2xl font-bold">{totalClients}</p>
                        <p>{totalClientsText}</p>
                    </div>
                    <div>
                        <p className="text-lg sm:text-2xl font-bold">{activeClients}</p>
                        <p>{activeClientsText}</p>
                    </div>
                </div>
            </div>
        </div>
    );
}