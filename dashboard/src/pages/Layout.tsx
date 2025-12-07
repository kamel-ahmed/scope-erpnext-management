import { Outlet } from "react-router-dom"
import Nav from "../components/common/Nav"
import Sidebar from "../components/common/Sidebar"
import { useFrappeAuth } from "frappe-react-sdk"
import Login from "./Login"


const Layout = () => {
    const { currentUser } = useFrappeAuth()
    return (
        <>
            {currentUser ?
                <div className="dark:bg-gray-800  flex">

                    <div>
                        
                        <Sidebar />
                    </div>
                    <div className="w-[100%]">
                        <Nav />
                        
                        <div className="w-[100%] ">
                            <Outlet />
                        </div>

                    </div>
                </div>

                : 
                <Login />
            }

        </>
    )
}

export default Layout