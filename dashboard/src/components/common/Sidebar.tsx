import { NavLink } from "react-router-dom"
import { Button } from "../ui/button"
import { useEffect, useState } from "react"
import { PanelRightClose, PanelRightOpen } from "lucide-react"

type sidebarItems = [{
    name: string,
    title: string,
    icon: string
}]

const Sidebar = () => {

    const [isShow, setIsShow] = useState(true)

    const handleShow = () => {
        setIsShow(!isShow)
    }

    // const [data, setData] = useState <sidebarItems[]>([])

    // const sidebarItems = async () => {
    //     const response = await fetch("/api/method/frappe.desk.desktop.get_workspace_sidebar_items")
    //     const data = await response.json()
    //     setData(data.message.pages)
    //     console.log(data.message.pages);

    //     // return data.message
    // }

    // useEffect(() => {

    //     sidebarItems()
    // }, [])



    return (
        <div className="dark:bg-gray-700 bg-sky-50 w-[100%] h-[100%]">

            <div className={`relative border h-[100%] min-h-[100vh] transition-all duration-300 ${isShow ? "w-50" : "w-16"}`}>
                <Button variant={null} onClick={handleShow} className="m-2 absolute top-2 right-0">
                    {isShow ? <PanelRightOpen size={100} /> : <PanelRightClose size={100} />}
                </Button>
                {isShow && <h1 className="text-center py-5 italic text-2xl">Sidebar</h1>}
                {!isShow && <h1 className="text-center py-5 italic text-2xl"></h1>}

                <ul className="mt-5">

                    <NavLink to="/project"
                        className={({ isActive }) =>
                            `block w-full ${isActive ? "dark:bg-gray-400 bg-sky-200" : ""}`
                        }
                    >
                        <li className="py-2 text-lg px-5 dark:hover:bg-gray-400 hover:bg-sky-200 my-2 rounded">
                            {isShow && <h1 className="d-block w-[100%]">Projects</h1>}
                            {!isShow && <h1>P</h1>}
                        </li>
                    </NavLink>


                    <NavLink to="/task"
                        className={({ isActive }) =>
                            `block w-full ${isActive ? "dark:bg-gray-400 bg-sky-200" : ""}`
                        }
                    >
                        <li className="py-2 text-lg px-5 dark:hover:bg-gray-400 hover:bg-sky-200 my-2 rounded">
                            {isShow && <h1 className="d-block w-[100%]">Tasks</h1>}
                            {!isShow && <h1>T</h1>}
                        </li>
                    </NavLink>


                    <NavLink to="/sales-invoice"
                        className={({ isActive }) =>
                            `block w-full ${isActive ? "dark:bg-gray-400 bg-sky-200" : ""}`
                        }
                    >
                        <li className="py-2 text-lg px-5 dark:hover:bg-gray-400 hover:bg-sky-200 my-2 rounded">
                            {isShow && <h1 className="d-block w-[100%]" >Sales Invoice</h1>}
                            {!isShow && <h1>S-I</h1>}
                        </li>
                    </NavLink>



{/* ========================================= mapping to get all sidebar system items ========================================= */}

                    {/* {data && data.map((item) => {
                        return (
                            <NavLink key={item.name} to={`/${item.name}`}
                                className={({ isActive }) =>
                                    `block w-full ${isActive ? "dark:bg-gray-400 bg-sky-200" : ""}`
                                }
                            >
                                <li className="py-2 text-lg px-5 dark:hover:bg-gray-400 hover:bg-sky-200 my-2 rounded">
                                    {isShow && <h1 className="d-block w-[100%]" >{item.title}</h1>}
                                    {!isShow && <h1>{(item.icon).toUpperCase().slice(0,2)} </h1>}
                                </li>
                            </NavLink>
                        )
                    })} */}

                    {/* Add more links here */}
                </ul>
            </div>

        </div>


    )
}

export default Sidebar