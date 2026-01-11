"use client";

import { AnimatedThemeToggler } from "@/components/ui/animated-theme-toggler";
import Link from "next/link";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { Menu } from "lucide-react";
import { usePathname } from "next/navigation";

export const Navbar = () => {
    const t = useTranslations("home");
    const pathname = usePathname();

    const getLocalizedPath = (locale: any) => {
        const segments = pathname.split("/");
        segments[1] = locale;
        return segments.join("/") || "/";
    };

    return (
        <nav className="flex items-center justify-between px-6 py-4 bg-white dark:bg-[#1a1a1a] shadow-md">
            <div className="flex items-center gap-2">
                <Image src="/image 9.png" alt="logo" width={48} height={48} />
            </div>

            <div className="hidden md:flex gap-8 font-medium text-gray-800 dark:text-gray-200">
                <Link href="/about">{t("nav1")}</Link>
                <Link href="/about2">{t("nav2")}</Link>
                <Link href="/infrastructure">{t("nav3")}</Link>
                <Link href="/partners">{t("nav4")}</Link>
                <Link href="/supervayzer">{t("nav5")}</Link>
                <Link href="/vocation">{t("nav6")}</Link>
            </div>

            <div className="flex items-center gap-4">
                <div className="flex gap-2 text-sm text-gray-600 dark:text-gray-400">
                    <Link href={getLocalizedPath("ru")}>RU</Link>
                    <Link href={getLocalizedPath("en")}>EN</Link>
                    <Link href={getLocalizedPath("tj")}>TJ</Link>
                </div>

                <AnimatedThemeToggler />

                <button className="md:hidden p-2">
                    <Menu className="w-6 h-6 text-yellow-500 dark:text-yellow-400" />
                </button>
            </div>
        </nav>
    );
};