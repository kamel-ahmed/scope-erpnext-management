import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '../../components/ui/card'
import { Label } from '../../components/ui/label'
import { Input } from '../../components/ui/input'
import { Button } from '../../components/ui/button'


const ForgetPassword = () => {

    const [userName , setUserName] = useState("")

    return (
        <div className=' h-screen flex flex-row items-center justify-center bg-linear-to-b/srgb from-indigo-500 to-teal-500'>
            <Card className="w-full dark:bg-gray-800  min-w-[30%] max-w-[40%] border-2  flex flex-col pt-20 border-none shadow-none rounded-xl shadow-2xl opacity-80">
                <CardHeader>
                    <CardTitle className="text-center">Forget Password</CardTitle>
                    <CardDescription className='m-auto'>
                        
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
                                    autoComplete="username"
                                    value={userName}
                                    onChange={(e) => setUserName(e.target.value)}


                                />
                            </div>
                            
                        </div>
                    </form>
                </CardContent>
                <CardFooter className="flex-col gap-2">
                    <Button
                        type="submit" 
                        className="w-30"
                        onClick={()=>console.log(userName)}
                    >
                        Reset Password
                    </Button>
                </CardFooter>
                    <div className="flex justify-center mt-2 underline">
                        <Link to="/">Back Home</Link>
                    </div>
            </Card>

            {/* <Card className="w-full max-w-[30%]  border-2 border-none shadow-none rounded-l-none h-[55%] border-2 bg-gray-300 opacity-60 bg-[url(https://img.freepik.com/free-vector/gradient-erp-illustration_23-2149379179.jpg?semt=ais_incoming&w=740&q=80)] bg-cover">
                <h1 className="text-white text-2xl text-center italic m-[-15px]"> Welcome to ERPNext</h1>

            </Card> */}
            
        </div>
    )
}

export default ForgetPassword