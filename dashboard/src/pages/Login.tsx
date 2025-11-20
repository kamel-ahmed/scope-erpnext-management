import { useState } from "react"
import { Button } from "../components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "../components/ui/card"
import { Input } from "../components/ui/input"
import { Label } from "../components/ui/label"
import { useFrappeAuth } from "frappe-react-sdk"
import { Spinner } from "../components/ui/spinner"
import { toast } from "sonner"
import Home from "./Home"
import { Eye, EyeOff } from "lucide-react"

const Login = () => {

    const { currentUser, isLoading, isValidating, login } = useFrappeAuth()
    const [userName, setUserName] = useState("")
    const [password, setPassword] = useState("")
    const [showPassword, setShowPassword] = useState(false)

    // login function
    const handelLogin = () => {
        login({
            username: userName,
            password: password,
        }).then(() => {
            toast.success("you loged in sussesfully")
        }).catch((error) => {
            toast.error(error.message)
        })
    }

    // show password function
    const viewPassword = () => {
        setShowPassword(!showPassword)
    }

    if (isValidating) {
        return <div className="w-screen h-screen flex items-center justify-center"><Spinner className="size-8" /></div>;
    }
    if (isLoading) {
        return <div className="w-screen h-screen flex items-center justify-center">loading...</div>;
    }

    return (
        <div className=" h-screen items-center justify-center bg-gray-200 ">

            {currentUser ?
                <>
                    <div>
                        <Home />

                    </div>

                </>
                :
                <div className="w- h-screen flex flex-row items-center justify-center bg-linear-to-b/srgb from-indigo-500 to-teal-500 
                bg-[url(https://t4.ftcdn.net/jpg/03/57/34/39/240_F_357343965_u58BFcRrziBVMqgt6liwPHJKcIjHsPnc.jpg)] bg-cover  ">


                    <Card className="w-full max-w-[40%] border-2 h-[55%] flex flex-col pt-20 border-none shadow-none rounded-r-none shadow-2xl opacity-85">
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
                                    <div className="grid gap-2 relative">
                                        <div className="flex items-center">
                                            <Label htmlFor="password">Password</Label>

                                        </div>
                                        <Input
                                            id="password"
                                            type={showPassword ? "text" : "password"}
                                            value={password}
                                            onChange={(e) => setPassword(e.target.value)}
                                        />
                                        {
                                            password === "" ?
                                                <Eye className="absolute bottom-2 right-3"
                                                    size={20}
                                                    onClick={viewPassword}
                                                />
                                                :
                                                (
                                                    showPassword === true ?
                                                        <EyeOff className="absolute bottom-2 right-3"
                                                            size={20}
                                                            onClick={viewPassword}
                                                        />
                                                        :
                                                        <Eye className="absolute bottom-2 right-3"
                                                            size={20}
                                                            onClick={viewPassword}
                                                        />
                                                )
                                        }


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

                    <Card className="w-full max-w-[30%]  border-2 border-none shadow-none rounded-l-none h-[55%] border-2 bg-gray-300 opacity-60 bg-[url(https://img.freepik.com/free-vector/gradient-erp-illustration_23-2149379179.jpg?semt=ais_incoming&w=740&q=80)] bg-cover">
                        <h1 className="text-white text-2xl text-center italic m-[-15px]"> Welcome to ERPNext</h1>

                    </Card>

                </div>
            }
        </div>
    )
}

export default Login