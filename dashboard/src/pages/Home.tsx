import { Link } from 'react-router-dom'
import Nav from '../components/common/Nav'
import { useFrappeAuth } from 'frappe-react-sdk'
import { Spinner } from '../components/ui/spinner'


const Home = () => {

    const { currentUser, isLoading, isValidating } = useFrappeAuth()

    if (isValidating) {
        return <div className="w-screen h-screen flex items-center justify-center"><Spinner className="size-8" /></div>;
    }
    if (isLoading) {
        return <div className="w-screen h-screen flex items-center justify-center">loading...</div>;
    }

    return (
        <>
            <Nav />

            <div className="h-[80vh] flex flex-col justify-center items-center">

                {/* <p>Go To <Link to={"/project"} className="p-2 bg-gray-200">Projects</Link></p> */}

                <h1>you loged in as {currentUser} ... </h1> <br></br>

                <div></div>

            </div>
        </>
    )
}

export default Home