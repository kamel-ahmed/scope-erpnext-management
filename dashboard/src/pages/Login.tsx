import { useState } from "react"
import { Button } from "../components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "../components/ui/card"
import { Input } from "../components/ui/input"
import { Label } from "../components/ui/label"
import { useFrappeAuth } from "frappe-react-sdk"
import { Spinner } from "../components/ui/spinner"
import { toast } from "sonner"
import { Link } from "react-router-dom"

const Login = () => {

    const { currentUser, isLoading, isValidating, login, logout } = useFrappeAuth()
    const [userName, setUserName] = useState("")
    const [password, setPassword] = useState("")

    const handelLogin = () => {
        login({
            username: userName,
            password: password,
        }).then(() => {
            toast.success("you loged in sussesfully")
        }).catch((error) => {
            toast.warning(error.message)
        })
    }

    if (isValidating) {
        return <div className="w-screen h-screen flex items-center justify-center"><Spinner className="size-8" /></div>;
    }
    if (isLoading) {
        return <div className="w-screen h-screen flex items-center justify-center">loading...</div>;
    }

    return (
        <div className="w-screen h-screen flex items-center justify-center">
            {currentUser ?
                <>

                    <div className="w-screen h-screen flex flex-col items-center justify-center">

                        <p>Go To <Link to={"/project"} className="p-2 bg-gray-200">Projects</Link></p>

                        <h1>you loged in by {currentUser}... </h1> <br></br>
                        <Button onClick={() => logout()
                            .then(() => { toast.success("loggedOut") })
                            .catch((error) => {
                                toast.error(error.message)
                            })
                        } >
                            Logout
                        </Button>
                    </div>
                </>
                :
                <Card className="w-full max-w-sm">
                    <CardHeader>
                        <CardTitle className="text-center">Login to your account</CardTitle>
                        <CardDescription>
                            Enter your email below to login to your account
                        </CardDescription>

                    </CardHeader>
                    <CardContent>
                        <form>
                            <div className="flex flex-col gap-6">
                                <div className="grid gap-2">
                                    <Label htmlFor="email">Email</Label>
                                    <Input
                                        id="email"
                                        type="email"
                                        placeholder="m@example.com"
                                        value={userName}
                                        onChange={(e) => setUserName(e.target.value)}


                                    />
                                </div>
                                <div className="grid gap-2">
                                    <div className="flex items-center">
                                        <Label htmlFor="password">Password</Label>

                                    </div>
                                    <Input
                                        id="password"
                                        type="password"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}

                                    />
                                </div>
                            </div>
                        </form>
                    </CardContent>
                    <CardFooter className="flex-col gap-2">
                        <Button onClick={handelLogin} type="submit" className="w-30">
                            Login
                        </Button>
                    </CardFooter>
                </Card>
            }
        </div>
    )
}

export default Login