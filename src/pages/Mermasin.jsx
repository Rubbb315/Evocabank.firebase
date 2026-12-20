import { useEffect, useState } from "react";
import { db } from "../firebase";
import { doc, getDoc } from "firebase/firestore";

function Mermasin() {
    const [page, setPage] = useState(null);

    useEffect(() => {
        async function getPage() {
            const docRef = doc(db, "pages", "mermasin");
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
        <div>
            <h1>mermasin</h1>
        </div>
    );
}

export default Mermasin;