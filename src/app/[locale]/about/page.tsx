import { useTranslations } from 'next-intl';
import Image from 'next/image';

const page = () => {

    const t = useTranslations("companyIntro");
    const thome = useTranslations("home");

    return (
        <div>
            <div className='flex flex-col items-center gap-10 items-center'>
                <h1 className="sm:text-[48px] font-bold">{thome("newsTitle")}</h1>
                <div className='flex justify-evenly items-center gap-25 flex-col sm:flex-row'>
                    <aside className="flex flex-col items-start gap-5">
                        <h1 className="sm:text-[24px] font-[700] sm:w-[611px]">
                            {t("title")}
                        </h1>
                        <p className="sm:w-[611px] sm:text-[16px] font-[400]">
                            {t("paragraph1")}
                        </p>
                        <p className="sm:w-[611px] sm:text-[16px] font-[400]">
                            {t("paragraph2")}
                        </p>
                        <p className="sm:w-[611px] sm:text-[16px] font-[400]">
                            {t("paragraph3")}
                        </p>
                        <button className="mt-2 text-[#FFA900] font-semibold flex items-center gap-2 hover:underline">
                            {t("readMore")} <span className="text-lg">➤</span>
                        </button>
                    </aside>

                    <Image src='/image 19 (1).png' alt='image 19' width={651} height={404} />
                </div>
            </div>
            <div className='flex flex-col gap-10 mt-20'>
                <div className="flex justify-evenly gap-10 flex-col sm:flex-row">
                    <article className="w-[350px] rounded-[20px] overflow-hidden  dark:bg-[#1a1a1a] bg-white shadow-lg flex flex-col">
                        <div className="h-[220px] w-full bg-gray-100 flex items-center justify-center">
                            <Image
                                src="/image 19.png"
                                alt={thome("news1Title")}
                                className="object-cover"
                                width={394}
                                height={260}
                            />
                        </div>
                        <div className="p-6 flex flex-col gap-4">
                            <h1 className="text-xl font-bold  dark:text-white text-gray-900">{thome("news1Title")}</h1>
                            <p className="text-gray-600 text-sm">{thome("news1Text")}</p>
                            <button className="mt-2 text-[#FFA900] font-semibold flex items-center gap-2 hover:underline">
                                {thome("readMore")} <span className="text-lg">➤</span>
                            </button>
                        </div>
                    </article>

                    <article className="w-[350px] rounded-[20px] overflow-hidden  dark:bg-[#1a1a1a] bg-white shadow-lg flex flex-col">
                        <div className="h-[220px] w-full bg-gray-100 flex items-center justify-center">
                            <Image
                                src="/image 19.png"
                                alt={thome("news1Title")}
                                className="object-cover"
                                width={394}
                                height={260}
                            />
                        </div>
                        <div className="p-6 flex flex-col gap-4">
                            <h1 className="text-xl font-bold  dark:text-white text-gray-900">{thome("news1Title")}</h1>
                            <p className="text-gray-600 text-sm">{thome("news1Text")}</p>
                            <button className="mt-2 text-[#FFA900] font-semibold flex items-center gap-2 hover:underline">
                                {thome("readMore")} <span className="text-lg">➤</span>
                            </button>
                        </div>
                    </article>

                    <article className="w-[350px] rounded-[20px] overflow-hidden  dark:bg-[#1a1a1a] bg-white shadow-lg flex flex-col">
                        <div className="h-[220px] w-full bg-gray-100 flex items-center justify-center">
                            <Image
                                src="/image 19.png"
                                alt={thome("news1Title")}
                                className="object-cover"
                                width={394}
                                height={260}
                            />
                        </div>
                        <div className="p-6 flex flex-col gap-4">
                            <h1 className="text-xl font-bold  dark:text-white text-gray-900">{thome("news1Title")}</h1>
                            <p className="text-gray-600 text-sm">{thome("news1Text")}</p>
                            <button className="mt-2 text-[#FFA900] font-semibold flex items-center gap-2 hover:underline">
                                {thome("readMore")} <span className="text-lg">➤</span>
                            </button>
                        </div>
                    </article>
                </div>
                <div className="flex justify-evenly gap-10 flex-col sm:flex-row">
                    <article className="w-[350px] rounded-[20px] overflow-hidden  dark:bg-[#1a1a1a] bg-white shadow-lg flex flex-col">
                        <div className="h-[220px] w-full bg-gray-100 flex items-center justify-center">
                            <Image
                                src="/image 19.png"
                                alt={thome("news1Title")}
                                className="object-cover"
                                width={394}
                                height={260}
                            />
                        </div>
                        <div className="p-6 flex flex-col gap-4">
                            <h1 className="text-xl font-bold  dark:text-white text-gray-900">{thome("news1Title")}</h1>
                            <p className="text-gray-600 text-sm">{thome("news1Text")}</p>
                            <button className="mt-2 text-[#FFA900] font-semibold flex items-center gap-2 hover:underline">
                                {thome("readMore")} <span className="text-lg">➤</span>
                            </button>
                        </div>
                    </article>

                    <article className="w-[350px] rounded-[20px] overflow-hidden  dark:bg-[#1a1a1a] bg-white shadow-lg flex flex-col">
                        <div className="h-[220px] w-full bg-gray-100 flex items-center justify-center">
                            <Image
                                src="/image 19.png"
                                alt={thome("news1Title")}
                                className="object-cover"
                                width={394}
                                height={260}
                            />
                        </div>
                        <div className="p-6 flex flex-col gap-4">
                            <h1 className="text-xl font-bold  dark:text-white text-gray-900">{thome("news1Title")}</h1>
                            <p className="text-gray-600 text-sm">{thome("news1Text")}</p>
                            <button className="mt-2 text-[#FFA900] font-semibold flex items-center gap-2 hover:underline">
                                {thome("readMore")} <span className="text-lg">➤</span>
                            </button>
                        </div>
                    </article>

                    <article className="w-[350px] rounded-[20px] overflow-hidden  dark:bg-[#1a1a1a] bg-white shadow-lg flex flex-col">
                        <div className="h-[220px] w-full  bg-gray-100 flex items-center justify-center">
                            <Image
                                src="/image 19.png"
                                alt={thome("news1Title")}
                                className="object-cover"
                                width={394}
                                height={260}
                            />
                        </div>
                        <div className="p-6 flex flex-col gap-4">
                            <h1 className="text-xl font-bold  dark:text-white text-gray-900">{thome("news1Title")}</h1>
                            <p className="text-gray-600 text-sm">{thome("news1Text")}</p>
                            <button className="mt-2 text-[#FFA900] font-semibold flex items-center gap-2 hover:underline">
                                {thome("readMore")} <span className="text-lg">➤</span>
                            </button>
                        </div>
                    </article>
                </div>
            </div>
        </div>
    )
}

export default page