// import Nav from '../components/common/Nav'
import { useFrappeGetDocCount } from 'frappe-react-sdk'
import { Card, CardDescription, CardHeader, CardTitle } from '../components/ui/card'
import DashboardChart from '../components/common/charts/DashboardChart'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '../components/ui/accordion'



const Dashboard = () => {

    const { data: project } = useFrappeGetDocCount("Project")
    const { data: customer } = useFrappeGetDocCount("Customer")
    const { data: user } = useFrappeGetDocCount("User")
    const { data: currency } = useFrappeGetDocCount("Currency")
    const { data: salesInvoices } = useFrappeGetDocCount("Sales Invoice")
    const { data: purchaseInvoice } = useFrappeGetDocCount("Purchase Invoice")
    const { data: task } = useFrappeGetDocCount("Task")


    // if (isValidating) {
    //     return <div className="w-screen h-screen flex items-center justify-center"><Spinner className="size-8" /></div>;
    // }
    // if (isLoading) {
    //     return <div className="w-screen h-screen flex items-center justify-center">loading...</div>;
    // }

    return (
        <>

            <div className="w-[90%] mx-auto">
                <div className='my-5'>
                    <Accordion
                        type="single"
                        collapsible
                        className="w-full border-b-3 p-2"
                        defaultValue="item-1"
                    >

                        <AccordionItem value="item-1" >
                            <AccordionTrigger className='hover:no-underline'>count chart</AccordionTrigger>
                            <AccordionContent className="flex flex-wrap justify-between gap-4 text-balance">



                                <DashboardChart />


                            </AccordionContent>
                        </AccordionItem>
                    </Accordion>



                </div>

                <div className=" mt-5 flex flex-row flex-wrap justify-between gap-4  ">
                    {/* Projects */}
                    <Card className="dark:bg-gray-700 w-[25%] min-w-xs mb-5">
                        <CardHeader>
                            <CardDescription>Total Projects</CardDescription>
                            <CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
                                {project ?? 0}
                            </CardTitle>

                        </CardHeader>
                        {/* <CardFooter className="flex-col items-start gap-1.5 text-xs">
                            <div className="line-clamp-1 flex gap-2 font-medium">
                                Trending up this month <TrendingUp className="size-4" />
                            </div>
                            <div className="text-muted-foreground">
                                Visitors for the last 6 months
                            </div>
                        </CardFooter> */}
                    </Card>
                    {/* tasks */}
                    <Card className="dark:bg-gray-700 w-[25%] min-w-xs mb-5">
                        <CardHeader>
                            <CardDescription>Total Tasks</CardDescription>
                            <CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
                                {task}
                            </CardTitle>

                        </CardHeader>

                    </Card>
                    {/* saies invoice */}
                    <Card className="dark:bg-gray-700 w-[25%] min-w-xs mb-5">
                        <CardHeader>
                            <CardDescription>Sales Invoices</CardDescription>
                            <CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
                                {salesInvoices}
                            </CardTitle>

                        </CardHeader>

                    </Card>
                    {/* Customers */}
                    <Card className="dark:bg-gray-700 w-[25%] min-w-xs mb-5">
                        <CardHeader>
                            <CardDescription>Total Customers</CardDescription>
                            <CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
                                {customer ?? 0}
                            </CardTitle>

                        </CardHeader>

                    </Card>
                    {/* Users */}
                    <Card className="dark:bg-gray-700 w-[25%] min-w-xs mb-5">
                        <CardHeader>
                            <CardDescription>Total Users</CardDescription>
                            <CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
                                {user ?? 0}
                            </CardTitle>

                        </CardHeader>

                    </Card>
                    {/* Currency */}
                    <Card className="dark:bg-gray-700 w-[25%] min-w-xs mb-5">
                        <CardHeader>
                            <CardDescription>Avilable currency </CardDescription>
                            <CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
                                {currency ?? 0}
                            </CardTitle>


                        </CardHeader>

                    </Card>
                    {/* Purchase Invoice */}
                    <Card className="dark:bg-gray-700 w-[25%] min-w-xs mb-5">
                        <CardHeader>
                            <CardDescription>Purchase Invoice</CardDescription>
                            <CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
                                {purchaseInvoice}
                            </CardTitle>

                        </CardHeader>

                    </Card>
                </div>

            </div>
        </>
    )
}

export default Dashboard