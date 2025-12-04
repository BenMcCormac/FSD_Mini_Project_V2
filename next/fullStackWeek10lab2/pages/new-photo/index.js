// our-dimain.com/new-photo
import NewPhotoForm from '../../components/photos/NewPhotoForm'
import { useRouter } from 'next/router';
import GlobalContext from "../../pages/store/globalContext"
import { useContext } from 'react'

function NewPhotoPage() {
    const router = useRouter()
    const globalCtx = useContext(GlobalContext)

    async function addPhotoHandler(enteredPhotoData)  {
        await globalCtx.updateGlobals({cmd: 'addPhoto', newVal: enteredPhotoData})
        router.push('/');
    }

    return <NewPhotoForm onAddPhoto={addPhotoHandler} />
}

export default NewPhotoPage