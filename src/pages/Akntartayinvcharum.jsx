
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
            <header className="flex flex-col sm:flex-row justify-around items-center gap-[15px] sm:gap-0 bg-white w-full min-h-[11vh] py-[15px] sm:py-0">
                <div className="flex flex-col sm:flex-row gap-[15px] sm:gap-[30px] items-center">
                    <Link to="/">
                        <img className="max-w-[150px] sm:max-w-none" src={page.img1} alt="" />
                    </Link>
                    <p className="font-bold text-[18px] sm:text-[25px] text-gray-500 hover:underline text-center">
                        {page.onlinepayment}
                    </p>
                </div>
                <div className="flex flex-col sm:flex-row gap-[15px] sm:gap-[30px] items-center">
                    <p className="text-[#6400cd] hover:underline hover:underline-[#6400cd]">
                        {page.number}
                    </p>
                    <button className="bg-[#6400cd] w-[180px] p-[7px] text-white rounded-[30px]">
                        {page.patmutyun}
                    </button>
                </div>
            </header>
            <br />
            <main className="flex justify-center items-center bg-gray-300 w-full min-h-[110vh] py-[30px] px-[15px] sm:px-[25px] lg:px-[40px]">
                <div className="flex flex-col gap-[20px] w-full max-w-[1500px]">
                    <h1 className="text-[25px] sm:text-[32px] lg:text-[40px] font-bold text-center">
                        {page.h1glxavor}
                    </h1>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[20px] lg:gap-[30px]">
                        <div className="flex flex-col items-center rounded-[30px] min-h-[300px] sm:min-h-[350px] lg:h-[45vh] bg-white overflow-hidden">
                            <img className="w-full h-[200px] sm:h-[220px] lg:h-[250px] object-contain" src={page.evocabankimg} alt="" />
                            <p className="text-[#6400cd] text-[18px] sm:text-[20px] text-center p-[10px]">
                                {page.title1}
                            </p>
                        </div>
                        <div className="flex flex-col items-center rounded-[30px] min-h-[300px] sm:min-h-[350px] lg:h-[45vh] bg-white overflow-hidden">
                            <img className="w-full h-[200px] sm:h-[220px] lg:h-[250px] object-contain" src={page.img2} alt="" />
                            <p className="whitespace-pre-line p-[10px] text-center text-[18px] sm:text-[20px]">
                                {page.title2}
                            </p>
                        </div>
                        <div className="flex flex-col items-center rounded-[30px] min-h-[300px] sm:min-h-[350px] lg:h-[45vh] bg-white overflow-hidden">
                            <img className="w-full h-[200px] sm:h-[220px] lg:h-[250px] object-contain" src={page.img3} alt="" />
                            <p className="whitespace-pre-line p-[10px] text-center text-[18px] sm:text-[20px]">
                                {page.title3}
                            </p>
                        </div>
                        <div className="flex flex-col items-center rounded-[30px] min-h-[300px] sm:min-h-[350px] lg:h-[45vh] bg-white overflow-hidden">
                            <img className="w-full h-[200px] sm:h-[220px] lg:h-[250px] object-contain" src={page.img4} alt="" />
                            <p className="whitespace-pre-line p-[10px] text-center text-[18px] sm:text-[20px]">
                                {page.title4}
                            </p>
                        </div>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-[20px] lg:gap-[30px] lg:px-[10%]">
                        <div className="flex flex-col items-center rounded-[30px] min-h-[300px] sm:min-h-[350px] lg:h-[45vh] bg-white overflow-hidden">
                            <img className="w-full h-[200px] sm:h-[220px] lg:h-[250px] object-contain" src={page.img5} alt="" />
                            <p className="whitespace-pre-line p-[10px] text-center text-[18px] sm:text-[20px]">
                                {page.title5}
                            </p>
                        </div>
                        <div className="flex flex-col items-center rounded-[30px] min-h-[300px] sm:min-h-[350px] lg:h-[45vh] bg-white overflow-hidden">
                            <img className="w-full h-[200px] sm:h-[220px] lg:h-[250px] object-contain" src={page.img6} alt="" />
                            <p className="whitespace-pre-line p-[10px] text-center text-[18px] sm:text-[20px]">
                                {page.title6}
                            </p>
                        </div>
                        <div className="flex flex-col items-center rounded-[30px] min-h-[300px] sm:min-h-[350px] lg:h-[45vh] bg-white overflow-hidden">
                            <img className="w-full h-[200px] sm:h-[220px] lg:h-[250px] object-contain" src={page.img7} alt="" />
                            <p className="whitespace-pre-line p-[10px] text-center text-[18px] sm:text-[20px]">
                                {page.title7}
                            </p>
                        </div>
                    </div>
                </div>
            </main>
            <footer className="bg-white w-full min-h-[30vh] py-[30px] px-[15px] sm:px-[25px]">
                <div className="flex flex-col sm:flex-row flex-wrap items-center justify-evenly gap-[30px] w-full min-h-[30vh]">
                    <div className="flex flex-col gap-[25px] sm:gap-[50px] items-center">
                        <img className="max-w-full" src={page.naxaverjinimg} alt="" />
                        <p className="whitespace-pre-line font-bold text-[15px] text-center">
                            {page.bankyverahskox}
                        </p>
                    </div>
                    <div>
                        <p className="font-bold whitespace-pre-line text-center">
                            {page.location}
                        </p>
                    </div>
                    <div className="text-center">
                        <p className="text-[#6400cd]">
                            {page.helloevoca}
                        </p>
                        <p className="text-[#6400cd]">
                            {page.number}
                        </p>
                    </div>
                    <img className="w-[120px] sm:w-[150px]" src={page.QRCODEimg} alt="" />
                </div>
            </footer>
            <section className="flex justify-center items-center bg-gray-300 w-full min-h-[20vh] py-[25px] px-[15px] sm:px-[30px]">
                <p className="text-[13px] sm:text-[15px] whitespace-pre-line text-center text-gray-500">
                    {page.lasttitle}
                </p>
            </section>
        </>
    );
}
export default Akntartayinvcharum;
