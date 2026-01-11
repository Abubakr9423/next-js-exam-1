import React from "react";
import { useTranslations } from "next-intl";

const Page = () => {
  const thome = useTranslations();

  return (
    <div>
      <div className="flex justify-evenly items-start p-10 flex-col sm:flex-row gap-5">
        <div className="flex flex-col gap-5">
          <h1 className="text-[48px] font-bold">{thome("title_main")}</h1>
          <div>
            <p className="sm:w-[900px] sm:text-[20px] sm:font-[500]">
              {thome("subtitle_position")}
            </p>
            <p className="sm:w-[900px] sm:text-[20px] font-[500]">
              {thome("subtitle_schedule")}
            </p>
          </div>

          <div className="flex flex-col gap-5">
            <h1 className="sm:text-[20px] font-[800]">{thome("company_title")}</h1>
            <p className="sm:w-[900px] sm:text-[20px] font-[500]">
              {thome("company_description")}
            </p>
            <p className="sm:w-[900px] sm:text-[20px] font-[500]">
              {thome("company_invite")}
            </p>
            <div className="flex flex-col gap-3">
              <p className="sm:w-[900px] sm:text-[20px] font-[500]">
                {thome("company_req1")}
              </p>
              <p className="sm:w-[900px] sm:text-[20px] font-[500]">
                {thome("company_req2")}
              </p>
              <p className="sm:w-[900px] sm:text-[20px] font-[500]">
                {thome("company_req3")}
              </p>
              <p className="sm:w-[900px] sm:text-[20px] font-[500]">
                {thome("company_req4")}
              </p>
              <p className="sm:w-[900px] sm:text-[20px] font-[500]">
                {thome("company_req5")}
              </p>
              <p className="sm:w-[900px] sm:text-[20px] font-[500]">
                {thome("company_req6")}
              </p>
              <p className="sm:w-[900px] sm:text-[20px] font-[500]">
                {thome("company_req7")}
              </p>
            </div>
          </div>

          {/* Candidate expectations */}
          <div className="flex flex-col gap-5">
            <h1 className="sm:text-[20px] font-[800]">{thome("candidate_title")}</h1>
            <div className="flex flex-col gap-3">
              <p className="sm:w-[900px] sm:text-[20px] font-[500]">
                {thome("candidate_req1")}
              </p>
              <p className="sm:w-[900px] sm:text-[20px] font-[500]">
                {thome("candidate_req2")}
              </p>
              <p className="sm:w-[900px] sm:text-[20px] font-[500]">
                {thome("candidate_req3")}
              </p>
              <p className="sm:w-[900px] sm:text-[20px] font-[500]">
                {thome("candidate_req4")}
              </p>
              <p className="sm:w-[900px] sm:text-[20px] font-[500]">
                {thome("candidate_req5")}
              </p>
              <p className="sm:w-[900px] sm:text-[20px] font-[500]">
                {thome("candidate_req6")}
              </p>
            </div>
          </div>

          {/* Important note */}
          <div className="flex flex-col gap-5">
            <h1 className="text-[20px] font-[800]">{thome("important_title")}</h1>
            <p className="sm:w-[900px] sm:text-[20px] font-[500]">
              {thome("important_note")}
            </p>
          </div>

          {/* Duties */}
          <div className="flex flex-col gap-5">
            <h1 className="text-[20px] font-[800]">{thome("duties_title")}</h1>
            <div className="flex flex-col gap-3">
              <p className="sm:w-[900px] sm:text-[20px] font-[500]">{thome("duty1")}</p>
              <p className="sm:w-[900px] sm:text-[20px] font-[500]">{thome("duty2")}</p>
              <p className="sm:w-[900px] sm:text-[20px] font-[500]">{thome("duty3")}</p>
              <p className="sm:w-[900px] sm:text-[20px] font-[500]">{thome("duty4")}</p>
              <p className="sm:w-[900px] sm:text-[20px] font-[500]">{thome("duty5")}</p>
              <p className="sm:w-[900px] sm:text-[20px] font-[500]">{thome("duty6")}</p>
              <p className="sm:w-[900px] sm:text-[20px] font-[500]">{thome("duty7")}</p>
              <p className="sm:w-[900px] sm:text-[20px] font-[500]">{thome("duty8")}</p>
              <p className="sm:w-[900px] sm:text-[20px] font-[500]">{thome("duty9")}</p>
            </div>
          </div>

          {/* Offers */}
          <div className="flex flex-col gap-5">
            <h1 className="sm:text-[20px] font-[800]">{thome("offer_title")}</h1>
            <div className="flex flex-col gap-3">
              <p className="sm:w-[900px] sm:text-[20px] font-[500]">{thome("offer1")}</p>
              <p className="sm:w-[900px] sm:text-[20px] font-[500]">{thome("offer2")}</p>
              <p className="sm:w-[900px] sm:text-[20px] font-[500]">{thome("offer3")}</p>
              <p className="sm:w-[900px] sm:text-[20px] font-[500]">{thome("offer4")}</p>
              <p className="sm:w-[900px] sm:text-[20px] font-[500]">{thome("offer5")}</p>
              <p className="sm:w-[900px] sm:text-[20px] font-[500]">{thome("offer6")}</p>
              <p className="sm:w-[900px] sm:text-[20px] font-[500]">{thome("offer7")}</p>
              <p className="sm:w-[900px] sm:text-[20px] font-[500]">{thome("offer8")}</p>
            </div>
            <p className="sm:w-[900px] sm:text-[20px] font-[500]">{thome("offer_footer")}</p>
          </div>
        </div>

        {/* Call to action */}
        <div className="sm:w-[360px] sm:h-[276px] rounded-[28px] p-[28px] border-[#E5E7EB] border-[2px] flex flex-col justify-evenly">
          <h1 className="sm:w-[304px] font-[700] sm:text-[24px]">{thome("cta_title")}</h1>
          <p className="sm:w-[304px] sm:text-[16px] font-[400]">{thome("cta_description")}</p>
          <button className="sm:w-[304px] sm:h-[52px] rounded-[100px] bg-[#FFA900] pt-[14px] pb-[14px] pr-[20px] pl-[20px] text-white">
            {thome("cta_button")}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Page;