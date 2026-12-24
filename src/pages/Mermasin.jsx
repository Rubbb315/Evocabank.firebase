import { useEffect, useState } from "react";
import { db } from "../firebase";
import { doc, getDoc } from "firebase/firestore";
import { Link } from "react-router-dom";

function Mermasin() {
    const [page, setPage] = useState(null);
    useEffect(() => {
        async function getPage() {
            const docRef = doc(db, "pages", "mermasin");
            const docSnap = await getDoc(docRef);
            if (docSnap.exists()) {
                setPage(docSnap.data());
            }
        }
        getPage();
    }, []);

    if (!page) {
        return <h1>Loading...</h1>;
    }
    
    return (
        <>
            <header className="flex flex-col xl:flex-row justify-evenly items-center gap-[15px] xl:gap-0 w-full pt-[10px] px-[15px]">
                <div className="flex flex-wrap justify-center gap-[12px] sm:gap-[20px] lg:gap-[30px] font-bold text-[12px] sm:text-[14px] lg:text-[16px]">
                    <Link className="transition duration-[0.5s] hover:text-gray-300" to="/">
                        {page.titleAnhat}
                    </Link>
                    <Link className="transition duration-[0.5s] hover:text-gray-300" to="/Biznes">
                        {page.titleBiznes}
                    </Link>
                    <Link className="transition duration-[0.5s] hover:text-gray-300" to="/Akntartayinvcharum">
                        {page.titleAV}
                    </Link>
                    <Link className="transition duration-[0.5s] hover:text-gray-300" to="/Mermasin">
                        {page.titleMermasin}
                    </Link>
                    <Link className="transition duration-[0.5s] hover:text-gray-300" to="/Norutyunner">
                        {page.titleNorutyunner}
                    </Link>
                    <p className="transition duration-[0.5s] hover:text-gray-300">{page.titleBlog}</p>
                    <p className="transition duration-[0.5s] hover:text-gray-300">{page.titleKariera}</p>
                </div>
                <div className="flex flex-wrap justify-center gap-[15px] sm:gap-[30px]">
                    <select className="max-w-full">
                        <option value="">
                            {page.selectAH}
                        </option>
                        <option value="">
                            {page.optionVarkavorum}
                        </option>
                        <option value="">
                            {page.optionUrish}
                        </option>
                        <option value="">
                            {page.optionUrish2}
                        </option>
                    </select>
                    <select className="max-w-full">
                        <option value="">
                            {page.selectHK}
                        </option>
                    </select>
                </div>
            </header>
            <br />
            <section className="flex flex-col xl:flex-row w-full justify-evenly gap-[20px] xl:gap-0 items-center px-[15px]">
                <div>
                    <Link to="/">
                        <img className="max-w-[180px] sm:max-w-[220px] xl:max-w-none" src={page.imgevoca} alt="" />
                    </Link>
                </div>
                <div className="text-[14px] sm:text-[16px] lg:text-[18px] xl:text-[20px] font-bold flex flex-wrap justify-center gap-[12px] sm:gap-[20px]">
                    <p>{page.titleVarker}</p>
                    <p>{page.titleQarter}</p>
                    <p>{page.titleAvandner}</p>
                    <p>{page.titleHashivner}</p>
                    <p>{page.titlePoxancumner}</p>
                    <p>{page.titleArjetxter}</p>
                    <p>{page.titleEvocaSALARY}</p>
                    <p>{page.titleEvocaTOUCH}</p>
                </div>
                <div>
                    <button className="bg-[#6400dc] text-white p-[10px] rounded-[30px] w-[130px] font-bold">
                        {page.btnEvocaONLINE}
                    </button>
                </div>
            </section>
            <br />
            <main>
                <div className="flex flex-wrap justify-center items-center gap-[15px] lg:gap-[20px] w-full bg-[#6400cd] min-h-[10vh] py-[15px] px-[10px]">
                    <p className="text-white font-bold text-center">{page.titleyndhanur}</p>
                    <p className="text-white font-bold text-center">{page.titlekarucvacq}</p>
                    <div className="flex items-center justify-center min-w-[120px] h-[10vh] bg-[rgba(70,0,154,0.8)]">
                        <p className="text-white font-bold text-center">{page.titlebajneterer}</p>
                    </div>
                    <p className="text-white font-bold text-center">{page.titlexek}</p>
                    <p className="text-white font-bold text-center">{page.titlegorcynker}</p>
                    <p className="text-white font-bold text-center">{page.titlemrcanakner}</p>
                    <p className="text-white font-bold text-center">{page.titlecsr}</p>
                    <p className="text-white font-bold text-center">{page.titleefx}</p>
                </div>
                <br />
                <div className="flex flex-wrap gap-[10px] pl-[5%] sm:pl-[8%] lg:pl-[13%] text-[12px] sm:text-[14px]">
                    <Link to="/">
                        <i className="fa fa-home text-gray-400"></i>
                    </Link>
                    <p className="text-gray-400">{">"}</p>
                    <p>Մեր մասին</p>
                    <p className="text-gray-400">{">"}</p>
                    <p>Evoca-ի մասին</p>
                    <p className="text-gray-400">{">"}</p>
                    <p>Բաժնետերեր</p>
                </div>
                <br /><br />
                <div className="px-[5%] sm:px-[8%] lg:pl-[13%]">
                    <h1 className="text-[28px] sm:text-[34px] lg:text-[40px] font-bold">
                        {page.h1bajneterer}
                    </h1>
                </div>
                <br /><br />
                <div className="flex flex-col md:flex-row w-full justify-center items-center gap-[20px] px-[15px] sm:px-[30px]">
                    <img className="w-[70%] sm:w-[50%] md:w-[30%] lg:w-[20%] max-w-[400px]" src={page.imgMareta} alt="" />
                    <div className="flex flex-col gap-[15px] w-full md:w-auto md:max-w-[60%]">
                        <h1 className="text-[21px] sm:text-[25px] text-[#6400cd] font-bold hover:underline">
                            {page.h1Mareta}
                        </h1>
                        <p className="whitespace-pre-line font-bold text-[16px] sm:text-[18px] lg:text-[20px] text-gray-800">
                            {page.titleMareta}
                        </p>
                        <p className="text-[16px] sm:text-[18px] lg:text-[20px]">
                            {page.titlenshum}
                        </p>
                    </div>
                </div>
                <br /><br />
                <div className="flex flex-col gap-[20px]">
                    <div className="flex flex-col gap-[20px] justify-center items-center w-full px-[15px]">
                        <h2 className="text-[24px] sm:text-[30px] font-bold text-center">
                            {page.titleat}
                        </h2>
                        <div className="flex flex-col gap-[20px] rounded-[10px] border border-[#6400cd] w-full sm:w-[85%] lg:w-[70%] py-[15px]">
                            <h3 className="text-[18px] sm:text-[20px] font-bold px-[5%]">
                                {page.titleushadrutyun}
                            </h3>
                            <div className="flex flex-col gap-[20px] sm:gap-[30px] pl-[5%] sm:pl-[10%] pr-[15px]">
                                <div className="flex gap-[15px] sm:gap-[20px] items-start">
                                    <div className="bg-[#6400cd] min-h-[15px] w-[15px] shrink-0 rounded-[30px]"></div>
                                    <p className="whitespace-pre-line text-[14px] sm:text-[17px]">{page.klor1}</p>
                                </div>
                                <div className="flex gap-[15px] sm:gap-[20px] items-start">
                                    <div className="bg-[#6400cd] min-h-[15px] w-[15px] shrink-0 rounded-[30px]"></div>
                                    <p className="whitespace-pre-line text-[14px] sm:text-[17px]">{page.klor2}</p>
                                </div>
                                <div className="flex gap-[15px] sm:gap-[20px] items-start">
                                    <div className="bg-[#6400cd] min-h-[15px] w-[15px] shrink-0 rounded-[30px]"></div>
                                    <p className="whitespace-pre-line text-[14px] sm:text-[17px]">{page.klor3}</p>
                                </div>
                                <div className="flex gap-[15px] sm:gap-[20px] items-start">
                                    <div className="bg-[#6400cd] min-h-[15px] w-[15px] shrink-0 rounded-[30px]"></div>
                                    <p className="whitespace-pre-line text-[14px] sm:text-[17px]">{page.klor4}</p>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="flex flex-col gap-[20px] justify-center w-full items-center px-[15px]">
                        <div className="font-bold bg-white w-full sm:w-[85%] lg:w-[70%] p-[10px] text-gray-500 border border-gray-500 text-center rounded-[20px]">
                            {page.titletexekatvutyun}
                        </div>
                        <div className="font-bold bg-white w-full sm:w-[85%] lg:w-[70%] p-[10px] text-gray-500 border border-gray-500 text-center rounded-[20px]">
                            {page.titletexekatvutyun2}
                        </div>
                    </div>
                </div>
                <br /><br />
                <div className="flex flex-col gap-[20px] w-full justify-center items-center px-[15px]">
                    <div>
                        <h1 className="font-bold text-[24px] sm:text-[30px] text-center">
                            {page.titlepastatxter}
                        </h1>
                    </div>
                    <div className="flex flex-col gap-[20px] items-center w-full">
                        <p className="bg-gray-300 p-[15px] rounded-[20px] w-full sm:w-[80%] lg:w-[60vw] font-bold">
                            {page.titlebankayinrext}
                        </p>
                        <p className="bg-gray-300 p-[15px] rounded-[20px] w-full sm:w-[80%] lg:w-[60vw] font-bold">
                            {page.titlebankigrancum}
                        </p>
                        <p className="bg-gray-300 p-[15px] rounded-[20px] w-full sm:w-[80%] lg:w-[60vw] font-bold">
                            {page.titlekonstand}
                        </p>
                    </div>
                </div>
            </main>
            <br /><br />
            <footer className="flex flex-col sm:flex-row flex-wrap justify-evenly items-start sm:items-center gap-[35px] sm:gap-[25px] bg-white w-full min-h-[60vh] py-[35px] px-[20px] sm:px-[30px] lg:px-[50px]">
                <div className="flex flex-col gap-[30px] w-full sm:w-[45%] lg:w-auto">
                    <img className="w-[150px]" src={page.imgevocabank} alt="" />
                    <p className="whitespace-pre-line font-bold">{page.titlelocation}</p>
                    <p className="whitespace-pre-line font-bold">{page.titlehskoxutyun}</p>
                    <img className="w-[150px]" src={page.imgITA} alt="" />
                </div>
                <div className="flex flex-col gap-[20px] sm:gap-[30px] w-full sm:w-[45%] lg:w-auto">
                    <p><b>{page.titlebankimasin}</b></p>
                    <p>{page.titlemermasin}</p>
                    <p>{page.titlexekavarutyun}</p>
                    <p>{page.titlebajneterer}</p>
                    <p>{page.titlehashvetutyunner}</p>
                    <p>{page.titleiravakanakter}</p>
                    <p>{page.titlesakagner}</p>
                    <p>{page.titleogtarvoxguyq}</p>
                </div>
                <div className="flex flex-col gap-[20px] sm:gap-[30px] w-full sm:w-[45%] lg:w-auto">
                    <p><b>{page.titleogtakarhxumner}</b></p>
                    <p className="whitespace-pre-line">{page.titlehachaxordiiravunq}</p>
                    <p className="whitespace-pre-line">{page.titlehrch}</p>
                    <p>{page.titlekargavorum}</p>
                    <p>{page.titlegaxtniutyanq}</p>
                    <p>{page.titlefinshinarar}</p>
                </div>
                <div className="flex flex-col gap-[20px] sm:gap-[30px] w-full sm:w-[45%] lg:w-auto">
                    <p><b>{page.titleaylhxumner}</b></p>
                    <p>{page.titleevocaonline}</p>
                    <p>{page.titlepahatuper}</p>
                    <p>{page.titlehachaxharcer}</p>
                </div>
            </footer>
            <section className="bg-gray-300 w-full flex items-center min-h-[20vh] justify-center py-[25px] px-[15px]">
                <p className="whitespace-pre-line text-gray-500 text-center text-[13px] sm:text-[15px]">
                    {page.verjintext}
                </p>
            </section>
        </>
    );
}
export default Mermasin;
