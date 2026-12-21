import { useEffect, useState } from "react";
import { db } from "../firebase";
import { doc, getDoc } from "firebase/firestore";
import { Link } from "react-router-dom";


function Biznes() {
    const [page, setPage] = useState(null);

    useEffect(() => {
        async function getPage() {
            const docRef = doc(db, "pages", "biznes");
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
                    <h1 className="font-bold text-[40px] uppercase text-purple-500">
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
            <main>
                <div className="text-center bg-[#6400cd] w-full h-[10vh]">
                    <p className="text-white font-bold text-[20px] bg-[#5000cd] h-[10vh] w-[15%]">
                        {page.titlebiznesvarker}
                    </p>
                </div>
                <br />
                <div className="flex gap-[20px] pl-[50px]">
                    <Link to="/">
                        <i className="fa fa-home"></i>
                    </Link>
                    <p>|</p>
                    <p>
                        {page.biznestext}
                    </p>
                    <p>|</p>
                    <p>
                        {page.titlevarker}
                    </p>
                    <p>|</p>
                    <p>
                        {page.titlebiznesvarkerr}
                    </p>
                </div>
                <br />
                <div>
                    <h1 className="text-[40px] font-bold pl-[50px]  ">
                        {page.h1biznesvarker}
                    </h1>
                </div>
                <br /><br />
                <div>
                    <div>
                        <img src={page.img1} alt="" />
                    </div>
                    <div>
                        <h1 className="font-bold text-[30px]">
                            {page.h11}
                        </h1>
                        <p className="whitespace-pre-line">
                            {page.title1}
                        </p>
                        <div className="flex gap-[50px] items-center">
                            <div className="flex flex-col">
                                <p className="text-[15px] text-gray-500">
                                    {page.minchev}
                                </p>
                                <h1 className="text-[35px] text-[#6400cd] font-bold">
                                    {page.amis1}
                                </h1>
                            </div>
                            <div>
                                <p className="text-[15px] text-gray-500">
                                    {page.minchev}
                                </p>
                                <h1 className="text-[35px] text-[#6400cd] font-bold">
                                    {page.pox1}
                                </h1>
                            </div>
                            <h1 className="text-[35px] text-[#6400cd] font-bold">
                                {page.tokosner}
                            </h1>
                        </div>
                        <button className="bg-gray-300 p-[10px] rounded-[30px] text-[#6400cd] w-[150px]">
                            {page.manramasn}
                        </button>
                    </div>
                </div>
            </main>
        </>
    );
}

export default Biznes;