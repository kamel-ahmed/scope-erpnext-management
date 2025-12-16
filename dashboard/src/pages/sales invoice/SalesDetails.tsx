import { useParams } from 'react-router-dom'
import { useFrappeGetDoc } from 'frappe-react-sdk';
import { Spinner } from '../../components/ui/spinner';
import { Card, CardDescription, CardTitle } from '../../components/ui/card';
import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from "../../components/ui/table"
import ErrorAlert from '../../components/common/ErrorAlert';

const SalesDetails = () => {

    const { id } = useParams()

    const { data, isLoading, isValidating, error } = useFrappeGetDoc("Sales Invoice", `${id}`)
    // console.log(id);
    // console.log(data);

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
            <main className='mt-5'>
                <h1 className='text-center text-4xl font-bold mb-10' >Invoice details</h1>

                <div className='flex flex-wrap justify-evenly  gap-2'>

                    <div className='min-w-[300px]'>
                        <Card className="dark:bg-gray-700 p-2 min-w-xs mb-2 gap-2">
                            <CardDescription>Invoice Number</CardDescription>
                            <CardTitle className="ml-5 font-semibold tabular-nums @[250px]/card:text-3xl">
                                {data.name}
                            </CardTitle>
                        </Card>

                        <Card className="dark:bg-gray-700 p-2 min-w-xs mb-2 gap-2">
                            <CardDescription>Customer Name</CardDescription>
                            <CardTitle className="ml-5 font-semibold tabular-nums @[250px]/card:text-3xl">
                                {data.customer}
                            </CardTitle>
                        </Card>

                        <Card className="dark:bg-gray-700 p-2 min-w-xs mb-2 gap-2">
                            <CardDescription className='pl--5'>Company Name</CardDescription>
                            <CardTitle className="ml-5 font-semibold tabular-nums @[250px]/card:text-3xl">
                                {data.company}
                            </CardTitle>
                        </Card>

                    </div>
                    <div className='min-w-[300px]'>
                        <Card className="dark:bg-gray-700 p-2 min-w-xs mb-2 gap-2">

                            <CardDescription>Posting Date</CardDescription>
                            <CardTitle className="ml-5 font-semibold tabular-nums @[250px]/card:text-3xl">
                                {data.posting_date}
                            </CardTitle>


                        </Card>

                        <Card className="dark:bg-gray-700 p-2 min-w-xs mb-2 gap-2">

                            <CardDescription className='pl--5'>Posting Time</CardDescription>
                            <CardTitle className="ml-5 font-semibold tabular-nums @[250px]/card:text-3xl">
                                {data.posting_time.split(".")[0]}
                            </CardTitle>


                        </Card>

                        <Card className="dark:bg-gray-700 p-2 min-w-xs mb-2 gap-2">

                            <CardDescription>Payment Due Date</CardDescription>
                            <CardTitle className="ml-5 font-semibold tabular-nums @[250px]/card:text-3xl">
                                {data.due_date}
                            </CardTitle>


                        </Card>

                        <Card className="dark:bg-gray-700 p-2 min-w-xs mb-2 gap-2">

                            <CardDescription>Customer Name</CardDescription>
                            <CardTitle className="ml-5 font-semibold tabular-nums @[250px]/card:text-3xl">
                                {data.customer}
                            </CardTitle>


                        </Card>
                    </div>
                    <div className='min-w-[300px]'>
                        <Card className="dark:bg-gray-700 p-2 min-w-xs mb-2 gap-2">

                            <CardDescription>Customer Name</CardDescription>
                            <CardTitle className="ml-5 font-semibold tabular-nums @[250px]/card:text-3xl">
                                {data.customer}
                            </CardTitle>


                        </Card>

                        <Card className="dark:bg-gray-700 p-2 min-w-xs mb-2 gap-2">

                            <CardDescription className='pl--5'>Company Name</CardDescription>
                            <CardTitle className="ml-5 font-semibold tabular-nums @[250px]/card:text-3xl">
                                {data.company}
                            </CardTitle>


                        </Card>

                        <Card className="dark:bg-gray-700 p-2 min-w-xs mb-2 gap-2">

                            <CardDescription>Customer Name</CardDescription>
                            <CardTitle className="ml-5 font-semibold tabular-nums @[250px]/card:text-3xl">
                                {data.customer}
                            </CardTitle>


                        </Card>

                        <Card className="dark:bg-gray-700 p-2 min-w-xs mb-2 gap-2">

                            <CardDescription>Customer Name</CardDescription>
                            <CardTitle className="ml-5 font-semibold tabular-nums @[250px]/card:text-3xl">
                                {data.customer}
                            </CardTitle>


                        </Card>
                    </div>

                </div>

                <div className='w-[90%] m-auto'>
                    <h1>Items</h1>
                    <Table className="dark:bg-gray-700 border mt-5">
                        <TableCaption>A list of your item in Sales Invoice.</TableCaption>
                        <TableHeader>
                            <TableRow>
                                {/* <TableHead className="text-center">num</TableHead> */}
                                <TableHead className="w-[200px]">No.</TableHead>
                                <TableHead>Item code</TableHead>
                                <TableHead >Quantity</TableHead>
                                <TableHead >Rate (SAR)</TableHead>
                                {/* <TableCell className="text-right">percent complete</TableCell> */}
                                <TableHead >Grand Tatal</TableHead>

                            </TableRow>
                        </TableHeader>

                        {data.items && data.items.length > 0 ?

                            (data?.items?.map((item: any) => (
                                <TableBody key={item.item_code}>
                                    <TableRow>
                                        {/* <TableCell className="text-center font-bold">{index + 1}</TableCell> */}

                                        <TableCell className="font-medium">{item.idx}</TableCell>
                                        <TableCell>{item.item_code}</TableCell>
                                        <TableCell>{item.qty}</TableCell>
                                        <TableCell>{item.rate}</TableCell>
                                        <TableCell>{item.net_amount}</TableCell>

                                    </TableRow>
                                </TableBody>
                            )))
                            :
                            (
                                <TableBody>
                                    <TableRow>
                                        <TableCell colSpan={7} className="text-center text-gray-500 py-4">
                                            There is no items
                                        </TableCell>
                                    </TableRow>
                                </TableBody>
                            )
                        }
                    </Table>

                    <div className='flex justify-around'>
                        <h2 className='text-lg font-bold'>total Quantity: {data.total_qty}</h2>
                        <h2 className='text-lg font-bold'>total Amount: {data.total}</h2>
                    </div>

                </div>



            </main>
        </>
    )
}

export default SalesDetails