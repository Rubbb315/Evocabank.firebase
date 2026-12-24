import { useEffect, useState } from "react";
import { db } from "../firebase";
import { doc, getDoc } from "firebase/firestore";
import { Link } from "react-router-dom";

function Anhat() {
    const [page, setPage] = useState(null);

    useEffect(() => {
        async function getPage() {
            const docRef = doc(db, "pages", "anhat");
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
            <header className="flex flex-col lg:flex-row justify-evenly items-center w-full gap-[20px] lg:gap-[10px] pt-[15px] px-[15px]">
                <div className="flex flex-wrap justify-center gap-[12px] md:gap-[20px] lg:gap-[25px] font-bold text-[13px] md:text-[15px] lg:text-[14px] xl:text-[16px]">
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

                <div className="flex gap-[15px] md:gap-[30px]">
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

            <section className="flex flex-col lg:flex-row w-full justify-evenly gap-[20px] lg:gap-[10px] items-center px-[15px]">
                <div>
                    <img className="w-[150px] md:w-[180px] lg:w-auto" src={page.imgevoca} alt="" />
                </div>

                <div className="text-[13px] md:text-[16px] lg:text-[14px] xl:text-[17px] 2xl:text-[20px] font-bold flex flex-wrap justify-center gap-[12px] md:gap-[20px]">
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

            <main className="flex flex-col justify-center w-full">

                {/* VISA INFINITY */}
                <div className="flex flex-col lg:flex-row justify-around items-center gap-[30px] lg:gap-[20px] bg-black w-full min-h-[auto] lg:h-[80vh] py-[50px] lg:py-[20px] px-[20px] rounded-bl-[70px] lg:rounded-bl-[150px]">
                    <div className="flex flex-col gap-[20px] lg:gap-[30px] text-center lg:text-left">
                        <h1 className="text-white text-[25px] md:text-[32px] lg:text-[35px] 2xl:text-[40px] font-bold">
                            {page.h1visainfinity}
                        </h1>

                        <p className="text-white whitespace-pre-line text-[15px] md:text-[18px] lg:text-[20px]">
                            {page.titleText}
                        </p>

                        <button className="text-[#6400dc] bg-white p-[10px] w-[180px] rounded-[30px] mx-auto lg:mx-0">
                            {page.btnimanalavelin}
                        </button>
                    </div>

                    <div className="w-full md:w-[80%] lg:w-auto flex justify-center">
                        <img className="w-full max-w-[550px] rounded-[30px]" src={page.Visainfinityimg} alt="" />
                    </div>
                </div>

                <br /><br />

                {/* SCAN */}
                <div className="flex flex-col lg:flex-row justify-center items-center gap-[30px] lg:gap-[50px] px-[20px]">
                    <div className="w-full md:w-[70%] lg:w-auto flex justify-center">
                        <img className="w-full max-w-[450px]" src={page.Scanimg} alt="" />
                    </div>

                    <div className="flex flex-col gap-[20px] items-center lg:items-start text-center lg:text-left">
                        <div>
                            <h1 className="whitespace-pre-line font-bold text-[25px] md:text-[30px] lg:text-[35px]">
                                {page.h1scan}
                            </h1>

                            <p className="text-[14px] md:text-[15px] whitespace-pre-line">
                                {page.titlescan}
                            </p>
                        </div>

                        <div className="flex flex-col sm:flex-row items-center sm:items-end gap-[10px]">
                            <img className="w-[150px] md:w-[180px]" src={page.QRCODEimg} alt="" />

                            <button className="font-bold text-white bg-[#6400cd] w-[180px] rounded-[30px] p-[10px]">
                                {page.btniaurish}
                            </button>
                        </div>
                    </div>
                </div>
                <br />
                <div className="flex flex-col lg:flex-row justify-around items-center bg-gray-300 w-full min-h-[auto] lg:h-[80vh] py-[40px] gap-[30px] rounded-t-[70px] lg:rounded-t-[100px] px-[20px]">
                    <div className="flex flex-row lg:flex-col gap-[20px] lg:gap-[50px] w-full lg:w-[150px] justify-center">
                        <div className="flex flex-col items-center">
                            <img className="w-[70px] md:w-[100px]" src={page.arcaunionpay} alt="" />
                            <p className="text-center text-[12px] md:text-[15px]">
                                {page.titleunionpay}
                            </p>
                        </div>
                        <div className="flex flex-col items-center">
                            <img className="w-[70px] md:w-[100px]" src={page.evocaqartimg} alt="" />
                            <p className="text-center text-[12px] md:text-[15px]">
                                {page.titlearcaclassic}
                            </p>
                        </div>
                        <div className="flex flex-col items-center">
                            <img className="w-[70px] md:w-[100px]" src={page.minigiftqart} alt="" />
                            <p className="text-center text-[12px] md:text-[15px]">
                                {page.titleminigiftqart}
                            </p>
                        </div>
                    </div>
                    <div className="w-full lg:w-auto flex justify-center">
                        <img className="w-full max-w-[500px]" src={page.evocaqartimg} alt="" />
                    </div>
                    <div className="flex flex-col gap-[20px] lg:gap-[30px] text-center lg:text-left items-center lg:items-start">
                        <h1 className="font-bold text-[28px] md:text-[35px] lg:text-[40px]">
                            {page.h1arcaclassic}
                        </h1>
                        <p className="whitespace-pre-line text-[14px] md:text-[16px]">
                            {page.parcaclassic}
                        </p>
                        <button className="text-white font-bold bg-[#6400cd] w-[180px] rounded-[30px] p-[10px]">
                            {page.btnmanramasn}
                        </button>
                    </div>
                </div>
                <div className="flex flex-col lg:flex-row items-center justify-around bg-[#6400cd] w-full min-h-[auto] lg:h-[75vh] py-[50px] gap-[40px] px-[20px]">
                    <div className="flex flex-col sm:flex-row gap-[20px] md:gap-[50px] justify-center items-center">
                        <img className="w-[150px] sm:w-[200px] md:w-[250px] border-[3px] border-black rounded-[30px]" src={page.macbookimg} alt="" />
                        <img className="w-[100px] sm:w-[130px] md:w-[160px] border-[3px] border-black rounded-[30px]" src={page.phoneimg} alt="" />
                    </div>
                    <div className="flex flex-col items-center lg:items-start text-center lg:text-left gap-[20px] lg:gap-[30px]">
                        <h1 className="font-bold text-[28px] md:text-[35px] lg:text-[40px] text-white">
                            {page.h1banking}
                        </h1>
                        <p className="text-white whitespace-pre-line text-[15px] md:text-[18px] lg:text-[20px]">
                            {page.titlebankingtext}
                        </p>
                        <img className="max-w-full" src={page.urishQRCODEimg} alt="" />
                    </div>
                </div>
                <div className="flex flex-col justify-center items-center bg-gray-300 w-full min-h-[auto] lg:min-h-[90vh] py-[40px] lg:py-[50px] rounded-b-[70px] lg:rounded-b-[150px]">
                    <div className="flex flex-col md:flex-row items-center justify-center md:justify-between gap-[20px] w-full px-[20px] md:px-[5%] py-[30px]">
                        <h1 className="font-bold text-[25px] md:text-[32px] lg:text-[40px] text-center">
                            {page.h1verjinnorutyunner}
                        </h1>
                        <button className="bg-gray-400 text-[#6400cd] p-[10px] w-[230px] rounded-[30px] font-bold">
                            {page.btnbolornorutyunner}
                        </button>
                    </div>
                    <div className="flex flex-col md:flex-row flex-wrap justify-center items-center gap-[30px] w-full px-[15px]">

                        <div className="rounded-[30px] bg-white w-full max-w-[438.5px] min-h-[450px] overflow-hidden">
                            <img className="w-full h-[230px] object-cover rounded-t-[30px]" src={page.imgpremiumbank} alt="" />

                            <div className="flex flex-col gap-[20px] p-[15px]">
                                <h1 className="font-bold text-[18px] md:text-[20px]">
                                    {page.titlepremiumeb}
                                </h1>

                                <p className="text-gray-500">
                                    {page.titledata}
                                </p>
                            </div>
                        </div>

                        <div className="rounded-[30px] bg-white w-full max-w-[438.5px] min-h-[450px] overflow-hidden">
                            <img className="w-full h-[230px] object-cover rounded-t-[30px]" src={page.imgbestAI} alt="" />

                            <div className="flex flex-col gap-[20px] p-[15px]">
                                <h1 className="font-bold text-[18px] md:text-[20px]">
                                    {page.titleAIbest}
                                </h1>

                                <p className="text-gray-500">
                                    {page.titledata2}
                                </p>
                            </div>
                        </div>

                        <div className="rounded-[30px] bg-white w-full max-w-[438.5px] min-h-[450px] overflow-hidden">
                            <img className="w-full h-[230px] object-cover rounded-t-[30px]" src={page.imgbestdigitalbank} alt="" />

                            <div className="flex flex-col gap-[20px] p-[15px]">
                                <h1 className="font-bold text-[18px] md:text-[20px]">
                                    {page.titlelavaguynbank}
                                </h1>

                                <p className="text-gray-500">
                                    {page.titledata3}
                                </p>
                            </div>
                        </div>

                    </div>
                </div>
            </main>
            <br /><br />
            <footer className="flex flex-col md:flex-row flex-wrap justify-evenly items-start md:items-center bg-white w-full min-h-[auto] lg:min-h-[60vh] py-[40px] gap-[40px] px-[25px]">

                <div className="flex flex-col gap-[20px] lg:gap-[30px]">
                    <img className="w-[150px]" src={page.imgevoca} alt="" />

                    <p className="whitespace-pre-line font-bold">
                        {page.titlelocation}
                    </p>

                    <p className="whitespace-pre-line font-bold">
                        {page.titlehskoxutyun}
                    </p>

                    <img className="w-[150px]" src={page.imgITA} alt="" />
                </div>

                <div className="flex flex-col gap-[15px] lg:gap-[30px]">
                    <p><b>{page.titlebankimasin}</b></p>
                    <p>{page.titlemermasin}</p>
                    <p>{page.titlexekavarutyun}</p>
                    <p>{page.titlebajneterer}</p>
                    <p>{page.titlehashvetutyunner}</p>
                    <p>{page.titleiravakanakter}</p>
                    <p>{page.titlesakagner}</p>
                    <p>{page.titleogtarvoxguyq}</p>
                </div>

                <div className="flex flex-col gap-[15px] lg:gap-[30px]">
                    <p><b>{page.titleogtakarhxumner}</b></p>

                    <p className="whitespace-pre-line">
                        {page.titlehachaxordiiravunq}
                    </p>

                    <p className="whitespace-pre-line">
                        {page.titlehrch}
                    </p>

                    <p>{page.titlekargavorum}</p>
                    <p>{page.titlegaxtniutyanq}</p>
                    <p>{page.titlefinshinarar}</p>
                </div>

                <div className="flex flex-col gap-[15px] lg:gap-[30px]">
                    <p><b>{page.titleaylhxumner}</b></p>
                    <p>{page.titleevocaonline}</p>
                    <p>{page.titlepahatuper}</p>
                    <p>{page.titlehachaxharcer}</p>
                </div>

            </footer>
            <section className="bg-gray-300 w-full flex items-center justify-center min-h-[100px] md:min-h-[20vh] p-[20px]">
                <p className="whitespace-pre-line text-gray-500 text-center text-[12px] md:text-[15px]">
                    {page.verjintext}
                </p>
            </section>
        </>
    );
}

export default Anhat;