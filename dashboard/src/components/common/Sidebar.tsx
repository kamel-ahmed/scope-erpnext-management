import { NavLink } from "react-router-dom"
import { Button } from "../ui/button"
import { useState } from "react"
import { PanelRightClose, PanelRightOpen } from "lucide-react"


const Sidebar = () => {

    const [isShow, setIsShow] = useState(true)

    const handleShow = () => {

        setIsShow(!isShow)
        console.log(isShow);

    }


    return (
        <div className={`relative border h-[100%] transition-all duration-300 ${isShow ? "w-50" : "w-16"}`}>
            <Button variant={null} onClick={handleShow} className="m-2 absolute top-2 right-0">
                {isShow ? <PanelRightOpen size={100} /> : <PanelRightClose size={100} />}
            </Button>
            {isShow && <h1 className="text-center py-5 italic text-2xl">Sidebar</h1>}
            {!isShow && <h1 className="text-center py-5 italic text-2xl"></h1>}

            <ul className="mt-5">
                <NavLink className="d-block w-[100%]" to={"/project"}>
                    <li className="py-2 text-lg px-5 hover:bg-red-200 my-2 rounded">
                        {isShow && <h1 className="d-block w-[100%]">Projects</h1>}
                        {!isShow && <h1>P</h1>}
                    </li>
                </NavLink>

                <NavLink className="d-block w-[100%]" to={"/sales-invoice"}>
                    <li className="py-2 text-lg px-5 hover:bg-red-200 my-2 rounded">
                        {isShow && <h1 className="d-block w-[100%]" >Sales Invoice</h1>}
                        {!isShow && <h1>S-I</h1>}
                    </li>
                </NavLink>

                {/* Add more links here */}
            </ul>
        </div>

    )
}

export default Sidebar