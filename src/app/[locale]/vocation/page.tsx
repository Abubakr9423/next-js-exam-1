"use client";

import { Search } from "lucide-react";
import axios from "axios";
import { useState, useEffect } from "react";

interface Region {
    id: string | number;
    name: string;
    count: number | null;
    checked?: boolean;
}

interface Category {
    id: string | number;
    name: string;
    count: number | null;
    checked?: boolean;
}

interface Vacancy {
    id: string | number;
    title: string;
    description: string;
    region: string;
    category: string;
    experience: string;
}

const regionsapi = "http://localhost:3000/regions";
const categoriesapi = "http://localhost:3000/categories";
const dataapi = "http://localhost:3000/vacancies";

const Page = () => {
    const [regions, setregions] = useState<Region[]>([]);
    const [categories, setcategories] = useState<Category[]>([]);
    const [data, setdata] = useState<Vacancy[]>([]);

    const [selectedRegions, setSelectedRegions] = useState<string[]>([]);
    const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
    const [searchTerm, setSearchTerm] = useState<string>("");

    async function getreg() {
        try {
            const { data } = await axios.get<Region[]>(regionsapi);
            setregions(data);
        } catch (error) {
            console.error(error);
        }
    }

    async function getcat() {
        try {
            const { data } = await axios.get<Category[]>(categoriesapi);
            setcategories(data);
        } catch (error) {
            console.error(error);
        }
    }

    async function getvac() {
        try {
            const { data } = await axios.get<Vacancy[]>(dataapi);
            setdata(data);
        } catch (error) {
            console.error(error);
        }
    }

    useEffect(() => {
        getreg();
        getcat();
        getvac();
    }, []);

    function toggleRegion(regionName: string) {
        setSelectedRegions((prev) =>
            prev.includes(regionName)
                ? prev.filter((r) => r !== regionName)
                : [...prev, regionName]
        );
    }

    function toggleCategory(categoryName: string) {
        setSelectedCategories((prev) =>
            prev.includes(categoryName)
                ? prev.filter((c) => c !== categoryName)
                : [...prev, categoryName]
        );
    }

    const filteredVacancies = data.filter((vacancy) => {
        const matchRegion =
            selectedRegions.length === 0 || selectedRegions.includes(vacancy.region);

        const matchCategory =
            selectedCategories.length === 0 ||
            selectedCategories.includes(vacancy.category);

        const matchSearch =
            vacancy.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
            vacancy.description.toLowerCase().includes(searchTerm.toLowerCase());

        return matchRegion && matchCategory && matchSearch;
    });

    return (
        <div className="flex justify-evenly flex-col sm:flex-row">
            <div>
                <div className="w-[340px] mt-6 font-sans">
                    <h1 className="text-xl font-semibold mb-4">Регионы</h1>
                    <div className="flex flex-col divide-y divide-gray-200 border border-gray-300 rounded-md">
                        {regions.map((region) => (
                            <label
                                key={region.id}
                                className="flex items-center justify-between px-3 py-2 cursor-pointer hover:bg-gray-50"
                            >
                                <div className="flex items-center gap-2">
                                    <input
                                        type="checkbox"
                                        checked={selectedRegions.includes(region.name)}
                                        onChange={() => toggleRegion(region.name)}
                                        className="h-4 w-4 accent-blue-600"
                                    />
                                    <span>{region.name}</span>
                                </div>
                                {region.count !== null && (
                                    <span className="text-gray-600 font-medium">
                                        {region.count}
                                    </span>
                                )}
                            </label>
                        ))}
                    </div>
                </div>

                <div className="w-[340px] mt-6 font-sans">
                    <h1 className="text-xl font-semibold mb-4">Категории</h1>
                    <div className="flex flex-col divide-y divide-gray-200 border border-gray-300 rounded-md">
                        {categories.map((category) => (
                            <label
                                key={category.id}
                                className="flex items-center justify-between px-3 py-2 cursor-pointer hover:bg-gray-50"
                            >
                                <div className="flex items-center gap-2">
                                    <input
                                        type="checkbox"
                                        checked={selectedCategories.includes(category.name)}
                                        onChange={() => toggleCategory(category.name)}
                                        className="h-4 w-4 accent-blue-600"
                                    />
                                    <span>{category.name}</span>
                                </div>
                                {category.count !== null && (
                                    <span className="text-gray-600 font-medium">
                                        {category.count}
                                    </span>
                                )}
                            </label>
                        ))}
                    </div>
                </div>
            </div>

            <div className="flex flex-col gap-5">
                <h1 className="text-[48px] font-bold">Вакансии</h1>
                <div className="flex gap-5 items-center">
                    <input
                        type="search"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="sm:w-[780px] sm:h-[56px] rounded-[100px] dark:bg-[#1a1a1a] bg-[#F4F4F5] p-5"
                        placeholder="Введите вакансию"
                    />
                    <button className="sm:w-[80px] sm:h-[56px] rounded-[30px] pt-[16px] pb-[16px] pl-[24px] pr-[24px] bg-[#FFA900] text-white">
                        <Search />
                    </button>
                </div>

                <div>
                    {filteredVacancies.map((e) => (
                        <div key={e.id} className="flex flex-col gap-5">
                            <div className="sm:w-[880px] sm:h-[254px] rounded-[28px] border-[2px] border-[#E5E7EB]">
                                <div className="flex justify-between p-5">
                                    <h1 className="bg-[#1F2937] sm:w-[122px] sm:h-[28px] rounded-[8px] pt-[4px] pb-[4px] pr-[8px] pl-[8px] text-white text-center">
                                        {e.experience}
                                    </h1>
                                    <p>{e.region}</p>
                                </div>
                                <div className="p-5 flex-col gap-2 flex">
                                    <h1 className="sm:w-[824px] sm:text-[24px] font-[700]">
                                        {e.title}
                                    </h1>
                                    <p className="sm:w-[824px] sm:text-[16px] font-[400]">
                                        {e.description}
                                    </p>
                                    <div className="flex gap-5">
                                        <button className="sm:w-[145px] sm:h-[52px] rounded-[100px] pt-[14px] pb-[14px] pr-[20px] pl-[20px] bg-[#FFA900] text-white">
                                            Подробнее
                                        </button>
                                        <button className="sm:w-[145px] sm:h-[52px] rounded-[100px] pt-[14px] pb-[14px] pr-[20px] pl-[20px] bg-transparent border-[2px] border-[#FFA900] text-[#FFA900] text-[15px]">
                                            Подать заявку
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Page;