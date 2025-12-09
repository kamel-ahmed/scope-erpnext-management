import { useFrappeGetDocList } from "frappe-react-sdk"
import TaskRow from "../../components/features/tasks/TaskRow"
import type { Task } from "../../types/Projects/Task"


const Tasks = () => {
    const {data , isLoading, error , mutate } = useFrappeGetDocList<Task>("Task", {
        fields: ['name' , 'subject' , 'status' , 'exp_start_date' , 'exp_end_date' , 'progress' , 'priority', '_assign' ]
    })


    isLoading?? <div>loading</div>

    error?? <div>{error}</div>
    return (
        <>

            <div className="w-[90%] m-auto ">
                <div className="flex justify-between items-center">

                    <h1 className="scroll-m-20 text-3xl font-bold tracking-tight text-balance text-center mt-5">
                        Tasks
                    </h1>

                </div>

                <div className="my-5 flex justify-between gap-4">


                    <div className="flex align-center items-center gap-5">

                        {/* <Select
                        //   onValueChange={setStatus}
                        //   value={status}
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
                        //   onValueChange={setPriority}
                        //   value={Priority}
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
                        </Select> */}

                    </div>

                </div>

                <div>
                    {data?.map((task)=> (<TaskRow task={task} key={task.name} mutate={mutate}/>))}
                </div>


            </div>
        </>
    )
}

export default Tasks