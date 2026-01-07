import { useFrappeGetDocList, type Filter } from "frappe-react-sdk"
import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow, } from "../../components/ui/table"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue, } from "../../components/ui/select"
import { Link, NavLink } from "react-router-dom";
import { useMemo, useState } from "react";
import { SearchIcon } from "lucide-react";
import { Badge } from "../../components/ui/badge";
import Pagination from "../../components/common/pagination/Pagination";
import ErrorAlert from "../../components/common/ErrorAlert";
import { useDebounce } from "use-debounce";


const SalesInvoice = () => {

    const [status, setStatus] = useState("")
    const [search, setSearch] = useState("")
    const [debounce] = useDebounce(search, 1000)


    const [pageLimitStart, setPageLimitStart] = useState(0)

    const filters = useMemo(() => {
        const f: Filter[] = []
        if (status) {
            f.push(['status', '=', status])
        }
        return f

    }, [status])

 
    const { data, error } = useFrappeGetDocList("Sales Invoice", {
        fields: ['*'],
        filters: filters,
        limit: 10,
        limit_start: pageLimitStart,


        orFilters: debounce ? [
            ["name", "like", `%${debounce}%`],
            ["title", "like", `%${debounce}%`]
        ] : [],
    }, [debounce, status, pageLimitStart])

    if (error) {
        return <div className="h-[80vh] flex items-center justify-center">
            <ErrorAlert message={error.message} exception={error.exception} />
        </div>;
    }



    return (
        <>

            <div className="w-[90%] m-auto ">
                <h1 className="scroll-m-20 text-3xl font-bold tracking-tight text-center mt-5">
                    Sales Invoice
                </h1>



                <div className="my-5 flex  justify-between gap-4">

                    <div className="flex align-center items-center gap-5">

                        <Select
                            onValueChange={setStatus}
                            value={status}
                        >
                            <SelectTrigger className="w-[180px]">
                                <SelectValue placeholder="Invoice Status" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem> All </SelectItem>
                                <SelectItem value="Draft">Draft</SelectItem>
                                <SelectItem value="Overdue">Overdue</SelectItem>
                                <SelectItem value="Paid">Paid</SelectItem>
                                <SelectItem value="Unpaid">Unpaid</SelectItem>
                                <SelectItem value="Cancelled">Cancelled</SelectItem>
                            </SelectContent>
                        </Select>


                        <SearchIcon size={18} className="align-center" />
                        <input
                            className="border rounded pl-2 text-sm p-2 w-[250px]"
                            placeholder="search by ID or Title"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                    </div>

                    <Pagination
                        doctype="Sales Invoice"
                        pageLimitStart={pageLimitStart}
                        filters={filters}
                        setPageLimitStart={setPageLimitStart}
                    />



                </div>




                <Table className=" border mt-5">
                    <TableCaption>A list of your system Sales Invoice.</TableCaption>
                    <TableHeader>
                        <TableRow>
                            {/* <TableHead className="text-center">num</TableHead> */}
                            <TableHead className="w-[200px]">ID</TableHead>
                            <TableHead>Title</TableHead>
                            <TableHead >Status</TableHead>
                            <TableHead >Customer</TableHead>
                            <TableHead >Grand Tatal</TableHead>
                            <TableCell className="text-right">percent complete</TableCell>

                        </TableRow>
                    </TableHeader>

                    {data && data.length > 0 ?

                        (data?.map((invoice) => (
                            <TableBody key={invoice.name}>
                                <TableRow>
                                    {/* <TableCell className="text-center font-bold">{idx}</TableCell> */}

                                    <TableCell className="font-medium ">
                                        <NavLink to={invoice.name}> {invoice.name} </NavLink>
                                    </TableCell>
                                    <TableCell>{invoice.title}</TableCell>
                                    <TableCell >
                                        {
                                            invoice.status === "Paid" ? <Badge variant="secondary" className="bg-blue-500 text-white dark:bg-blue-600">
                                                {/* <BadgeCheckIcon /> */}
                                                Paid
                                            </Badge>
                                                :
                                                invoice.status === "Overdue" ? <Badge variant="secondary">Overdue</Badge>
                                                    :
                                                    invoice.status === "Draft" ? <Badge variant="destructive">Draft</Badge>
                                                        : invoice.status === "Unpaid" ? <Badge>unpaid</Badge> : <Badge>Cancelled</Badge>
                                        }
                                    </TableCell>

                                    <TableCell >{invoice.customer}</TableCell>
                                    {/* <TableCell className="text-center">{invoice.priority === "High" ? <Badge variant="destructive"><SignalHighIcon /> high</Badge>
                                        :
                                        invoice.priority === "Medium" ? <Badge variant="secondary"><SignalMediumIcon /> Medium</Badge> 
                                        :
                                        <Badge > <SignalLowIcon /> Low</Badge>}</TableCell> */}

                                    <TableCell >{invoice.grand_total} {invoice.currency}</TableCell>
                                    <TableCell className="text-right">{invoice.percent_complete ? invoice.percent_complete : 0} %</TableCell>
                                </TableRow>
                            </TableBody>
                        )))
                        :
                        (
                            <TableBody>
                                <TableRow>
                                    <TableCell colSpan={7} className="text-center text-gray-500 py-4">
                                        There is no {status} data
                                    </TableCell>
                                </TableRow>
                            </TableBody>
                        )
                    }
                </Table>

                <Link to={"/"}>back home</Link>
            </div>
        </>
    )
}

export default SalesInvoice