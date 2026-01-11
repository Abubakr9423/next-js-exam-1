import React from 'react'
import Image from 'next/image'
import { Facebook, Instagram } from 'lucide-react'
import { useTranslations } from 'next-intl';
import Link from 'next/link';

const Footer = () => {
    const t = useTranslations("home");

    return (
        <footer className="flex justify-evenly items-center gap-6 p-16 mt-20">
            <Image
                src="/Frame 1261154809.png"
                alt="Company Logo"
                width={226}
                height={39}
            />

            <div className="hidden md:flex gap-8 font-medium text-gray-800 dark:text-gray-200">
                <Link href="/about">{t("nav1")}</Link>
                <Link href="/coverage">{t("nav2")}</Link>
                <Link href="/infrastructure">{t("nav3")}</Link>
                <Link href="/partners">{t("nav4")}</Link>
                <Link href="/news">{t("nav5")}</Link>
                <Link href="/vacancies">{t("nav6")}</Link>
            </div>

            <div className="flex gap-4">
                <Instagram className="w-6 h-6 text-gray-600 hover:text-[#FFA900]" />
                <Facebook className="w-6 h-6 text-gray-600 hover:text-[#FFA900]" />
            </div>
        </footer>
    )
}

export default Footer