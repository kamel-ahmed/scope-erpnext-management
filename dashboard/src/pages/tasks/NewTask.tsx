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
import { Checkbox } from '../../components/ui/checkbox'
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "../../components/ui/accordion"
import { Field, FieldGroup, FieldSet } from '../../components/ui/field'
import { Textarea } from '../../components/ui/textarea'


const NewTask = () => {

    const Navigate = useNavigate()

    const form = useForm<Task>({
        defaultValues: {
            is_group: 0,
            is_template: 0,
            project: "",
            subject: "",
            issue: "",
            type: "",
            exp_start_date: "",
            exp_end_date: "",
            description:"",
            status: "Open",
            priority: "Low",
            expected_time: 0.00,
            progress: 0,
            is_milestone: 0,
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
                <div className='text-center w-[90%] m-auto'>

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

                                        <FormMessage />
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

                            {/* Parent Task */}
                            {/* <FormField
                                control={form.control}
                                name="parent_task"
                                render={({field}) => (
                                    <FormItem className='w-[45%]'>
                                        <FormLabel>Parent Task</FormLabel>
                                        <FormControl>
                                            <LinkField doctype='Task' value={field.value || "" } onChange={field.onChange} />
                                        </FormControl>
                                    </FormItem>
                                )}
                            /> */}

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
                                                    <SelectValue placeholder="Low" defaultValue={"Low"} />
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


                            {/* Is_Group field */}
                            <FormField
                                control={form.control}
                                name="is_group"
                                render={({ field }) => (
                                    <FormItem className="flex w-[100%] mt-2">
                                        <FormControl>
                                            <Checkbox value={field.value || 0} onCheckedChange={field.onChange} />
                                        </FormControl>
                                        <FormLabel className='ml-4'>Is Group!</FormLabel>
                                    </FormItem>
                                )}
                            />

                            {/* Is_Template field */}
                            <FormField
                                control={form.control}
                                name="is_template"
                                render={({ field }) => (
                                    <FormItem className="flex w-[100%] mt-2">
                                        <FormControl>
                                            <Checkbox value={field.value || 0} onCheckedChange={field.onChange} />
                                        </FormControl>
                                        <FormLabel className='ml-4'>Is Template!</FormLabel>
                                    </FormItem>
                                )}
                            />



                        </div>
                    </div>


                    <div>
                        <Accordion
                            type="single"
                            collapsible
                            className="w-full border-y-4 p-2"
                        // defaultValue="item-1"
                        >

                            <AccordionItem value="item-1">
                                <AccordionTrigger className='text-lg'>Time Line</AccordionTrigger>
                                <AccordionContent className="flex flex-wrap justify-between gap-4 text-balance">

                                    {/* exp_start_date field */}
                                    <FormField
                                        control={form.control}
                                        name="exp_start_date"
                                        render={({ field }) => (
                                            <FormItem className='w-[45%]'>
                                                <FormLabel>Expected Start Date</FormLabel>
                                                <FormControl>
                                                    <Input type='date' {...field} />
                                                </FormControl>

                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />

                                    {/* exp_end_date field */}
                                    <FormField
                                        control={form.control}
                                        name="exp_end_date"
                                        render={({ field }) => (
                                            <FormItem className='w-[45%]'>
                                                <FormLabel>Expected End Date</FormLabel>
                                                <FormControl>
                                                    <Input type='date' {...field} />
                                                </FormControl>

                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />

                                    {/* expected_time field */}
                                    <FormField
                                        control={form.control}
                                        name="expected_time"
                                        render={({ field }) => (
                                            <FormItem className='w-[45%]'>
                                                <FormLabel>Expected Time (in hours)</FormLabel>
                                                <FormControl>
                                                    <Input type='number' placeholder='0.00' {...field} />
                                                </FormControl>

                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />

                                    {/* progress field */}
                                    <FormField
                                        control={form.control}
                                        name="progress"
                                        render={({ field }) => (
                                            <FormItem className='w-[45%]'>
                                                <FormLabel>progress %</FormLabel>
                                                <FormControl>
                                                    <Input type="number" placeholder='0' {...field} />
                                                </FormControl>

                                                <FormMessage />
                                            </FormItem>
                                        )}
                                    />

                                    {/* is_milestone field */}
                                    <FormField
                                        control={form.control}
                                        name="is_milestone"
                                        render={({ field }) => (
                                            <FormItem className="flex w-[100%] mt-2">
                                                <FormControl>
                                                    <Checkbox
                                                        checked={!!field.value}
                                                        onCheckedChange={field.onChange}
                                                    />
                                                </FormControl>
                                                <FormLabel className='ml-4'>Is Milestone</FormLabel>
                                            </FormItem>
                                        )}
                                    />
                                </AccordionContent>
                            </AccordionItem>

                        </Accordion>
                    </div>


                    <div>
                        <Accordion
                            type="single"
                            className="w-full border-b-4 p-2"
                            defaultValue="item-2"
                        >

                            <AccordionItem value="item-2">
                                <AccordionTrigger className='text-lg'>Details</AccordionTrigger>
                                <AccordionContent className=" flex-wrap justify-between gap-4 text-balance">

                                    <FieldSet>
                                        <FieldGroup>
                                            <Field>
                                                <FormField
                                                    control={form.control}
                                                    name="description"
                                                    render={({ field }) => (
                                                        <FormItem className='w-[45%]'>
                                                            <FormLabel>description</FormLabel>
                                                            <FormControl>
                                                                <Textarea
                                                                    {...field}
                                                                    placeholder="Add task description"
                                                                />
                                                            </FormControl>
                                                        </FormItem>
                                                    )}
                                                />
                                            </Field>
                                        </FieldGroup>
                                    </FieldSet>
                                </AccordionContent>
                            </AccordionItem>

                        </Accordion>
                    </div>


                </div>
            </form>
        </Form>
    )
}

export default NewTask