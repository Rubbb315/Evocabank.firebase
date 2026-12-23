import useStore from "../zustand"
import { Link } from "react-router-dom";

function Favorites() {
    const favorites = useStore((state) => state.favorites)
    const toggleFavorites = useStore((state) => state.toggleFavorites)
    return (
        <>
            <Link to="/biznes">
                <h1 className="text-[50px]">
                    {">"}
                </h1>
            </Link>
            <h1 className="text-[40px] font-bold text-center">Favorites</h1>

            <div className="flex gap-[20px] justify-center items-center w-full">
                {
                    favorites.map((item) => (
                        <div key={item.id}>
                            <img src={item.image} alt="" />
                            <h2 className="">{item.title}</h2>
                            <h3>{item.price}</h3>
                            <button className="bg-gray-500 text-white p-[10px] rounded-[30px] transition duration-[0.5s] hover:bg-white hover:text-gray-500" onClick={() => toggleFavorites(item)}>
                                Remove
                            </button>
                        </div>
                    ))

                }
            </div>
        </>
    )
}
export default Favorites