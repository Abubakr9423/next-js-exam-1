import AutoSwiper from '@/src/components/slider';
import { getTranslations } from 'next-intl/server';
import Image from 'next/image';
import Link from 'next/link';
interface PageProps {
  params: {
    locale: string;
  };
}

const Page = async ({ params }: PageProps) => {
  const { locale } = params;
  const t = await getTranslations('home', { locale });


  return (
    <div>
      <AutoSwiper />
      <div className='flex flex-col gap-5 justify-center items-center text-center'>
        <h1 className='sm:text-[48px] sm:font-[700] border-b-[10px] border-[#FFA900] m-auto'>{t('section1')}</h1>
        <p className='sm:w-[1320px] sm:text-[28px] sm:font-[600]'>{t("sectionp1")}</p>
      </div>
      <div className="flex flex-col md:flex-row justify-evenly items-center mt-10 gap-10">
        <aside className="flex flex-col gap-8 max-w-xl">
          <div className="flex flex-col gap-3">
            <h1 className="sm:text-[28px] sm:font-bold text-[#FFA900]">{t("valuesTitle")}</h1>
            <p className="sm:text-[18px] sm:font-semibold">{t("valuesText")}</p>
          </div>

          <div className="flex flex-col gap-5">
            <h1 className="sm:text-[28px] font-bold text-[#FFA900]">{t("goalsTitle")}</h1>

            <div className="flex gap-5 items-center">
              <Image src="/Frame 1261154794.png" alt="goal1" width={52} height={52} />
              <p className="sm:text-[20px] font-bold">{t("goal1")}</p>
            </div>

            <div className="flex gap-5 items-center">
              <Image src="/Frame 1261154794 (1).png" alt="goal2" width={52} height={52} />
              <p className="sm:text-[20px] font-bold">{t("goal2")}</p>
            </div>

            <div className="flex gap-5 items-center">
              <Image src="/Frame 1261154794 (2).png" alt="goal3" width={52} height={52} />
              <p className="sm:text-[20px] font-bold">{t("goal3")}</p>
            </div>
          </div>

          <p className="sm:text-[18px]  font-normal">{t("companyText")}</p>
        </aside>

        <Image src="/Frame 1261154876.png" alt="frame1" className='sm:w-[650px] sm:h-[624px]' width={350} height={324} />
      </div>
      <div className='flex gap-5 items-center justify-center mt-20 flex-col sm:flex-row'>
        <div className="flex flex-col lg:flex-row gap-10 items-start justify-center mt-20">
          <div className="flex flex-col gap-6">
            <div className="sm:w-[506px] sm:h-[173px] rounded-[28px] p-[32px] bg-[#F9FAFB] dark:bg-[#1a1a1a] flex items-center gap-6">
              <Image src="/Frame 1261154794 (3).png" alt="experience" width={72} height={72} />
              <div>
                <h1 className="sm:text-[40px] font-extrabold">{t("experienceYears")}</h1>
                <p className="sm:text-[20px] font-medium">{t("experienceText")}</p>
              </div>
            </div>

            <div className="flex gap-6">
              <div className="sm:w-[241px] sm:h-[261px] rounded-[28px] p-[32px] bg-[#F9FAFB]  dark:bg-[#1a1a1a] flex flex-col items-start justify-center gap-5">
                <Image src="/Frame 1261154794 (4).png" alt="employees" width={72} height={72} />
                <h1 className="text-[40px] font-extrabold">{t("employeesCount")}</h1>
                <p className="text-[20px] font-medium">{t("employeesText")}</p>
              </div>
              <div className="sm:w-[241px] sm:h-[261px] rounded-[28px] p-[32px] bg-[#F9FAFB]  dark:bg-[#1a1a1a] flex flex-col items-start justify-center gap-5">
                <Image src="/Frame 1261154794 (5).png" alt="delivery" width={72} height={72} />
                <h1 className="text-[40px] font-extrabold">{t("deliveryVolume")}</h1>
                <p className="text-[20px] font-medium">{t("deliveryText")}</p>
              </div>
            </div>
          </div>

          <div className="sm:w-[790px] sm:h-[458px] rounded-[28px] p-[40px] bg-[#F9FAFB]  dark:bg-[#1a1a1a] flex flex-col justify-between">
            <div>
              <h1 className="text-2xl font-bold mb-6 text-[#FFA900]">{t("mainOfficesTitle")}</h1>
              <div className="grid grid-cols-2 gap-8">
                <div className="bg-white  dark:bg-[#1a1a1a] shadow rounded-lg p-6">
                  <Image src="/Frame 1261154847.png" alt="office1" width={117} height={27} />
                  <h2 className="text-lg font-semibold">{t("office1Phone")}</h2>
                  <p className="text-gray-600">{t("office1Address")}</p>
                </div>
                <div className="bg-white  dark:bg-[#1a1a1a] shadow rounded-lg p-6">
                  <Image src="/Frame 1261154846.png" alt="office2" width={117} height={27} />
                  <h2 className="text-lg font-semibold">{t("office2Phone")}</h2>
                  <p className="text-gray-600">{t("office2Address")}</p>
                </div>
              </div>
            </div>

            <div>
              <h1 className="text-xl font-bold mb-4 text-[#FFA900]">{t("branchesTitle")}</h1>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <button className=" dark:bg-[#1a1a1a] bg-white shadow rounded-lg p-3">{t("branch1")}</button>
                <button className=" dark:bg-[#1a1a1a] bg-white shadow rounded-lg p-3">{t("branch2")}</button>
                <button className=" dark:bg-[#1a1a1a] bg-white shadow rounded-lg p-3">{t("branch3")}</button>
                <button className=" dark:bg-[#1a1a1a] bg-white shadow rounded-lg p-3 border-2 border-yellow-400 font-bold">
                  {t("branch4")}
                </button>
                <button className=" dark:bg-[#1a1a1a] bg-white shadow rounded-lg p-3">{t("branch5")}</button>
                <button className=" dark:bg-[#1a1a1a] bg-white shadow rounded-lg p-3">{t("branch6")}</button>
                <button className=" dark:bg-[#1a1a1a] bg-white shadow rounded-lg p-3">{t("branch7")}</button>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="flex flex-col gap-5 justify-center items-center text-center">
        <h1 className="sm:text-[48px] font-bold border-b-[10px] border-[#FFA900] m-auto">
          {t("coverageTitle")}
        </h1>
      </div>

      <div className="flex justify-evenly items-center mt-20 sm:flex-row flex-col items-center sm:items-start">
        <aside className="flex flex-col gap-8">
          <div className="flex flex-col gap-3">
            <h1 className="text-[40px] font-bold">{t("region1")}</h1>
            <div className="flex gap-5">
              <p className="text-[40px] font-medium border-r-2 border-[#E5E7EB] pr-5">
                {t("region1Akb")}
              </p>
              <p className="text-[40px] font-medium">{t("region1Okb")}</p>
            </div>
          </div>

          <div className="flex flex-col gap-3">
            <h1 className="text-[40px] font-bold">{t("region2")}</h1>
            <div className="flex gap-5">
              <p className="text-[40px] font-medium border-r-2 border-[#E5E7EB] pr-5">
                {t("region2Akb")}
              </p>
              <p className="text-[40px] font-medium">{t("region2Okb")}</p>
            </div>
          </div>
          <div className="flex flex-col gap-3">
            <h1 className="text-[40px] font-bold">{t("region3")}</h1>
            <div className="flex gap-5">
              <p className="text-[40px] font-medium border-r-2 border-[#E5E7EB] pr-5">
                {t("region3Akb")}
              </p>
              <p className="text-[40px] font-medium">{t("region3Okb")}</p>
            </div>
          </div>
        </aside>

        <Image
          src="/Group 2 (2).png"
          alt="coverage-map"
          width={589}
          height={450}
          className="rounded-lg"
        />
      </div>
      <div className="flex flex-col gap-5 justify-center items-center text-center">
        <h1 className="sm:text-[48px] font-bold border-b-[10px] border-[#FFA900] m-auto">
          {t("infrastructureTitle")}
        </h1>
      </div>

      <div className="flex flex-col justify-center items-center gap-5 mt-20">
        <div className="flex gap-5 items-center">
          <div className="sm:w-[617px] sm:h-[211px] rounded-[28px] p-[28px] bg-[#F5F5F5] dark:bg-[#1a1a1a] flex flex-col items-center justify-center gap-5">
            <Image src="/home.png" alt="warehouse" width={60} height={60} />
            <h1 className="sm:text-[36px] font-semibold">{t("warehouseArea")}</h1>
            <p className="sm:text-[20px] text-[#6B7280] font-normal">{t("warehouseText")}</p>
          </div>

          <div className="sm:w-[617px] sm:h-[211px] rounded-[28px] p-[28px] bg-[#F5F5F5] dark:bg-[#1a1a1a] flex flex-col items-center justify-center gap-5">
            <Image src="/truck.png" alt="fleet" width={60} height={60} />
            <h1 className="sm:text-[36px] font-semibold">{t("fleetCount")}</h1>
            <p className="sm:text-[20px] text-[#6B7280] font-normal">{t("fleetText")}</p>
          </div>
        </div>

        <div className="flex justify-evenly gap-5 sm:flex-row flex-col">
          <div className="bg-[#F5F5F5] dark:bg-[#1a1a1a] sm:w-[403px] sm:h-[127px] rounded-[28px] p-[28px] flex items-center justify-evenly">
            <div>
              <h1 className="text-[36px] font-extrabold">{t("clientsCount")}</h1>
              <p className="text-[20px] font-normal text-[#6B7280]">{t("clientsText")}</p>
            </div>
            <Image src="/people.png" alt="clients" width={52} height={52} />
          </div>

          <div className="bg-[#F5F5F5] dark:bg-[#1a1a1a] sm:w-[403px] sm:h-[127px] rounded-[28px] p-[28px] flex items-center justify-evenly">
            <div>
              <h1 className="text-[36px] font-extrabold">{t("contractsCount")}</h1>
              <p className="text-[20px] font-normal text-[#6B7280]">{t("contractsText")}</p>
            </div>
            <Image src="/map.png" alt="contracts" width={52} height={52} />
          </div>

          <div className="bg-[#F5F5F5] dark:bg-[#1a1a1a] sm:w-[403px] sm:h-[127px] rounded-[28px] p-[28px] flex items-center justify-evenly">
            <div>
              <h1 className="text-[36px] font-extrabold">{t("citiesCount")}</h1>
              <p className="text-[20px] font-normal text-[#6B7280]">{t("citiesText")}</p>
            </div>
            <Image src="/fa-solid_hands-helping.png" alt="cities" width={52} height={52} />
          </div>
        </div>
      </div>
      <div className="sm:w-[1400px] w-[350px] gap-10 sm:h-[434px] text-white text-center flex flex-col items-center justify-evenly p-[40px] bg-[#111827] rounded-[28px] m-auto mt-30 sm:gap-0">
        <h1 className="sm:text-[48px] font-bold">{t("partnersTitle")}</h1>
        <p className="sm:w-[828px] sm:text-[20px] font-normal">{t("partnersText")}</p>

        <div className="flex gap-5 sm:flex-row flex-col">
          <Image src="/Frame 1261154819.png" alt="partner1" width={222} height={98} />
          <Image src="/Frame 1261154821.png" alt="partner2" width={222} height={98} />
          <Image src="/Frame 1261154822.png" alt="partner3" width={222} height={98} />
          <Image src="/Frame 1261154823.png" alt="partner4" width={222} height={98} />
          <Image src="/image 16 (1).png" alt="partner5" width={222} height={98} />
        </div>
      </div>
      <div className="flex flex-col gap-10 items-center mt-20">
        <h1 className="text-[48px] font-bold">{t("newsTitle")}</h1>

        <div className="flex justify-evenly gap-10 flex-col sm:flex-row">
          <article className="w-[350px] rounded-[20px] overflow-hidden dark:bg-[#1a1a1a] bg-white shadow-lg flex flex-col">
            <div className="h-[220px] w-full bg-gray-100  flex items-center justify-center">
              <Image
                src="/image 19.png"
                alt={t("news1Title")}
                className="object-cover"
                width={394}
                height={260}
              />
            </div>
            <div className="p-6 flex flex-col gap-4">
              <h1 className="text-xl font-bold dark:text-white text-gray-900">{t("news1Title")}</h1>
              <p className="text-gray-600 text-sm">{t("news1Text")}</p>
              <button className="mt-2 text-[#FFA900] font-semibold flex items-center gap-2 hover:underline">
                {t("readMore")} <span className="text-lg">➤</span>
              </button>
            </div>
          </article>

          <article className="w-[350px] rounded-[20px] overflow-hidden  dark:bg-[#1a1a1a] bg-white shadow-lg flex flex-col">
            <div className="h-[220px] w-full bg-gray-100 flex items-center justify-center">
              <Image
                src="/image 19.png"
                alt={t("news1Title")}
                className="object-cover"
                width={394}
                height={260}
              />
            </div>
            <div className="p-6 flex flex-col gap-4">
              <h1 className="text-xl font-bold dark:text-white text-gray-900">{t("news1Title")}</h1>
              <p className="text-gray-600 text-sm">{t("news1Text")}</p>
              <button className="mt-2 text-[#FFA900] font-semibold flex items-center gap-2 hover:underline">
                {t("readMore")} <span className="text-lg">➤</span>
              </button>
            </div>
          </article>

          <article className="w-[350px] rounded-[20px] overflow-hidden  dark:bg-[#1a1a1a] bg-white shadow-lg flex flex-col">
            <div className="h-[220px] w-full bg-gray-100 flex items-center justify-center">
              <Image
                src="/image 19.png"
                alt={t("news1Title")}
                className="object-cover"
                width={394}
                height={260}
              />
            </div>
            <div className="p-6 flex flex-col gap-4">
              <h1 className="text-xl font-bold dark:text-white text-gray-900">{t("news1Title")}</h1>
              <p className="text-gray-600 text-sm">{t("news1Text")}</p>
              <button className="mt-2 text-[#FFA900] font-semibold flex items-center gap-2 hover:underline">
                {t("readMore")} <span className="text-lg">➤</span>
              </button>
            </div>
          </article>
        </div>

        <Link
          href="/partners"
          className="bg-yellow-500 hover:bg-yellow-600 w-[177px] h-[52px] flex items-center justify-center rounded-[100px] text-black font-semibold"
        >
          {t("newsButton")}
        </Link>
      </div>
      <div className="flex flex-col items-center gap-10 mt-20">
        <h1 className="text-[48px] font-bold">{t("vacanciesTitle")}</h1>

        <div className="flex gap-20 flex-wrap justify-center">
          <article className="w-[400px] rounded-[20px]  dark:bg-[#1a1a1a] bg-white shadow-lg p-6 flex flex-col gap-4">
            <div className="flex justify-between items-center border-b border-gray-200 pb-3">
              <h1 className="text-lg font-semibold  text-white bg-[#1F2937] px-2 py-1 rounded-[8px]">
                {t("vacancy1Exp")}
              </h1>
              <p className="text-gray-600 ">{t("vacancy1City")}</p>
            </div>
            <h1 className="text-2xl font-bold text-[#111827]  dark:text-white">{t("vacancy1Title")}</h1>
            <p className="text-gray-700 text-sm leading-relaxed">{t("vacancy1Text")}</p>
            <button className="mt-2 text-[#FFA900] font-semibold flex items-center gap-2 hover:underline self-start">
              {t("readMore")} <span className="text-lg">➤</span>
            </button>
          </article>

          <article className="w-[400px] rounded-[20px]  dark:bg-[#1a1a1a] bg-white shadow-lg p-6 flex flex-col gap-4">
            <div className="flex justify-between items-center border-b border-gray-200 pb-3">
              <h1 className="text-lg font-semibold text-white bg-[#1F2937] px-2 py-1 rounded-[8px]">
                {t("vacancy2Exp")}
              </h1>
              <p className="text-gray-600">{t("vacancy2City")}</p>
            </div>
            <h1 className="text-2xl font-bold text-[#111827]  dark:text-white">{t("vacancy1Title")}</h1>
            <p className="text-gray-700 text-sm leading-relaxed">{t("vacancy2Text")}</p>
            <button className="mt-2 text-[#FFA900] font-semibold flex items-center gap-2 hover:underline self-start">
              {t("readMore")} <span className="text-lg">➤</span>
            </button>
          </article>

          <article className="w-[400px] rounded-[20px]  dark:bg-[#1a1a1a] bg-white shadow-lg p-6 flex flex-col gap-4">
            <div className="flex justify-between items-center border-b border-gray-200 pb-3">
              <h1 className="text-lg font-semibold text-white bg-[#1F2937] px-2 py-1 rounded-[8px]">
                {t("vacancy3Exp")}
              </h1>
              <p className="text-gray-600">{t("vacancy3City")}</p>
            </div>
            <h1 className="text-2xl font-bold text-[#111827]  dark:text-white">{t("vacancy1Title")}</h1>
            <p className="text-gray-700 text-sm leading-relaxed">{t("vacancy3Text")}</p>
            <button className="mt-2 text-[#FFA900] font-semibold flex items-center gap-2 hover:underline self-start">
              {t("readMore")} <span className="text-lg">➤</span>
            </button>
          </article>
        </div>

        <Link
          href="/partners"
          className="bg-yellow-500 hover:bg-yellow-600 w-[177px] h-[52px] flex items-center justify-center rounded-[100px] text-black font-semibold"
        >
          {t("vacancyButton")}
        </Link>
      </div>
      <div>

      </div>
      <div className="w-full flex flex-col lg:flex-row gap-10 mt-20">
        <div className="flex-1  dark:bg-[#1a1a1a]  bg-white shadow-lg rounded-[20px] p-8 flex flex-col gap-6">
          <h1 className="text-[32px] font-bold text-[#111827]  dark:text-white">Стать партнёром</h1>

          <input
            type="text"
            placeholder="Имя фамилия"
            className="w-full border border-gray-300 rounded-[12px] p-3 focus:outline-none focus:ring-2 focus:ring-[#FFA900]"
          />
          <input
            type="text"
            placeholder="Название компании"
            className="w-full border border-gray-300 rounded-[12px] p-3 focus:outline-none focus:ring-2 focus:ring-[#FFA900]"
          />
          <input
            type="email"
            placeholder="Email"
            className="w-full border border-gray-300 rounded-[12px] p-3 focus:outline-none focus:ring-2 focus:ring-[#FFA900]"
          />
          <input
            type="tel"
            placeholder="Телефон"
            className="w-full border border-gray-300 rounded-[12px] p-3 focus:outline-none focus:ring-2 focus:ring-[#FFA900]"
          />

          <div className="flex flex-col gap-2">
            <button className="bg-[#FFA900] text-white font-semibold rounded-[12px] p-3 hover:bg-[#e69900]">
              Загрузить предложение
            </button>
            <p className="text-sm text-gray-500">Размер файла не более 5 МБ</p>
          </div>

          <button className="bg-[#111827] hover:bg-[#1f2937] text-white font-semibold rounded-[12px] p-3">
            Отправить
          </button>
        </div>

        <div className="flex-1 flex flex-col gap-6">
          <div className="w-full h-[300px] rounded-[20px] overflow-hidden shadow">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3037.578... (replace with your location embed)"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>

          <div className="bg-white shadow  dark:bg-[#1a1a1a] rounded-[20px] p-6 flex flex-col gap-2">
            <p className="text-gray-700">
              <span className="font-semibold">Email:</span> contact@company.com
            </p>
            <p className="text-gray-700">
              <span className="font-semibold">Телефон:</span> +992 88 888 0101
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Page;