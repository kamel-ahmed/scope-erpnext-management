import { Input } from '../../components/ui/input'
import type { Task } from '../../types/Projects/Task'
import { useFrappeCreateDoc } from 'frappe-react-sdk'
import { Button } from '../../components/ui/button'
import { useForm } from 'react-hook-form'
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '../../components/ui/form'
import LinkField from '../../components/common/FormFields/LinkField'
import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from '../../components/ui/select'
import { toast } from 'sonner'
import { useNavigate } from 'react-router-dom'



const NewTask = () => {

    const Navigate = useNavigate()

    const form = useForm<Task>({
        defaultValues: {
            name: '',
            creation: '',
            modified: '',
            owner: '',
            modified_by: '',
            docstatus: 0,

        }
    })
    const { createDoc } = useFrappeCreateDoc<Task>()

    const handleCreateTask = (data: Task) => {
        console.log(data);

        createDoc("Task", {
            ...data
        }).then(() => {
            toast.success("task created sussessfully")
            Navigate("/task")
            console.log(data);

        })
    }



    return (
        <Form {...form}>
            <form className='w-[100%]' onSubmit={form.handleSubmit(handleCreateTask)}>
                <div className='text-center  w-[90%] m-auto'>

                    <div className='flex justify-between mt-5'>

                        <h1 className='text-2xl font-bold italic'>Create new project</h1>
                        <Button type="submit" >Save</Button>
                    </div>

                    <div>
                        <div className='w-[100%] flex justify-between flex-wrap gap-5 my-7'>

                            {/* subject field */}
                            <FormField
                                control={form.control}
                                name="subject"
                                rules={{
                                    required: 'project name is required'
                                }}
                                render={({ field }) => (
                                    <FormItem className='w-[45%]'>
                                        <FormLabel>subject</FormLabel>
                                        <FormControl>
                                            <Input placeholder="shadcn" {...field} />
                                        </FormControl>

                                        {/* <FormMessage /> */}
                                    </FormItem>
                                )}
                            />

                            {/* project field */}
                            <FormField
                                control={form.control}
                                name="project"
                                render={({ field }) => (
                                    <FormItem className='w-[45%]'>
                                        <FormLabel>Project</FormLabel>
                                        <FormControl>
                                            <LinkField doctype='Project' value={field.value || ""} onChange={field.onChange} />
                                        </FormControl>

                                    </FormItem>
                                )}
                            />

                            {/* Issue field */}
                            <FormField
                                control={form.control}
                                name="issue"
                                render={({ field }) => (
                                    <FormItem className='w-[45%]'>
                                        <FormLabel>Issue</FormLabel>
                                        <FormControl>
                                            <LinkField doctype='Issue' value={field.value || ""} onChange={field.onChange} />
                                        </FormControl>

                                    </FormItem>
                                )}
                            />

                            {/* Task Type field */}
                            <FormField
                                control={form.control}
                                name="type"
                                render={({ field }) => (
                                    <FormItem className='w-[45%]'>
                                        <FormLabel>Task Type</FormLabel>
                                        <FormControl>
                                            <LinkField doctype='Task Type' value={field.value || ""} onChange={field.onChange} />
                                        </FormControl>

                                    </FormItem>
                                )}
                            />


                            {/* status field */}
                            <FormField
                                control={form.control}
                                name="status"
                                render={({ field }) => (
                                    <FormItem className='w-[45%]'>
                                        <FormLabel>Status</FormLabel>
                                        <FormControl>
                                            {/* <div className="w-[45%] "> */}
                                            <Select
                                                value={field.value}
                                                onValueChange={field.onChange}
                                            >
                                                <SelectTrigger className="w-[100%]">

                                                    <SelectValue defaultValue={"Open"} placeholder="Open" />

                                                </SelectTrigger>

                                                <SelectContent >
                                                    <SelectGroup>
                                                        <SelectLabel> Status </SelectLabel>
                                                        <SelectItem value="Open">Open</SelectItem>
                                                        <SelectItem value="Working">Working</SelectItem>
                                                        <SelectItem value="Pending Review">Pending Review</SelectItem>
                                                        <SelectItem value="Overdue">Overdue</SelectItem>
                                                        <SelectItem value="Template">Template</SelectItem>
                                                        <SelectItem value="Completed">Completed</SelectItem>
                                                        <SelectItem value="Cancelled">Cancelled</SelectItem>
                                                    </SelectGroup>
                                                </SelectContent>


                                            </Select>
                                            {/* </div> */}
                                        </FormControl>

                                    </FormItem>
                                )}
                            />

                            {/* priority field */}
                            <FormField
                                control={form.control}
                                name="priority"
                                render={({ field }) => (
                                    <FormItem className='w-[45%]'>
                                        <FormLabel>Priority</FormLabel>
                                        <FormControl>
                                            <Select
                                                value={field.value}
                                                onValueChange={field.onChange}
                                            >
                                                <SelectTrigger className="w-[100%]">
                                                    <SelectValue placeholder="Priority" />
                                                </SelectTrigger>
                                                <SelectContent>
                                                    <SelectItem value="Low">Low</SelectItem>
                                                    <SelectItem value="Medium">Medium</SelectItem>
                                                    <SelectItem value="High">High</SelectItem>
                                                    <SelectItem value="Urgent">Urgent</SelectItem>
                                                </SelectContent>
                                            </Select>
                                        </FormControl>
                                    </FormItem>
                                )}
                            />



                        </div>



                    </div>

                </div>
            </form>
        </Form>
    )
}

export default NewTask