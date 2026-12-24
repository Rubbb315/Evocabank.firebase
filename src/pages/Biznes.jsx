import { useEffect, useState } from "react";
import { db } from "../firebase";
import { doc, getDoc } from "firebase/firestore";
import { Link } from "react-router-dom";
import useStore from "../zustand";

function Biznes() {
    const favorites = useStore((state) => state.favorites)
    const toggleFavorites = useStore((state) => state.toggleFavorites)

    const isFavorite1 = favorites.some(
        (item) => item.id === "biznes-img1"
    )
    const isFavorite2 = favorites.some(
        (item) => item.id === "biznes-img2"
    )
    const isFavorite3 = favorites.some(
        (item) => item.id === "biznes-img3"
    )
    const isFavorite4 = favorites.some(
        (item) => item.id === "biznes-img4"
    )
    const isFavorite5 = favorites.some(
        (item) => item.id === "biznes-img5"
    )
    const isFavorite6 = favorites.some(
        (item) => item.id === "biznes-img6"
    )
    const isFavorite7 = favorites.some(
        (item) => item.id === "biznes-img7"
    )
    const isFavorite8 = favorites.some(
        (item) => item.id === "biznes-img8"
    )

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
            <header className="flex flex-col xl:flex-row items-center justify-center xl:justify-evenly gap-4 xl:gap-6 w-full px-4 xl:px-6 pt-[10px]">
                <div className="flex flex-wrap justify-center gap-x-4 lg:gap-x-6 gap-y-3 font-bold text-sm lg:text-base">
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
                <div className="flex flex-wrap justify-center gap-4 lg:gap-[30px] text-sm lg:text-base">
                    <select className="max-w-full">
                        <option value="">{page.selectAH}</option>
                        <option value="">{page.optionVarkavorum}</option>
                        <option value="">{page.optionUrish}</option>
                        <option value="">{page.optionUrish2}</option>
                    </select>
                    <select>
                        <option value="">{page.selectHK}</option>
                    </select>
                </div>
            </header>
            <section className="flex flex-col xl:flex-row w-full justify-evenly items-center gap-5 xl:gap-8 px-4 py-5">
                <div className="shrink-0">
                    <Link to="/">
                        <img className="w-[150px] sm:w-[180px] xl:w-auto max-w-full" src={page.imgevoca} alt="" />
                    </Link>
                </div>
                <div className="text-sm sm:text-base lg:text-lg xl:text-[20px] font-bold flex flex-wrap justify-center gap-x-4 lg:gap-x-5 gap-y-3 text-center">
                    <p>{page.titleVarker}</p>
                    <p>{page.titleQarter}</p>
                    <p>{page.titleAvandner}</p>
                    <p>{page.titleHashivner}</p>
                    <p>{page.titlePoxancumner}</p>
                    <p>{page.titleArjetxter}</p>
                    <p>{page.titleEvocaSALARY}</p>
                    <p>{page.titleEvocaTOUCH}</p>
                </div>
                <div className="shrink-0">
                    <button className="bg-[#6400dc] text-white p-[10px] rounded-[30px] w-[130px] font-bold">
                        {page.btnEvocaONLINE}
                    </button>
                </div>
            </section>
            <main>
                <div className="text-center bg-[#6400cd] w-full min-h-[70px] sm:min-h-[80px] flex items-center">
                    <p className="text-white font-bold text-base sm:text-xl bg-[#5000cd] min-h-[70px] sm:min-h-[80px] w-full sm:w-[35%] md:w-[25%] lg:w-[20%] xl:w-[15%] flex items-center justify-center px-3">
                        {page.titlebiznesvarker}
                    </p>
                </div>
                <div className="flex flex-wrap items-center gap-2 sm:gap-4 px-4 sm:px-8 lg:px-[50px] py-5 text-sm sm:text-base">
                    <Link to="/">
                        <i className="fa fa-home"></i>
                    </Link>
                    <p>|</p>
                    <p>{page.biznestext}</p>
                    <p>|</p>
                    <p>{page.titlevarker}</p>
                    <p>|</p>
                    <p>{page.titlebiznesvarkerr}</p>
                </div>
                <div className="flex flex-col sm:flex-row items-center justify-around gap-4 px-4">
                    <h1 className="text-2xl sm:text-3xl lg:text-[40px] font-bold text-center sm:text-left sm:pl-4 lg:pl-[50px]">
                        {page.h1biznesvarker}
                    </h1>
                    <Link className="text-xl sm:text-2xl lg:text-[30px] font-bold text-[#6400cd] hover:underline" to="/favorites">
                        Favorites
                    </Link>
                </div>
                <div className="flex flex-col justify-center w-full gap-12 lg:gap-20 xl:gap-[100px] py-10 sm:py-14 lg:py-16 px-4 sm:px-6 lg:px-10">
                    <div className="flex flex-col md:flex-row w-full justify-center items-center gap-6 lg:gap-10 xl:gap-[100px]">
                        <div className="relative w-full max-w-[500px] md:w-[40%] shrink-0">
                            <img className="w-full h-auto object-contain" src={page.img1} alt="" />
                            <button onClick={() => toggleFavorites({ id: "biznes-img1", image: page.img1, title: page.h11, price: page.pox1, months: page.amis1 })} className="absolute top-2 right-2">
                                <i className={`fa fa-heart text-2xl ${isFavorite1 ? "text-red-500" : "text-gray-400"}`}></i>
                            </button>
                        </div>
                        <div className="flex flex-col gap-4 lg:gap-5 w-full md:w-[55%] max-w-[750px]">
                            <h1 className="font-bold text-xl sm:text-2xl lg:text-[30px]">{page.h11}</h1>
                            <p className="whitespace-pre-line text-sm sm:text-base">{page.title1}</p>
                            <div className="flex flex-wrap gap-5 sm:gap-8 lg:gap-[50px] items-center">
                                <div className="flex flex-col">
                                    <p className="text-xs sm:text-[15px] text-gray-500">{page.minchev}</p>
                                    <h1 className="text-2xl sm:text-3xl lg:text-[35px] text-[#6400cd] font-bold">{page.amis1}</h1>
                                </div>
                                <div>
                                    <p className="text-xs sm:text-[15px] text-gray-500">{page.minchev}</p>
                                    <h1 className="text-2xl sm:text-3xl lg:text-[35px] text-[#6400cd] font-bold">{page.pox1}</h1>
                                </div>
                                <h1 className="text-2xl sm:text-3xl lg:text-[35px] text-[#6400cd] font-bold">{page.tokosner}</h1>
                            </div>
                            <button className="bg-gray-300 p-[10px] rounded-[30px] text-[#6400cd] w-[150px]">{page.manramasn}</button>
                        </div>
                    </div>
                    <div className="flex flex-col md:flex-row w-full justify-center items-center gap-6 lg:gap-10 xl:gap-[100px]">
                        <div className="relative w-full max-w-[500px] md:w-[40%] shrink-0">
                            <img className="w-full h-auto object-contain" src={page.img2} alt="" />
                            <button onClick={() => toggleFavorites({ id: "biznes-img2", image: page.img2, title: page.h12, price: page.pox2, months: page.amis2 })} className="absolute top-2 right-2">
                                <i className={`fa fa-heart text-2xl ${isFavorite2 ? "text-red-500" : "text-gray-400"}`}></i>
                            </button>
                        </div>
                        <div className="flex flex-col gap-4 lg:gap-5 w-full md:w-[55%] max-w-[750px]">
                            <h1 className="font-bold text-xl sm:text-2xl lg:text-[30px] whitespace-pre-line">{page.h12}</h1>
                            <p className="whitespace-pre-line text-sm sm:text-base">{page.title2}</p>
                            <div className="flex flex-wrap gap-5 sm:gap-8 lg:gap-[50px] items-center">
                                <div className="flex flex-col">
                                    <p className="text-xs sm:text-[15px] text-gray-500">{page.minchev}</p>
                                    <h1 className="text-2xl sm:text-3xl lg:text-[35px] text-[#6400cd] font-bold">{page.amis2}</h1>
                                </div>
                                <div>
                                    <p className="text-xs sm:text-[15px] text-gray-500">{page.minchev}</p>
                                    <h1 className="text-2xl sm:text-3xl lg:text-[35px] text-[#6400cd] font-bold">{page.pox2}</h1>
                                </div>
                                <h1 className="text-2xl sm:text-3xl lg:text-[35px] text-[#6400cd] font-bold">{page.tokosner2}</h1>
                            </div>
                            <button className="bg-gray-300 p-[10px] rounded-[30px] text-[#6400cd] w-[150px]">{page.manramasn}</button>
                        </div>
                    </div>
                    <div className="flex flex-col md:flex-row w-full justify-center items-center gap-6 lg:gap-10 xl:gap-[100px]">
                        <div className="relative w-full max-w-[500px] md:w-[40%] shrink-0">
                            <img className="w-full h-auto object-contain" src={page.img3} alt="" />
                            <button onClick={() => toggleFavorites({ id: "biznes-img3", image: page.img3, title: page.h13, price: page.pox3, months: page.amis3 })} className="absolute top-2 right-2">
                                <i className={`fa fa-heart text-2xl ${isFavorite3 ? "text-red-500" : "text-gray-400"}`}></i>
                            </button>
                        </div>
                        <div className="flex flex-col gap-4 lg:gap-5 w-full md:w-[55%] max-w-[750px]">
                            <h1 className="font-bold text-xl sm:text-2xl lg:text-[30px] whitespace-pre-line">{page.h13}</h1>
                            <p className="whitespace-pre-line text-sm sm:text-base">{page.title3}</p>
                            <div className="flex flex-wrap gap-5 sm:gap-8 lg:gap-[50px] items-center">
                                <div className="flex flex-col">
                                    <p className="text-xs sm:text-[15px] text-gray-500">{page.minchev}</p>
                                    <h1 className="whitespace-pre-line text-2xl sm:text-3xl lg:text-[35px] text-[#6400cd] font-bold">{page.amis3}</h1>
                                </div>
                                <div>
                                    <p className="text-xs sm:text-[15px] text-gray-500">{page.gumar}</p>
                                    <h1 className="whitespace-pre-line text-2xl sm:text-3xl lg:text-[35px] text-[#6400cd] font-bold">{page.pox3}</h1>
                                </div>
                                <div>
                                    <p className="text-xs sm:text-[15px] text-gray-500">{page.sksac}</p>
                                    <h1 className="text-2xl sm:text-3xl lg:text-[35px] whitespace-pre-line text-[#6400cd] font-bold">{page.hhdram}</h1>
                                </div>
                                <div>
                                    <p className="text-xs sm:text-[15px] text-gray-500">{page.sksac}</p>
                                    <h1 className="whitespace-pre-line text-2xl sm:text-3xl lg:text-[35px] text-[#6400cd] font-bold">{page.tokosner3}</h1>
                                </div>
                            </div>
                            <button className="bg-gray-300 p-[10px] rounded-[30px] text-[#6400cd] w-[150px]">{page.manramasn}</button>
                        </div>
                    </div>
                    <div className="flex flex-col md:flex-row w-full justify-center items-center gap-6 lg:gap-10 xl:gap-[100px]">
                        <div className="relative w-full max-w-[500px] md:w-[40%] shrink-0">
                            <img className="w-full h-auto object-contain" src={page.img4} alt="" />
                            <button onClick={() => toggleFavorites({ id: "biznes-img4", image: page.img4, title: page.h14 })} className="absolute top-2 right-2">
                                <i className={`fa fa-heart text-2xl ${isFavorite4 ? "text-red-500" : "text-gray-400"}`}></i>
                            </button>
                        </div>
                        <div className="flex flex-col gap-4 lg:gap-5 w-full md:w-[55%] max-w-[750px]">
                            <h1 className="font-bold text-xl sm:text-2xl lg:text-[30px] whitespace-pre-line">{page.h14}</h1>
                            <p className="whitespace-pre-line text-sm sm:text-base">{page.title4}</p>
                            <button className="bg-gray-300 p-[10px] rounded-[30px] text-[#6400cd] w-[150px]">{page.manramasn}</button>
                        </div>
                    </div>
                    <div className="flex flex-col md:flex-row w-full justify-center items-center gap-6 lg:gap-10 xl:gap-[100px]">
                        <div className="relative w-full max-w-[500px] md:w-[40%] shrink-0">
                            <img className="w-full h-auto object-contain" src={page.img5} alt="" />
                            <button onClick={() => toggleFavorites({ id: "biznes-img5", image: page.img5, title: page.h15, price: page.pox5, months: page.amis5 })} className="absolute top-2 right-2">
                                <i className={`fa fa-heart text-2xl ${isFavorite5 ? "text-red-500" : "text-gray-400"}`}></i>
                            </button>
                        </div>
                        <div className="flex flex-col gap-4 lg:gap-5 w-full md:w-[55%] max-w-[750px]">
                            <h1 className="font-bold text-xl sm:text-2xl lg:text-[30px] whitespace-pre-line">{page.h15}</h1>
                            <p className="whitespace-pre-line text-sm sm:text-base">{page.title5}</p>
                            <div className="flex flex-wrap gap-5 sm:gap-8 lg:gap-[50px] items-center">
                                <div>
                                    <p className="text-xs sm:text-[15px] text-gray-500">{page.minchev}</p>
                                    <h1 className="text-2xl sm:text-3xl lg:text-[35px] text-[#6400cd] font-bold">{page.pox5}</h1>
                                </div>
                                <div className="flex flex-col">
                                    <p className="text-xs sm:text-[15px] text-gray-500">{page.minchev}</p>
                                    <h1 className="text-2xl sm:text-3xl lg:text-[35px] text-[#6400cd] font-bold">{page.amis5}</h1>
                                </div>
                                <div>
                                    <p className="text-xs sm:text-[15px] text-gray-500">{page.sksac}</p>
                                    <h1 className="text-2xl sm:text-3xl lg:text-[35px] text-[#6400cd] font-bold">{page.tokosner5}</h1>
                                </div>
                            </div>
                            <button className="bg-gray-300 p-[10px] rounded-[30px] text-[#6400cd] w-[150px]">{page.manramasn}</button>
                        </div>
                    </div>
                    <div className="flex flex-col md:flex-row w-full justify-center items-center gap-6 lg:gap-10 xl:gap-[100px]">
                        <div className="relative w-full max-w-[500px] md:w-[40%] shrink-0">
                            <img className="w-full h-auto object-contain" src={page.img6} alt="" />
                            <button onClick={() => toggleFavorites({ id: "biznes-img6", image: page.img6, title: page.h16, price: page.pox6, months: page.amis6 })} className="absolute top-2 right-2">
                                <i className={`fa fa-heart text-2xl ${isFavorite6 ? "text-red-500" : "text-gray-400"}`}></i>
                            </button>
                        </div>
                        <div className="flex flex-col gap-4 lg:gap-5 w-full md:w-[55%] max-w-[750px]">
                            <h1 className="font-bold text-xl sm:text-2xl lg:text-[30px] whitespace-pre-line">{page.h16}</h1>
                            <p className="whitespace-pre-line text-sm sm:text-base">{page.title6}</p>
                            <div className="flex flex-wrap gap-5 sm:gap-8 lg:gap-[50px] items-center">
                                <div>
                                    <p className="text-xs sm:text-[15px] text-gray-500">{page.minchev}</p>
                                    <h1 className="text-2xl sm:text-3xl lg:text-[35px] text-[#6400cd] font-bold">{page.pox6}</h1>
                                </div>
                                <div className="flex flex-col">
                                    <p className="text-xs sm:text-[15px] text-gray-500">{page.minchev}</p>
                                    <h1 className="text-2xl sm:text-3xl lg:text-[35px] text-[#6400cd] font-bold">{page.amis6}</h1>
                                </div>
                                <div>
                                    <h1 className="text-2xl sm:text-3xl lg:text-[35px] text-[#6400cd] font-bold">{page.tokosner6}</h1>
                                </div>
                            </div>
                            <button className="bg-gray-300 p-[10px] rounded-[30px] text-[#6400cd] w-[150px]">{page.manramasn}</button>
                        </div>
                    </div>
                    <div className="flex flex-col md:flex-row w-full justify-center items-center gap-6 lg:gap-10 xl:gap-[100px]">
                        <div className="relative w-full max-w-[500px] md:w-[40%] shrink-0">
                            <img className="w-full h-auto object-contain" src={page.img7} alt="" />
                            <button onClick={() => toggleFavorites({ id: "biznes-img7", image: page.img7, title: page.h17, price: page.pox7, months: page.amis7 })} className="absolute top-2 right-2">
                                <i className={`fa fa-heart text-2xl ${isFavorite7 ? "text-red-500" : "text-gray-400"}`}></i>
                            </button>
                        </div>
                        <div className="flex flex-col gap-4 lg:gap-5 w-full md:w-[55%] max-w-[750px]">
                            <h1 className="font-bold text-xl sm:text-2xl lg:text-[30px] whitespace-pre-line">{page.h17}</h1>
                            <p className="whitespace-pre-line text-sm sm:text-base">{page.title7}</p>
                            <div className="flex flex-wrap gap-5 sm:gap-8 lg:gap-[50px] items-center">
                                <div>
                                    <p className="text-xs sm:text-[15px] text-gray-500">{page.minchev}</p>
                                    <h1 className="text-2xl sm:text-3xl lg:text-[35px] text-[#6400cd] font-bold">{page.pox7}</h1>
                                </div>
                                <div className="flex flex-col">
                                    <p className="text-xs sm:text-[15px] text-gray-500">{page.minchev}</p>
                                    <h1 className="text-2xl sm:text-3xl lg:text-[35px] text-[#6400cd] font-bold">{page.amis7}</h1>
                                </div>
                                <div>
                                    <h1 className="text-2xl sm:text-3xl lg:text-[35px] text-[#6400cd] font-bold">{page.tokosner7}</h1>
                                </div>
                            </div>
                            <button className="bg-gray-300 p-[10px] rounded-[30px] text-[#6400cd] w-[150px]">{page.manramasn}</button>
                        </div>
                    </div>
                    <div className="flex flex-col md:flex-row w-full justify-center items-center gap-6 lg:gap-10 xl:gap-[100px]">
                        <div className="relative w-full max-w-[500px] md:w-[40%] shrink-0">
                            <img className="w-full h-auto object-contain" src={page.img8} alt="" />
                            <button onClick={() => toggleFavorites({ id: "biznes-img8", image: page.img8, title: page.h18 })} className="absolute top-2 right-2">
                                <i className={`fa fa-heart text-2xl ${isFavorite8 ? "text-red-500" : "text-gray-400"}`}></i>
                            </button>
                        </div>
                        <div className="flex flex-col gap-4 lg:gap-5 w-full md:w-[55%] max-w-[750px]">
                            <h1 className="font-bold text-xl sm:text-2xl lg:text-[30px] whitespace-pre-line">{page.h18}</h1>
                            <p className="whitespace-pre-line text-sm sm:text-base">{page.title8}</p>
                            <div className="flex flex-wrap gap-5 sm:gap-8 lg:gap-[50px] items-center">
                                <div>
                                    <p className="text-xs sm:text-[15px] text-gray-500">{page.avandigumariminchev}</p>
                                    <h1 className="text-2xl sm:text-3xl lg:text-[35px] text-[#6400cd] font-bold">{page.tokosner8}</h1>
                                </div>
                                <div>
                                    <p className="text-xs sm:text-[15px] text-gray-500">{page.pgm}</p>
                                    <h1 className="text-2xl sm:text-3xl lg:text-[35px] text-[#6400cd] font-bold">{page.tokosner82}</h1>
                                </div>
                            </div>
                            <button className="bg-gray-300 p-[10px] rounded-[30px] text-[#6400cd] w-[150px]">{page.manramasn}</button>
                        </div>
                    </div>
                </div>
            </main>
            <footer className="flex flex-col sm:flex-row flex-wrap justify-evenly items-start sm:items-center gap-10 sm:gap-8 lg:gap-10 bg-white w-full min-h-[60vh] py-10 px-5 sm:px-8 lg:px-10">
                <div className="flex flex-col gap-5 lg:gap-[30px] w-full sm:w-[40%] lg:w-auto">
                    <img className="w-[130px] sm:w-[150px]" src={page.imgevoca} alt="" />
                    <p className="whitespace-pre-line font-bold">{page.titlelocation}</p>
                    <p className="whitespace-pre-line font-bold">{page.titlehskoxutyun}</p>
                    <img className="w-[130px] sm:w-[150px]" src={page.imgITA} alt="" />
                </div>
                <div className="flex flex-col gap-4 lg:gap-[30px] w-full sm:w-[40%] lg:w-auto">
                    <p><b>{page.titlebankimasin}</b></p>
                    <p>{page.titlemermasin}</p>
                    <p>{page.titlexekavarutyun}</p>
                    <p>{page.titlebajneterer}</p>
                    <p>{page.titlehashvetutyunner}</p>
                    <p>{page.titleiravakanakter}</p>
                    <p>{page.titlesakagner}</p>
                    <p>{page.titleogtarvoxguyq}</p>
                </div>
                <div className="flex flex-col gap-4 lg:gap-[30px] w-full sm:w-[40%] lg:w-auto">
                    <p><b>{page.titleogtakarhxumner}</b></p>
                    <p className="whitespace-pre-line">{page.titlehachaxordiiravunq}</p>
                    <p className="whitespace-pre-line">{page.titlehrch}</p>
                    <p>{page.titlekargavorum}</p>
                    <p>{page.titlegaxtniutyanq}</p>
                    <p>{page.titlefinshinarar}</p>
                </div>
                <div className="flex flex-col gap-4 lg:gap-[30px] w-full sm:w-[40%] lg:w-auto">
                    <p><b>{page.titleaylhxumner}</b></p>
                    <p>{page.titleevocaonline}</p>
                    <p>{page.titlepahatuper}</p>
                    <p>{page.titlehachaxharcer}</p>
                </div>
            </footer>
            <section className="bg-gray-300 w-full min-h-[20vh] flex items-center justify-center py-6 px-4">
                <p className="whitespace-pre-line text-gray-500 text-center text-sm sm:text-base">{page.verjintext}</p>
            </section>
        </>
    );
}
export default Biznes;
