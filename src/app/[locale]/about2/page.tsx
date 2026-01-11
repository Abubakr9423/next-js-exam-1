import { useTranslations } from 'next-intl';
import Image from 'next/image';

const page = () => {
    const thome = useTranslations("home");

    return (
        <div>
            <div className='flex flex-col justify-center m-auto sm:w-[1278px] gap-5'>
                <Image src='/image 19 (2).png' alt='image' width={1320} height={550} />
                <h1 className="sm:text-[48px] font-bold">{thome("nov1")}</h1>
                <div className='flex flex-col gap-4'>
                    <h1 className='sm:text-[28px] font-[700]'>{thome("novt1")}</h1>
                    <p className='sm:w-[1278px] sm:text-[20px] font-[500]'>{thome("novp1")}</p>
                    <p className='sm:w-[1278px] sm:text-[20px] font-[700]'>{thome("novp2")}</p>
                    <p className='sm:w-[1278px] sm:text-[20px] font-[500]'>{thome("novp3")}</p>
                </div>
                <div className='flex flex-col gap-4'>
                    <h1 className='sm:text-[28px] font-[700]'>{thome("novt2")}</h1>
                    <p className='sm:w-[1278px] sm:text-[20px] font-[500]'>{thome("novp4")}</p>
                </div>
                <div className='flex flex-col gap-4'>
                    <h1 className='text-[28px] font-[700]'>{thome("novt3")}</h1>
                    <p className='sm:text-[20px] font-[700]'>{thome("novp5")}</p>
                    <p className='sm:text-[20px] font-[700]'>{thome("novp6")}</p>
                    <p className='sm:text-[20px] font-[700]'>{thome("novp7")}</p>
                </div>
                <p className='sm:w-[1278px] sm:text-[20px] font-[500]'>{thome("novp8")}</p>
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
                </div>
            </div>
        </div>
    )
}

export default page