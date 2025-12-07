import { useParams } from 'react-router-dom'
import { useFrappeGetDoc } from 'frappe-react-sdk';
import { Spinner } from '../../components/ui/spinner';
import { Card, CardDescription, CardTitle } from '../../components/ui/card';
// import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from "../../components/ui/table"
import { Badge } from '../../components/ui/badge';
import { BadgeCheckIcon, SignalHighIcon, SignalLowIcon, SignalMediumIcon } from 'lucide-react';

const ProjectDetails = () => {
    const { id } = useParams()

    const { data, isLoading, isValidating, error } = useFrappeGetDoc("Project", `${id}`)
    console.log(id);
    console.log(data);

    if (isLoading) {
        return <div className="w-screen h-screen flex items-center justify-center">Loading...</div>;
    }
    if (isValidating) {
        return <div className="w-screen h-screen flex items-center justify-center"><Spinner className="size-8" /></div>;
    }

    if (error) {
        return <>{JSON.stringify(error)}</>;
    }

    return (
        <>
            <main className='mt-5'>

                <h1 className='text-center text-4xl font-bold mb-10' >project details</h1>
                <div className='flex flex-wrap justify-evenly  gap-2'>

                    <div className='w-[45%] max-w-1/2 '>
                        <Card className="dark:bg-gray-700 p-2 min-w-xs mb-2 gap-2">
                            <CardDescription>Project ID</CardDescription>
                            <CardTitle className="ml-5 font-semibold tabular-nums @[250px]/card:text-3xl">
                                {data.name}
                            </CardTitle>
                        </Card>

                        <Card className="dark:bg-gray-700 p-2 min-w-xs mb-2 gap-2">
                            <CardDescription className='pl--5'>project Title</CardDescription>
                            <CardTitle className="ml-5 font-semibold tabular-nums @[250px]/card:text-3xl">
                                {data.project_name}
                            </CardTitle>
                        </Card>

                        <Card className="dark:bg-gray-700 p-2 min-w-xs mb-2 gap-2">
                            <CardDescription>Status</CardDescription>
                            <CardTitle className="ml-5 font-semibold tabular-nums @[250px]/card:text-3xl">
                                {
                                    data.status === "Completed" ? <Badge  variant="secondary" className=" text-sm bg-blue-500 text-white dark:bg-blue-600">
                                        <BadgeCheckIcon />
                                        Completed
                                    </Badge>
                                        :
                                        data.status === "Open" ? <Badge className='text-sm' variant="secondary">Open</Badge> : <Badge className='text-sm' >Cancelled</Badge>
                                }
                            </CardTitle>
                        </Card>

                        <Card className="dark:bg-gray-700 p-2 min-w-xs mb-2 gap-2">
                            <CardDescription>IsActive?</CardDescription>
                            <CardTitle className="ml-5 font-semibold tabular-nums @[250px]/card:text-3xl">
                                {data.is_active}
                            </CardTitle>
                        </Card>


                    </div>


                    <div className='w-[45%] max-w-1/2 '>
                        <Card className="dark:bg-gray-700 p-2 min-w-xs mb-2 gap-2">

                            <CardDescription>expected start date</CardDescription>
                            <CardTitle className="ml-5 font-semibold tabular-nums @[250px]/card:text-3xl">
                                {data.expected_start_date || "not selected"}
                            </CardTitle>


                        </Card>

                        <Card className="dark:bg-gray-700 p-2 min-w-xs mb-2 gap-2">

                            <CardDescription className='pl--5'>expected end date</CardDescription>
                            <CardTitle className="ml-5 font-semibold tabular-nums @[250px]/card:text-3xl">
                                {data.expected_end_date || "not selected"}
                                {/* {data.posting_time.split(".")[0]} */}
                            </CardTitle>


                        </Card>

                        <Card className="dark:bg-gray-700 p-2 min-w-xs mb-2 gap-2">

                            <CardDescription>Priority</CardDescription>
                            <CardTitle className="ml-5 font-semibold tabular-nums @[250px]/card:text-3xl">
                                {data.priority === "High" ? <Badge className='text-sm' variant="destructive"><SignalHighIcon /> high</Badge>
                                    :
                                    data.priority === "Medium" ? <Badge className='text-sm' variant="secondary"><SignalMediumIcon /> Medium</Badge>
                                        :
                                        <Badge className='text-sm'> <SignalLowIcon /> Low</Badge>}
                            </CardTitle>
                        </Card>

                        <Card className="dark:bg-gray-700 p-2 min-w-xs mb-2 gap-2">

                            <CardDescription>day to send</CardDescription>
                            <CardTitle className="ml-5 font-semibold tabular-nums @[250px]/card:text-3xl">
                                {data.day_to_send}
                            </CardTitle>


                        </Card>
                    </div>


                    <div className='w-[45%] max-w-1/2  min-w-30'>
                        <Card className="dark:bg-gray-700 p-2 min-w-xs mb-2 gap-2">

                            <CardDescription>Customer Name</CardDescription>
                            <CardTitle className="ml-5 font-semibold tabular-nums @[250px]/card:text-3xl">
                                demo
                            </CardTitle>


                        </Card>

                        <Card className="dark:bg-gray-700 p-2 min-w-xs mb-2 gap-2">

                            <CardDescription className='pl--5'>Company Name</CardDescription>
                            <CardTitle className="ml-5 font-semibold tabular-nums @[250px]/card:text-3xl">
                                demo
                            </CardTitle>


                        </Card>

                        <Card className="dark:bg-gray-700 p-2 min-w-xs mb-2 gap-2">

                            <CardDescription>Customer Name</CardDescription>
                            <CardTitle className="ml-5 font-semibold tabular-nums @[250px]/card:text-3xl">
                                demo
                            </CardTitle>


                        </Card>

                        <Card className="dark:bg-gray-700 p-2 min-w-xs mb-2 gap-2">

                            <CardDescription>Customer Name</CardDescription>
                            <CardTitle className="ml-5 font-semibold tabular-nums @[250px]/card:text-3xl">
                                demo
                            </CardTitle>


                        </Card>
                    </div>

                </div>

                {/* <div className='w-[90%] m-auto'>
                    <h1>Items</h1>

                    <div className='flex justify-around'>
                        <h2 className='text-lg font-bold'>total Quantity: {data.total_qty}</h2>
                        <h2 className='text-lg font-bold'>total Amount: {data.total}</h2>
                    </div>

                </div> */}



            </main>
        </>
    )
}

export default ProjectDetails