import { useEffect, useState } from "react";
import { db } from "../firebase";
import { doc, getDoc } from "firebase/firestore";
import { Link } from "react-router-dom";

function Norutyunner() {
    const [page, setPage] = useState(null);

    useEffect(() => {
        async function getPage() {
            const docRef = doc(db, "pages", "norutyunner");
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
            <br /><br />
        </>
    );
}

export default Norutyunner;