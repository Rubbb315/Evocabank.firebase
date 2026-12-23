import useStore from "../zustand"
function Favorites() {
    const favorites = useStore((state) => state.favorites)
    const toggleFavorites = useStore((state) => state.toggleFavorites)
    return (
        <h1>huevu</h1>
    )
}
export default Favorites