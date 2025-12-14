import { Link, Meta, NavLink, useNavigate } from "react-router-dom"
import { Button } from "../ui/button"
import { useFrappeAuth } from "frappe-react-sdk"
import { toast } from "sonner"
import { LogOut } from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar"
import MoodToggle from "../theme_provider/MoodToggle"
import { Spinner } from "../ui/spinner"


const Nav = () => {
    const { currentUser,isLoading, isValidating, logout } = useFrappeAuth()

    const navigate = useNavigate()

    if (isLoading) {
        return <div className="w-screen h-screen flex items-center justify-center"><Spinner className="size-8" /></div>;
    }
    if (isValidating) {
        return <div className="w-screen h-screen flex items-center justify-center"><Spinner className="size-8" /></div>;
    }
    // if (error) {
    //     return <>{JSON.stringify(error)}</>;
    // }

    return (
        <div className="border dark:bg-gray-700 bg-sky-50 w-[100%] p-4 ">
            <div className=" flex justify-between items-center px-5">
                <div>

                    <MoodToggle  />

                    <Link className=" p-2 mx-3 rounded-xl hover:text-red-400" to={"/"}>Dashboard</Link>
                    {/* <Link className=" p-2 mx-3 rounded-xl hover:text-red-400" to={"/project"}>Projects</Link>
                    <Link className=" p-2 mx-3 rounded-xl hover:text-red-400" to={"/sales-invoice"}>Sales invoice</Link> */}

                </div>
                <div className="flex items-center gap-5">

                    <NavLink to={"/user-profile"}>
                        <Avatar className="inline-block items-center">
                            <AvatarImage src="{data.user_image}" />
                            <AvatarFallback>{currentUser?.slice(0, 1)}</AvatarFallback>
                        </Avatar>
                    </NavLink>
                    
                    <a href="/apps">Apps</a>

                    <Button
                        className="bg-red-500 text-black hover:bg-red-700 cursor-pointer"
                        onClick={() => logout()
                            .then(() => { toast.warning("goodbye ...") })
                            .then(() => navigate("/"))
                            .catch((error) => {
                                toast.error(error.message)
                            })
                        } >

                        <LogOut />
                        {/* LogOut */}
                    </Button>

                </div>
            </div>
        </div>
    )
}

export default Nav