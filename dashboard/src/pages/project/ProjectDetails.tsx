import { useParams } from 'react-router-dom'
import { useFrappeGetDoc } from 'frappe-react-sdk';
import { Spinner } from '../../components/ui/spinner';
import { Card, CardDescription, CardTitle } from '../../components/ui/card';
// import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from "../../components/ui/table"
import { Badge } from '../../components/ui/badge';
import { BadgeCheckIcon, CheckCircle, Circle, SignalHighIcon, SignalLowIcon, SignalMediumIcon } from 'lucide-react';
import ErrorAlert from '../../components/common/ErrorAlert';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '../../components/ui/accordion';

const ProjectDetails = () => {
    const { id } = useParams()

    const { data, isLoading, isValidating, error } = useFrappeGetDoc("Project", `${id}`)
    console.log(data);



    if (isLoading) {
        return <div className="w-screen h-screen flex items-center justify-center">Loading...</div>;
    }
    if (isValidating) {
        return <div className="w-screen h-screen flex items-center justify-center"><Spinner className="size-8" /></div>;
    }

    if (error) {
        return <div className="h-[80vh] flex items-center justify-center">
            <ErrorAlert message={error.message} exception={error.exception} />
        </div>;
    }

    return (
        <>
            <main className='px-20 mt-5'>

                <h1 className='text-center text-4xl font-bold mb-10' >project details</h1>
                <div className='flex flex-wrap justify-between gap-2 mb-5'>

                    <div className='w-[45%] max-w-1/2 '>
                        <Card className="dark:bg-gray-700 p-2 min-w-xs mb-2 gap-2">
                            <CardDescription>Project ID</CardDescription>
                            <CardTitle className="ml-5 font-semibold tabular-nums @[250px]/card:text-3xl">
                                {data.name}
                            </CardTitle>
                        </Card>

                        <Card className="dark:bg-gray-700 p-2 min-w-xs mb-2 gap-2">
                            <CardDescription className='pl--5'>project Title  <span className='text-red-800 font-bold'> *</span></CardDescription>
                            <CardTitle className="ml-5 font-semibold tabular-nums @[250px]/card:text-3xl">
                                {data.project_name}
                            </CardTitle>
                        </Card>

                        <Card className="dark:bg-gray-700 p-2 min-w-xs mb-2 gap-2">
                            <CardDescription>Status</CardDescription>
                            <CardTitle className="ml-5 font-semibold tabular-nums @[250px]/card:text-3xl">
                                {
                                    data.status === "Completed" ? <Badge variant="secondary" className=" text-sm bg-blue-500 text-white dark:bg-blue-600">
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

                        <Card className="dark:bg-gray-700 p-2 min-w-xs mb-2 gap-2">
                            <CardDescription>percent complete method</CardDescription>
                            <CardTitle className="ml-5 font-semibold tabular-nums @[250px]/card:text-3xl">
                                {data.percent_complete_method}
                            </CardTitle>
                        </Card>

                        <Card className="dark:bg-gray-700 p-2 min-w-xs mb-2 gap-2">
                            <CardDescription>Completed %</CardDescription>
                            <CardTitle className="ml-5 font-semibold tabular-nums @[250px]/card:text-3xl">
                                {data.percent_complete} %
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

                </div>

                <div>
                    <Accordion
                        type="multiple"
                        className="w-full border-y-4 p-2"
                    // defaultValue="item-1"
                    >

                        <AccordionItem value="item-1">
                            <AccordionTrigger className='text-lg'>Customer Details</AccordionTrigger>
                            <AccordionContent className="flex flex-wrap justify-between gap-4 text-balance">

                                <Card className="dark:bg-gray-700 p-2 min-w-xs mb-2 gap-2">

                                    <CardDescription>Customer name</CardDescription>
                                    <CardTitle className="ml-5 font-semibold tabular-nums @[250px]/card:text-3xl">
                                        {data.customer || "Not assigned"}
                                    </CardTitle>


                                </Card>

                                <Card className="dark:bg-gray-700 p-2 min-w-xs mb-2 gap-2">

                                    <CardDescription className='pl--5'>Sales Order</CardDescription>
                                    <CardTitle className="ml-5 font-semibold tabular-nums @[250px]/card:text-3xl">
                                        {data.sales_order || "Not assigned"}
                                        {/* {data.posting_time.split(".")[0]} */}
                                    </CardTitle>


                                </Card>


                            </AccordionContent>
                        </AccordionItem>

                        {data?.users.length >= 1 ?
                            <AccordionItem value="item-2">
                                <AccordionTrigger className='text-lg'> Users</AccordionTrigger>

                                <AccordionContent>

                                    {data?.users.map((everyUser: any, idx: number) => (
                                        <div key={idx} className='flex gap-3 justify-between'>

                                            <Card className="dark:bg-gray-700 p-2 mb-2 gap-2 w-[25%]">
                                                <CardDescription>Email</CardDescription>
                                                <CardTitle className="ml-5 mr-5 font-semibold tabular-nums @[250px]/card:text-3xl">
                                                    {everyUser.user}
                                                </CardTitle>
                                            </Card>

                                            <Card className="dark:bg-gray-700 p-2  mb-2 gap-2 w-[25%]">
                                                <CardDescription>Full Name</CardDescription>
                                                <CardTitle className="ml-5  mr-5 font-semibold tabular-nums @[250px]/card:text-3xl">
                                                    {everyUser.full_name}
                                                </CardTitle>
                                            </Card>

                                            <Card className="dark:bg-gray-700 p-2 mb-2 gap-2 w-[25%]">
                                                <CardDescription>Welcome Email Sent</CardDescription>
                                                <CardTitle className="text-center">
                                                    {everyUser.welcome_email_sent === 1 ?
                                                        <div className='flex items-center justify-evenly'> <CheckCircle /><p> true</p> </div>
                                                        :
                                                        <div className='flex items-center justify-evenly'> <Circle /><p> false</p> </div>

                                                    }
                                                </CardTitle>
                                            </Card>

                                            <Card className="dark:bg-gray-700 p-2 mb-2 gap-2 w-[25%]">
                                                <CardDescription>view attachments</CardDescription>
                                                <CardTitle className="text-center">
                                                    {everyUser.view_attachments === 1 ?
                                                        <div className='flex items-center justify-evenly'> <CheckCircle /><p> true</p> </div>
                                                        :
                                                        <div className='flex items-center justify-evenly'> <Circle /><p> false</p> </div>}
                                                </CardTitle>
                                            </Card>


                                            <Card className="dark:bg-gray-700 p-2 mb-2 gap-2 w-[25%]">
                                                <CardDescription>hide timesheets</CardDescription>
                                                <CardTitle className="text-center">
                                                    {everyUser.hide_timesheets === 1 ?
                                                        <div className='flex items-center justify-evenly'> <CheckCircle /><p> true</p> </div>
                                                        :
                                                        <div className='flex items-center justify-evenly'> <Circle /><p> false</p> </div>}
                                                </CardTitle>
                                            </Card>


                                        </div>
                                    ))}




                                </AccordionContent>
                            </AccordionItem>
                            :
                            null
                        }



                        <AccordionItem value="item-3">
                            <AccordionTrigger className='text-lg'>Notes</AccordionTrigger>
                            <AccordionContent className="flex flex-wrap justify-between gap-4 text-balance">
                                <Card className="dark:bg-gray-700 p-2 w-[100%] h-[200px] mb-2 gap-2">

                                    <CardDescription>Notes</CardDescription>
                                    <CardTitle className="ml-5 font-semibold tabular-nums @[250px]/card:text-3xl">
                                        {data.notes || "Empty Notes"}
                                    </CardTitle>


                                </Card>


                            </AccordionContent>
                        </AccordionItem>

                        <AccordionItem value="item-4">
                            <AccordionTrigger className='text-lg'>Costing and Billing</AccordionTrigger>
                            <AccordionContent className="flex flex-wrap justify-between gap-4 text-balance">

                                <Card className="dark:bg-gray-700 p-2 min-w-xs mb-2 gap-2">

                                    <CardDescription>Estimated Cost</CardDescription>
                                    <CardTitle className="ml-5 font-semibold tabular-nums @[250px]/card:text-3xl">
                                        {data.estimated_costing || "0.00"}
                                    </CardTitle>


                                </Card>

                                <Card className="dark:bg-gray-700 p-2 min-w-xs mb-2 gap-2">

                                    <CardDescription className='pl--5'>Total Sales Amount (via Sales Order)</CardDescription>
                                    <CardTitle className="ml-5 font-semibold tabular-nums @[250px]/card:text-3xl">
                                        {data.total_sales_amount || "0.00 ر س "}
                                    </CardTitle>

                                </Card>

                                <Card className="dark:bg-gray-700 p-2 min-w-xs mb-2 gap-2">

                                    <CardDescription className='pl--5'>Total Costing Amount (via Timesheet)</CardDescription>
                                    <CardTitle className="ml-5 font-semibold tabular-nums @[250px]/card:text-3xl">
                                        {data.total_costing_amount || "0.00 ر س "}
                                    </CardTitle>

                                </Card>

                                <Card className="dark:bg-gray-700 p-2 min-w-xs mb-2 gap-2">

                                    <CardDescription className='pl--5'>Total Billable Amount (via Timesheet)</CardDescription>
                                    <CardTitle className="ml-5 font-semibold tabular-nums @[250px]/card:text-3xl">
                                        {data.total_billable_amount || "0.00 ر س "}
                                    </CardTitle>

                                </Card>

                                <Card className="dark:bg-gray-700 p-2 min-w-xs mb-2 gap-2">

                                    <CardDescription className='pl--5'>Total Purchase Cost (via Purchase Invoice)</CardDescription>
                                    <CardTitle className="ml-5 font-semibold tabular-nums @[250px]/card:text-3xl">
                                        {data.total_purchase_cost || "0.00 ر س "}
                                    </CardTitle>

                                </Card>

                                <Card className="dark:bg-gray-700 p-2 min-w-xs mb-2 gap-2">

                                    <CardDescription className='pl--5'>Total Billed Amount (via Sales Invoice)</CardDescription>
                                    <CardTitle className="ml-5 font-semibold tabular-nums @[250px]/card:text-3xl">
                                        {data.total_billed_amount || "0.00 ر س "}
                                    </CardTitle>

                                </Card>

                                <Card className="dark:bg-gray-700 p-2 min-w-xs mb-2 gap-2">

                                    <CardDescription className='pl--5'>Company <span className='text-red-800 font-bold'> *</span></CardDescription>
                                    <CardTitle className="ml-5 font-semibold tabular-nums @[250px]/card:text-3xl">
                                        {data.company || ""}
                                    </CardTitle>

                                </Card>

                                <Card className="dark:bg-gray-700 p-2 min-w-xs mb-2 gap-2">

                                    <CardDescription className='pl--5'>Total Consumed Material Cost (via Stock Entry)</CardDescription>
                                    <CardTitle className="ml-5 font-semibold tabular-nums @[250px]/card:text-3xl">
                                        {data.total_consumed_material_cost || "0.00 ر س "}
                                    </CardTitle>

                                </Card>

                                <Card className="dark:bg-gray-700 p-2 min-w-xs mb-2 gap-2">

                                    <CardDescription className='pl--5'>Default Cost Center</CardDescription>
                                    <CardTitle className="ml-5 font-semibold tabular-nums @[250px]/card:text-3xl">
                                        {data.cost_center || "0.00 ر س "}
                                    </CardTitle>

                                </Card>



                            </AccordionContent>
                        </AccordionItem>


                    </Accordion>
                </div>

            </main>
        </>
    )
}

export default ProjectDetails