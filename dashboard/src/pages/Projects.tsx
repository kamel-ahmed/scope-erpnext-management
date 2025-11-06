import { useFrappeGetDocList } from "frappe-react-sdk"
import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow, } from "../components/ui/table"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue, } from "../components/ui/select"
import { Link } from "react-router-dom";
import { useState } from "react";
import Nav from "../components/common/Nav";
import { Spinner } from "../components/ui/spinner";

const Projects = () => {

  const [status, setStatus] = useState("")

  const { data, isValidating, error } = useFrappeGetDocList("Project", {
    fields: ['name', 'project_name', 'status', 'priority', 'expected_start_date', 'expected_end_date', 'percent_complete'],
    filters: status ? [["status", "=", status]] : undefined
  })

  // console.log(data);


  // Static Demo Data
  // const invoices = [
  //   {
  //     invoice: "INV001",
  //     paymentStatus: "Paid",
  //     totalAmount: "$250.00",
  //     paymentMethod: "Credit Card",
  //   },
  //   {
  //     invoice: "INV002",
  //     paymentStatus: "Pending",
  //     totalAmount: "$150.00",
  //     paymentMethod: "PayPal",
  //   },
  //   {
  //     invoice: "INV003",
  //     paymentStatus: "Unpaid",
  //     totalAmount: "$350.00",
  //     paymentMethod: "Bank Transfer",
  //   },
  //   {
  //     invoice: "INV004",
  //     paymentStatus: "Paid",
  //     totalAmount: "$450.00",
  //     paymentMethod: "Credit Card",
  //   },
  //   {
  //     invoice: "INV005",
  //     paymentStatus: "Paid",
  //     totalAmount: "$550.00",
  //     paymentMethod: "PayPal",
  //   },
  //   {
  //     invoice: "INV006",
  //     paymentStatus: "Pending",
  //     totalAmount: "$200.00",
  //     paymentMethod: "Bank Transfer",
  //   },
  //   {
  //     invoice: "INV007",
  //     paymentStatus: "Unpaid",
  //     totalAmount: "$300.00",
  //     paymentMethod: "Credit Card",
  //   },
  // ]

  if (isValidating) {
    return <div className="w-screen h-screen flex items-center justify-center"><Spinner className="size-8" /></div>;
  }
  if (error) {
    return <>{JSON.stringify(error)}</>;
  }

  return (
    <>
      <Nav />

      <div className="w-[85%] m-auto ">
        <h1 className="scroll-m-20 text-3xl  font-extrabold tracking-tight text-balance">
          Projects
        </h1>
        <div className="my-5">

          <Select
            onValueChange={setStatus}
            value={status}
          >
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Project Status" />
            </SelectTrigger>
            <SelectContent>
              {/* <SelectItem >All</SelectItem> */}
              <SelectItem value="Open">Open</SelectItem>
              <SelectItem value="Completed">Completed</SelectItem>
              <SelectItem value="Cancelled">Cancelled</SelectItem>
            </SelectContent>
          </Select>
        </div>


        <Table className=" border">
          <TableCaption>A list of your system projects.</TableCaption>
          <TableHeader>
            <TableRow>
              <TableHead className="w-[200px]">ID</TableHead>
              <TableHead>Titel</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Priority</TableHead>
              <TableHead>expected_start_date</TableHead>
              <TableHead>expected_end_date</TableHead>
              <TableCell className="text-right">percent complete</TableCell>

            </TableRow>
          </TableHeader>

          {data && data.length > 0 ?

            (data?.map((project) => (
              <TableBody key={project.name}>
                <TableRow>
                  <TableCell className="font-medium">{project.name}</TableCell>
                  <TableCell>{project.project_name}</TableCell>
                  <TableCell>{project.status}</TableCell>
                  <TableCell>{project.priority}</TableCell>
                  <TableCell>{project.expected_start_date ? project.expected_start_date : "not selected"}</TableCell>
                  <TableCell>{project.expected_end_date ? project.expected_end_date : "not selected"}</TableCell>
                  <TableCell className="text-right">{project.percent_complete}</TableCell>
                </TableRow>
              </TableBody>
            )))
            :
            (
              <TableBody>
                <TableRow>
                  <TableCell colSpan={7} className="text-center text-gray-500 py-4">
                    There is no data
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

export default Projects