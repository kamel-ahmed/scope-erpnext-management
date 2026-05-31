import { useFrappeGetDocList, type Filter } from "frappe-react-sdk"
import TaskRow from "./TaskRow"
import type { Task } from "../../types/Projects/Task"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../components/ui/select"
import { useState } from "react"
import ErrorAlert from "../../components/common/ErrorAlert"
import CreateTaskButton from "../../components/features/tasks/CreateTaskButton"
import { useDebounce } from "use-debounce"
import { SearchIcon } from "lucide-react"
// import { Button } from "../../components/ui/button"


const Tasks = () => {

    const [status, setStatus] = useState("")
    const [priority, setPriority] = useState("")
    const [search, setSearch] = useState("")
    const [debounce] = useDebounce(search, 1000)

    // ===========================================
    //filtres  
    const filters: Filter[] = []
    if (status) {
        filters.push(['status', '=', status])
    }
    else if (priority) {
        filters.push(['priority', '=', priority])
        // console.log(filters);
    }

    // ================== or ========================= 

    // const filters = useMemo(() => {
    //     const f: Filter[] = []
    //     if (status) {
    //         f.push(['status', '=', status])
    //     } if (priority) {
    //         f.push(['priority', '=', priority])
    //     }
    //     return f
    // }, [status, priority])
    // ===========================================


    const { data, isLoading, error, mutate } = useFrappeGetDocList<Task>("Task", {
        fields: [
            'name', 'subject', 'status', 'exp_start_date', 'exp_end_date', 'progress', 'priority',
            '_assign', 'description', 'exp_start_date', 'exp_end_date', 'expected_time', 'is_milestone',
            'is_group', 'is_template', 'issue'
        ],
        filters: filters,

        orFilters: debounce ? [
            ["name", "like", `%${debounce}%`],
            ["subject", "like", `%${debounce}%`]
        ] : []
    },[debounce , status , priority ])

    // const resetFelters = () => {
    //     setStatus("")
    //     setPriority("")
    // }

    if (isLoading) {
        <div>Loading....</div>
    }

    if (error) {
        return (
            <div className="h-[80vh] flex items-center justify-center">
                <ErrorAlert message={error.message} exception={error.exception} />
            </div>
        )
    }

    return (
        <>
            <div className="w-[90%] m-auto ">
                <div className="flex justify-between items-center">
                    <h1 className="scroll-m-20 text-3xl font-bold tracking-tight text-balance text-center mt-5">
                        Tasks
                    </h1>
                    {/* New task button */}
                    <h1>
                        <CreateTaskButton mutate={mutate} onClose={() => { }} />

                    </h1>
                </div>

                <div className="my-5 flex justify-between gap-4">
                    <div className="flex align-center items-center gap-5">

                        <Select
                            onValueChange={setStatus}
                            value={status}
                        >
                            <SelectTrigger className="w-[180px]">
                                <SelectValue placeholder="tasks Status" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem> All </SelectItem>
                                <SelectItem value="Open">Open</SelectItem>
                                <SelectItem value="Working">Working</SelectItem>
                                <SelectItem value="Pending Review">Pending Review</SelectItem>
                                <SelectItem value="Overdue">Overdue</SelectItem>
                                <SelectItem value="Template">Template</SelectItem>
                                <SelectItem value="Completed">Completed</SelectItem>
                                <SelectItem value="Cancelled">Cancelled</SelectItem>
                            </SelectContent>
                        </Select>

                        <Select
                            onValueChange={setPriority}
                            value={priority}
                        >
                            <SelectTrigger className="w-[180px]">
                                <SelectValue placeholder="Project Priority" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem> All </SelectItem>
                                <SelectItem value="Urgent">Urgent</SelectItem>
                                <SelectItem value="High">High</SelectItem>
                                <SelectItem value="Medium">Medium</SelectItem>
                                <SelectItem value="low">low</SelectItem>
                            </SelectContent>
                        </Select>

                        {/* reset filter button */}
                        {/* {status !== "" || priority !== "" ?
                            <Button disabled={status === "" && priority === ""} onClick={resetFelters}>reset</Button>
                            :
                            null
                        } */}

                        <SearchIcon size={18} className="align-center" />
                        <input
                            className="border rounded pl-2 text-sm p-2 w-[250px]"
                            placeholder="search by ID or Title"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                    </div>

                </div>

                <div>
                    {
                        data && data.length > 0 ?
                            (
                                data?.reverse().map((task) => (
                                    <TaskRow task={task} key={task.name} mutate={mutate} />
                                ))
                            )

                            :
                            (
                                <div className="text-center">
                                    <h1>
                                        There is no {priority && status ?
                                            status + " and " + priority
                                            :
                                            priority ? priority : status ? status : ""
                                        }
                                        {" "}
                                        Tasks
                                    </h1>
                                </div>
                            )
                    }
                </div>

            </div>
        </>
    )
}

export default Tasks