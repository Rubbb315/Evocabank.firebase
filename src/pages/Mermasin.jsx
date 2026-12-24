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
            <header className="flex justify-evenly w-full pt-[10px]">
                <div className="flex gap-[30px] font-bold">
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
                    <p className="transition duration-[0.5s] hover:text-gray-300" >{page.titleNorutyunner}</p>
                    <p className="transition duration-[0.5s] hover:text-gray-300" >{page.titleBlog}</p>
                    <p className="transition duration-[0.5s] hover:text-gray-300" >{page.titleKariera}</p>
                </div>
                <div className="flex gap-[30px]">
                    <select>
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
                    <select>
                        <option value="">
                            {page.selectHK}
                        </option>
                    </select>
                </div>
            </header>
            <br />
            <section className="flex w-full justify-evenly h-full items-center">
                <div>
                    <Link to="/">
                        <img src={page.imgevoca} alt="" />
                    </Link>
                </div>
                <div className="text-[20px] font-bold flex gap-[20px]">
                    <p>
                        {page.titleVarker}
                    </p>
                    <p>
                        {page.titleQarter}
                    </p>
                    <p>
                        {page.titleAvandner}
                    </p>
                    <p>
                        {page.titleHashivner}
                    </p>
                    <p>
                        {page.titlePoxancumner}
                    </p>
                    <p>
                        {page.titleArjetxter}
                    </p>
                    <p>
                        {page.titleEvocaSALARY}
                    </p>
                    <p>
                        {page.titleEvocaTOUCH}
                    </p>
                </div>
                <div>
                    <button className="bg-[#6400dc] text-white p-[10px] rounded-[30px] w-[130px] font-bold">
                        {page.btnEvocaONLINE}
                    </button>
                </div>
            </section>
            <br />
            <main>
                <div className="flex justify-evenly items-center w-full bg-[#6400cd] h-[10vh]">
                    <p className="text-white font-bold">
                        {page.titleyndhanur}
                    </p>
                    <p className="text-white font-bold">
                        {page.titlekarucvacq}
                    </p>
                    <div className="flex items-center justify-center w-[150px] h-[10vh] bg-[rgba(70,0,154,0.8)]">
                        <p className="text-white font-bold">
                            {page.titlebajneterer}
                        </p>
                    </div>
                    <p className="text-white font-bold">
                        {page.titlexek}
                    </p>
                    <p className="text-white font-bold">
                        {page.titlegorcynker}
                    </p>
                    <p className="text-white font-bold">
                        {page.titlemrcanakner}
                    </p>
                    <p className="text-white font-bold">
                        {page.titlecsr}
                    </p>
                    <p className="text-white font-bold">
                        {page.titleefx}
                    </p>
                </div>
                <br />
                <div className="flex gap-[10px] pl-[13%]">
                    <Link to="/">
                        <i className="fa fa-home text-gray-400"></i>
                    </Link>
                    <p className="text-gray-400">
                        {">"}
                    </p>
                    <p>
                        Մեր մասին
                    </p>
                    <p className="text-gray-400">
                        {">"}
                    </p>
                    <p>
                        Evoca-ի մասին
                    </p>
                    <p className="text-gray-400">
                        {">"}
                    </p>
                    <p>
                        Բաժնետերեր
                    </p>
                </div>
                <br /><br />
                <div className="pl-[13%]">
                    <h1 className="text-[40px] font-bold">
                        {page.h1bajneterer}
                    </h1>
                </div>
                <br /><br />
                <div className="flex w-full justify-center items-center gap-[20px]">
                    <img className="w-[20%]" src={page.imgMareta} alt="" />
                    <div className="flex flex-col gap-[15px]">
                        <h1 className="text-[25px] text-[#6400cd] font-bold hover:underline">
                            {page.h1Mareta}
                        </h1>
                        <p className="whitespace-pre-line font-bold text-[20px] text-gray-800">
                            {page.titleMareta}
                        </p>
                        <p className="text-[20px]">
                            {page.titlenshum}
                        </p>
                    </div>
                </div>
                <br /><br />
                <div className="flex flex-col gap-[20px]">
                    <div className="flex flex-col gap-[20px] justify-center items-center w-full">
                        <h2 className="text-[30px] font-bold">
                            {page.titleat}
                        </h2>
                        <div className="flex flex-col gap-[20px] rounded-[10px] border border-[#6400cd] w-[70%]">
                            <h3 className="text-[20px] font-bold pl-[5%]">
                                {page.titleushadrutyun}
                            </h3>
                            <div className="flex flex-col gap-[30px] pl-[10%]">
                                <div className="flex gap-[20px]">
                                    <div className="bg-[#6400cd] h-[2vh] w-[15px] rounded-[30px]"></div>
                                    <p className="whitespace-pre-line text-[17px]">
                                        {page.klor1}
                                    </p>
                                </div>
                                <div className="flex gap-[20px]">
                                    <div className="bg-[#6400cd] h-[2vh] w-[15px] rounded-[30px]"></div>
                                    <p className="whitespace-pre-line text-[17px]">
                                        {page.klor2}
                                    </p>
                                </div>
                                <div className="flex gap-[20px]">
                                    <div className="bg-[#6400cd] h-[2vh] w-[15px] rounded-[30px]"></div>
                                    <p className="whitespace-pre-line text-[17px]">
                                        {page.klor3}
                                    </p>
                                </div>
                                <div className="flex gap-[20px]">
                                    <div className="bg-[#6400cd] h-[2vh] w-[15px] rounded-[30px]"></div>
                                    <p className="whitespace-pre-line text-[17px]">
                                        {page.klor4}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="flex flex-col gap-[20px] justify-center w-full items-center">
                        <div className="font-bold bg-white w-[70%] p-[10px] text-gray-500 border border-gray-500 text-center rounded-[20px]">
                            {page.titletexekatvutyun}
                        </div>
                        <div className="font-bold bg-white w-[70%] p-[10px] text-gray-500 border border-gray-500 text-center rounded-[20px]">
                            {page.titletexekatvutyun2}
                        </div>
                    </div>
                </div>
                <br /><br />
                <div className="flex flex-col gap-[20px] w-full justify-center items-center">
                    <div>
                        <h1 className="font-bold text-[30px]">
                            {page.titlepastatxter}
                        </h1>
                    </div>
                    <div className="flex flex-col gap-[20px] items-center">
                        <p className="bg-gray-300 p-[15px] rounded-[20px] w-[60vw] font-bold">
                            {page.titlebankayinrext}
                        </p>
                        <p className="bg-gray-300 p-[15px] rounded-[20px] w-[60vw] font-bold">
                            {page.titlebankigrancum}
                        </p>
                        <p className="bg-gray-300 p-[15px] rounded-[20px] w-[60vw] font-bold">
                            {page.titlekonstand}
                        </p>
                    </div>
                </div>
            </main>
            <br /><br />
            <footer className="flex justify-evenly items-center bg-white w-full h-[60vh]">
                <div className="flex flex-col gap-[30px]">
                    <img className="w-[150px]" src={page.imgevocabank} alt="" />
                    <p className="whitespace-pre-line font-bold">
                        {page.titlelocation}
                    </p>
                    <p className="whitespace-pre-line font-bold">
                        {page.titlehskoxutyun}
                    </p>
                    <img className="w-[150px]" src={page.imgITA} alt="" />
                </div>
                <div className="flex flex-col gap-[30px]">
                    <p><b>
                        {page.titlebankimasin}
                    </b></p>
                    <p>
                        {page.titlemermasin}
                    </p>
                    <p>
                        {page.titlexekavarutyun}
                    </p>
                    <p>
                        {page.titlebajneterer2}
                    </p>
                    <p>
                        {page.titlehashvetutyunner}
                    </p>
                    <p>
                        {page.titleiravakanakter}
                    </p>
                    <p>
                        {page.titlesakagner}
                    </p>
                    <p>
                        {page.titleogtarvoxguyq}
                    </p>
                </div>
                <div className="flex flex-col gap-[30px]">
                    <p><b>
                        {page.titleogtakarhxumner}
                    </b></p>
                    <p className="whitespace-pre-line">
                        {page.titlehachaxordiiravunq}
                    </p>
                    <p className="whitespace-pre-line">
                        {page.titlehrch}
                    </p>
                    <p>
                        {page.titlekargavorum}
                    </p>
                    <p>
                        {page.titlegaxtniutyanq}
                    </p>
                    <p>
                        {page.titlefinshinarar}
                    </p>
                </div>
                <div className="flex flex-col gap-[30px]">
                    <p><b>
                        {page.titleaylhxumner}
                    </b></p>
                    <p>
                        {page.titleevocaonline}
                    </p>
                    <p>
                        {page.titlepahatuper}
                    </p>
                    <p>
                        {page.titlehachaxharcer}
                    </p>
                </div>
            </footer>
            <section className="bg-gray-300 w-full flex items-center h-[20vh] justify-center">
                <p className="whitespace-pre-line text-gray-500 text-center">
                    {page.verjintext}
                </p>
            </section>  
        </>
    );
}

export default Mermasin;