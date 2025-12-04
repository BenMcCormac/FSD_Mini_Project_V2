import PhotoList from '../components/photos/PhotoList'
import { useContext } from "react";
import GlobalContext from "./store/globalContext"

function HomePage() {
    const globalCtx = useContext(GlobalContext)

    if (globalCtx.theGlobalObject.dataLoaded == true) {
        return <PhotoList photos={globalCtx.theGlobalObject.photos} />
    }
    return <div>Loading data from database, please wait . . . </div>
}

export default HomePage;