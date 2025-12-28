import { useFrappeGetDocList, type Filter } from "frappe-react-sdk"
import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow, } from "../../components/ui/table"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue, } from "../../components/ui/select"
import { Link, NavLink } from "react-router-dom";
import { useMemo, useState } from "react";
import { BadgeCheckIcon, SearchIcon, SignalHighIcon, SignalLowIcon, SignalMediumIcon } from "lucide-react";
import { Badge } from "../../components/ui/badge";
import Pagination from "../../components/common/pagination/Pagination";
import CreateProjectButton from "../../components/features/projects/CreateProjectButton";
import ErrorAlert from "../../components/common/ErrorAlert";
import type { Project } from "../../types/Projects/Project";
import { useDebounce } from "use-debounce"

const Projects = () => {

  const [status, setStatus] = useState("")
  const [Priority, setPriority] = useState("")
  const [search, setSearch] = useState("")

  const [debounce] = useDebounce(search, 1000)

  const [pageLimitStart, setPageLimitStart] = useState(0)

  const filters = useMemo(() => {
    const f: Filter[] = []
    if (status) {
      f.push(['status', '=', status])
    }
    if (Priority) {
      f.push(["priority", "=", Priority])
    }
    return f

  }, [status, Priority])

  // "frappe.exceptions.DataError: Field not permitted in query: "


  const { data, error, mutate } = useFrappeGetDocList<Project>("Project", {
    fields: ['name', 'project_name', 'status', 'expected_start_date', 'expected_end_date', 'priority', 'percent_complete'],
    filters: filters,
    limit: 10,
    limit_start: pageLimitStart,

    orFilters: debounce ? [
      ["name", "like", `%${debounce}%`],
      ["project_name", "like", `%${debounce}%`]
    ] : [],
  }, [debounce, status, Priority, pageLimitStart])


  // if (isLoading) {
  //   return <div className="w-screen h-screen flex items-center justify-center">Loading...</div>;
  // }
  // if (isValidating) {
  //   return <div className="w-screen h-screen flex items-center justify-center"><Spinner className="size-8" /></div>;
  // }
  if (error) {
    return <div className="h-[80vh] w-[100%] flex justify-center">
      <ErrorAlert message={error.message} exception={error.exception} />
    </div>;
  }


  return (
    <>

      <div className="w-[90%] m-auto ">
        <div className="flex justify-between items-center">

          <h1 className="scroll-m-20 text-3xl font-bold tracking-tight text-balance text-center mt-5">
            Projects
          </h1>

          <CreateProjectButton mutate={mutate} onClose={() => { }} />

        </div>

        <div className="my-5 flex justify-between gap-4">

          {/* search and select filters */}
          <div className="flex align-center items-center gap-5">

            <Select
              onValueChange={setStatus}
              value={status}
            >
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Project Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem> All </SelectItem>
                <SelectItem value="Open">Open</SelectItem>
                <SelectItem value="Completed">Completed</SelectItem>
                <SelectItem value="Cancelled">Cancelled</SelectItem>
              </SelectContent>
            </Select>

            <Select
              onValueChange={setPriority}
              value={Priority}
            >
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Project Priority" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem >All</SelectItem>
                <SelectItem value="High">High</SelectItem>
                <SelectItem value="Medium">Medium</SelectItem>
                <SelectItem value="low">low</SelectItem>
              </SelectContent>
            </Select>


            <SearchIcon size={18} className="align-center" />
            <input
              className="border rounded pl-2 text-sm p-2 max-w-[250px]"
              placeholder="search by ID or Title"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          {/* pagination */}
          <div>

            <Pagination
              doctype="Project"
              pageLimitStart={pageLimitStart}
              filters={filters}
              setPageLimitStart={setPageLimitStart}
            />

          </div>

        </div>




        <Table className=" border mt-5">
          <TableCaption>A list of your system projects.</TableCaption>
          <TableHeader>
            <TableRow>
              {/* <TableHead className="text-center">num</TableHead> */}
              <TableHead className="w-[200px]">ID</TableHead>
              <TableHead>Title</TableHead>
              <TableHead className="text-center">Status</TableHead>
              <TableHead className="text-center">expected_start_date</TableHead>
              <TableHead className="text-center">expected_end_date</TableHead>
              <TableHead className="text-center">Priority</TableHead>
              <TableCell className="text-right">percent complete</TableCell>

            </TableRow>
          </TableHeader>

          {data && data.length > 0 ?

            (data?.map((project) => (
              <TableBody key={project.name}>
                <TableRow>
                  {/* <TableCell className="text-center font-bold">{index + 1}</TableCell> */}
                  <TableCell className="font-medium">
                    <NavLink to={project.name}> {project.name} </NavLink>
                  </TableCell>
                  <TableCell>{project.project_name}</TableCell>
                  <TableCell className="text-center">
                    {
                      project.status === "Completed" ? <Badge variant="secondary" className="bg-blue-500 text-white dark:bg-blue-600">
                        <BadgeCheckIcon />
                        Completed
                      </Badge>
                        :
                        project.status === "Open" ? <Badge variant="secondary">Open</Badge> : <Badge >Cancelled</Badge>
                    }
                  </TableCell>

                  <TableCell className="text-center">{project.expected_start_date ? project.expected_start_date : "not selected"}</TableCell>
                  <TableCell className="text-center">{project.expected_end_date ? project.expected_end_date : "not selected"}</TableCell>
                  <TableCell className="text-center">
                    {project.priority === "High" ?
                      <Badge variant="destructive"><SignalHighIcon /> high</Badge>
                      :
                      project.priority === "Medium" ?
                        <Badge variant="secondary"><SignalMediumIcon /> Medium</Badge>
                        :
                        <Badge > <SignalLowIcon /> Low</Badge>}
                  </TableCell>
                  <TableCell className="text-right">{project.percent_complete} %</TableCell>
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

export default Projects