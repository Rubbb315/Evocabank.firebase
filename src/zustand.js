import { create } from "zustand"
const useStore = create((set) => ({
    favorites: [],
    toggleFavorites: (product) => set((state) => {
        const exists = state.favorites.some(
            (item) => item.id === product.id
        )

        if (exists) {
            return {
                favorites: state.favorites.filter(
                    (item) => item.id !== product.id
                )
            }
        } else {
            return {
                favorites: [...state.favorites, product]
            }
        }
    })
}))

export default useStore