import { useEffect, useState } from "react";
import { db } from "../firebase";
import { doc, getDoc } from "firebase/firestore";
import { Link } from "react-router-dom";

function Akntartayinvcharum() {
    const [page, setPage] = useState(null);

    useEffect(() => {
        async function getPage() {
            const docRef = doc(db, "pages", "akntartayinvcharum");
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
            <header className="flex justify-around bg-white w-full h-[11vh]">
                <div className="flex gap-[30px] items-center">
                    <Link to="/">
                        <img src={page.img1} alt="" />
                    </Link>
                    <p className="font-bold text-[25px] text-gray-500 hover:underline">
                        {page.onlinepayment}
                    </p>
                </div>
                <div className="flex gap-[30px] items-center">
                    <p className="text-[#6400cd] hover:underline hover:underline-[#6400cd]">
                        {page.number}
                    </p>
                    <button className="bg-[#6400cd] w-[180px] p-[7px] text-white rounded-[30px]">
                        {page.patmutyun}
                    </button>
                </div>
            </header>
            <br />
            <main className="flex justify-center items-center bg-gray-300 w-full h-[110vh]">
                <div className="flex flex-col gap-[20px]">
                    <h1 className="text-[40px] font-bold text-center">
                        {page.h1glxavor}
                    </h1>
                    <div className="flex gap-[30px]">
                        <div className="flex flex-col items-center rounded-[30px] h-[45vh] bg-white">
                            <img src={page.evocabankimg} alt="" />
                            <p className="text-[#6400cd] text-[20px]">
                                {page.title1}
                            </p>
                        </div>
                        <div className="flex flex-col items-center rounded-[30px] h-[45vh] bg-white">
                            <img src={page.img2} alt="" />
                            <p className="whitespace-pre-line p-[10px] text-center text-[20px]">
                                {page.title2}
                            </p>
                        </div>
                        <div className="flex flex-col items-center rounded-[30px] h-[45vh] bg-white">
                            <img src={page.img3} alt="" />
                            <p className="whitespace-pre-line p-[10px] text-center text-[20px]">
                                {page.title3}
                            </p>
                        </div>
                        <div className="flex flex-col items-center rounded-[30px] h-[45vh] bg-white">
                            <img src={page.img4} alt="" />
                            <p className="whitespace-pre-line p-[10px] text-center text-[20px]">
                                {page.title4}
                            </p>
                        </div>
                    </div>
                    <div className="flex justify-center gap-[30px]">
                        <div className="flex flex-col items-center rounded-[30px] h-[45vh] bg-white">
                            <img src={page.img5} alt="" />
                            <p className="whitespace-pre-line p-[10px] text-center text-[20px]">
                                {page.title5}
                            </p>
                        </div>
                        <div className="flex flex-col items-center rounded-[30px] h-[45vh] bg-white">
                            <img src={page.img6} alt="" />
                            <p className="whitespace-pre-line p-[10px] text-center text-[20px]">
                                {page.title6}
                            </p>
                        </div>
                        <div className="flex flex-col items-center rounded-[30px] h-[45vh] bg-white">
                            <img src={page.img7} alt="" />
                            <p className="whitespace-pre-line p-[10px] text-center text-[20px]">
                                {page.title7}
                            </p>
                        </div>
                    </div>
                </div>
            </main>
            <footer className="bg-white w-full h-[30vh]">
                <div className="flex items-center justify-evenly w-full h-full">
                    <div className="flex flex-col gap-[50px] items-center">
                        <img src={page.naxaverjinimg} alt="" />
                        <p className="whitespace-pre-line font-bold text-[15px]">
                            {page.bankyverahskox}
                        </p>
                    </div>
                    <div>
                        <p className="font-bold whitespace-pre-line">
                            {page.location}
                        </p>
                    </div>
                    <div>
                        <p className="text-[#6400cd]">
                            {page.helloevoca}
                        </p>
                        <p className="text-[#6400cd]">
                            {page.number}
                        </p>
                    </div>
                    <img className="w-[150px]" src={page.QRCODEimg} alt="" />
                </div>
            </footer>
            <section className="flex justify-center items-center bg-gray-300 w-full h-[20vh]">
                <p className="text-[15px] whitespace-pre-line text-center text-gray-500">
                    {page.lasttitle}
                </p>
            </section>
        </>
    );
}

export default Akntartayinvcharum;