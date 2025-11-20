import { Link, useNavigate } from "react-router-dom"
import { Button } from "../ui/button"
import { useFrappeAuth } from "frappe-react-sdk"
import { toast } from "sonner"
import { LogOut } from "lucide-react"


const Nav = () => {
    const { logout } = useFrappeAuth()
    const navigate = useNavigate()
    
    return (
        <div className="bg-gray-600 p-4 ">
            <div className=" flex justify-between items-center px-20">
                <div>
                    <Link className="text-white p-2 mx-3 rounded-xl hover:bg-gray-300" to={"/"}>Home</Link> 
                    <Link className="text-white p-2 mx-3 rounded-xl hover:bg-gray-300" to={"/project"}>Projects</Link>

                </div>
                <div>
                    <Button 
                        className="bg-red-500 text-black hover:bg-red-700 cursor-pointer"
                        onClick={() => logout()
                            .then(() => { toast.warning("goodbye ...") })
                            .then(()=>navigate("/"))
                            .catch((error) => {
                                toast.error(error.message)
                            })
                        } >
                            <LogOut/>
                            LogOut
                        </Button>
                </div>
            </div>
        </div>
    )
}

export default Nav