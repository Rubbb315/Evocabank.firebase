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
            <header className="flex justify-evenly w-full pt-[10px]">
                <div className="flex gap-[30px] font-bold">
                    <Link className="transition duration-[0.5s] hover:text-gray-300" to="/">
                        {page.titleAnhat}
                    </Link>
                    <Link className="transition duration-[0.5s] hover:text-gray-300" to="/Biznes">
                        {page.titleBiznes}
                    </Link>
                    <Link className="transition duration-[0.5s] hover:text-gray-300" to="/Mermasin">
                        {page.titleMermasin}
                    </Link>
                    <p className="transition duration-[0.5s] hover:text-gray-300" >{page.titleAV}</p>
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
                    <h1 className="text-[40px] font-bold uppercase text-purple-500">
                        {page.h1evoca}
                    </h1>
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
            <main className="flex flex-col justify-center w-full">
                <div className="flex justify-around items-center bg-black w-full h-[80vh] rounded-bl-[150px]">
                    <div className="flex flex-col gap-[30px]">
                        <h1 className="text-white text-[40px] font-bold">
                            {page.h1visainfinity}
                        </h1>
                        <p className="text-white whitespace-pre-line text-[20px]">
                            {page.titleText}
                        </p>
                        <button className="text-[#6400dc] bg-white p-[10px] w-[180px] rounded-[30px]">
                            {page.btnimanalavelin}
                        </button>
                    </div>
                    <div>
                        <img className="w-[550px] rounded-[30px]" src={page.Visainfinityimg} alt="" />
                    </div>
                </div>
                <br /><br />
                <div className="flex justify-center w-full">
                    <div>
                        <img src={page.Scanimg} alt="" />
                    </div>
                    <div>
                        <div>
                            <h1 className="whitespace-pre-line text-bold text-[35px]">{page.h1scan}</h1>
                            <p className="text-[15px] whitespace-pre-line">{page.titlescan}</p>
                        </div>
                        <div className="flex items-end gap-[10px]">
                            <img className="w-[180px]" src={page.QRCODEimg} alt="" />
                            <button className="text-bold text-white bg-[#6400cd] w-[180px] rounded-[30px] p-[10px]">
                                {page.btniaurish}
                            </button>
                        </div>
                    </div>
                </div>
                <br />
                <div className="flex justify-around items-center bg-gray-300 w-full h-[80vh] rounded-t-[100px]">
                    <div className="flex flex-col gap-[50px] w-[150px]">
                        <div>
                            <img src={page.arcaunionpay} alt="" />
                            <p className="text-center">
                                {page.titleunionpay}
                            </p>
                        </div>
                        <div>
                            <img src={page.evocaqartimg} alt="" />
                            <p className="text-center">
                                {page.titlearcaclassic}
                            </p>
                        </div>
                        <div>
                            <img src={page.minigiftqart} alt="" />
                            <p className="text-center">
                                {page.titleminigiftqart}
                            </p>
                        </div>
                    </div>
                    <div>
                        <img className="w-[500px]" src={page.evocaqartimg} alt="" />
                    </div>
                    <div className="flex flex-col gap-[30px]">
                        <h1 className="font-bold text-[40px]">
                            {page.h1arcaclassic}
                        </h1>
                        <p className="whitespace-pre-line">
                            {page.parcaclassic}
                        </p>
                        <button className="text-white font-bold bg-[#6400cd] w-[180px] rounded-[30px] p-[10px]">
                            {page.btnmanramasn}
                        </button>
                    </div>
                </div>
                <div className="flex items-center justify-around bg-[#6400cd] w-full h-[75vh]">
                    <div className="flex gap-[50px]">
                        <img className="border-[3px] border-black rounded-[30px] " src={page.macbookimg} alt="" />
                        <img className="border-[3px] border-black rounded-[30px] " src={page.phoneimg} alt="" />
                    </div>
                    <div className="flex flex-col items-start gap-[30px]">
                        <h1 className="font-bold text-[40px] text-white">
                            {page.h1banking}
                        </h1>
                        <p className="text-white whitespace-pre-line text-[20px]">
                            {page.titlebankingtext}
                        </p>
                        <img src={page.urishQRCODEimg} alt="" />
                    </div>
                </div>
                <div className="flex flex-col justify-center items-center bg-gray-300 w-full h-[90vh] rounded-b-[150px]">
                    <div className="flex gap-[200px] p-[30px]">
                        <h1 className="font-bold text-[40px]">
                            {page.h1verjinnorutyunner}
                        </h1>
                        <button className="bg-gray-400 text-[#6400cd] p-[10px] w-[230px] rounded-[30px] font-bold">
                            {page.btnbolornorutyunner}
                        </button>
                    </div>
                    <div className="flex gap-[30px]">
                        <div className="rounded-[30px] bg-white w-[438.5px] h-[450px]">
                            <img className="rounded-t-[30px]" src={page.imgpremiumbank} alt="" />
                            <div className="flex flex-col gap-[20px] pl-[10px]">
                                <h1 className="font-bold text-[20px]">
                                    {page.titlepremiumeb}
                                </h1>
                                <p className="text-gray-500">
                                    {page.titledata}
                                </p>
                            </div>
                        </div>
                        <div className="rounded-[30px] bg-white w-[438.5px] h-[450px]">
                            <img className="rounded-t-[30px]" src={page.imgbestAI} alt="" />
                            <div className="flex flex-col gap-[20px] pl-[10px]">
                                <h1 className="font-bold text-[20px]">
                                    {page.titleAIbest}
                                </h1>
                                <p className="text-gray-500">
                                    {page.titledata2}
                                </p>
                            </div>
                        </div>
                        <div className="rounded-[30px] bg-white w-[438.5px] h-[450px]">
                            <img className="rounded-t-[30px]" src={page.imgbestdigitalbank} alt="" />
                            <div className="flex flex-col gap-[20px] pl-[10px]">
                                <h1 className="font-bold text-[20px]">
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
            <footer className="flex justify-evenly items-center bg-white w-full h-[60vh]">
                <div className="flex flex-col gap-[30px]">
                    <h1 className="uppercase text-[40px] text-[#6400cd]">
                        {page.h1evocabank}
                    </h1>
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
                        {page.titlebajneterer}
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

export default Anhat;