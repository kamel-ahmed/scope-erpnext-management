import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '../../components/ui/form'
import { Input } from '../../components/ui/input'
import { useFieldArray, useForm, useFormContext } from 'react-hook-form'
import type { Project } from '../../types/Projects/Project'
import LinkField from '../../components/common/FormFields/LinkField'
import { useFrappeCreateDoc } from 'frappe-react-sdk'
import { Button } from '../../components/ui/button'
import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from '../../components/ui/select'
import { getUserDefault } from '../../lib/defaults'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '../../components/ui/accordion'
import { Textarea } from '../../components/ui/textarea'
import { toast } from 'sonner'
import { useNavigate } from 'react-router-dom'
import { PlusCircle, Trash, User } from 'lucide-react'
import { Table, TableHead, TableRow } from '../../components/ui/table'
import { Checkbox } from '../../components/ui/checkbox'
import { Label } from '../../components/ui/label'


const NewProject = () => {

    const Navigate = useNavigate()

    const form = useForm<Project>({
        defaultValues: {
            project_name: "",
            status: "Open",
            project_template: "",
            company: getUserDefault('company'),
            users: []
        }
    })


    const { createDoc } = useFrappeCreateDoc<Project>()

    const handleCreatNew = (data: any) => {
        console.log(data);

        createDoc("Project", {
            ...data
        }).then(() => {
            toast.success("project created ")
            Navigate("/project")
        }).catch((err) => {
            return toast.error(err.exception, {
                position: "top-center",

            })
        })

    }



    return (
        <Form {...form} >
            <form className='w-[100%]' onSubmit={form.handleSubmit(handleCreatNew)} >
                <div className='text-center w-[90%] m-auto'>

                    <div className='flex justify-between mt-5'>
                        <h1 className='text-2xl font-bold italic'>NewProject</h1>
                        <Button type="submit" >Save</Button>

                    </div>

                    <div>
                        <div className='w-[100%] flex justify-between flex-wrap gap-5 my-7'>

                            {/* project_name field */}
                            <FormField
                                control={form.control}
                                name="project_name"
                                rules={{ required: 'project name is required' }}
                                render={({ field }) => (
                                    <FormItem className='w-[45%]'>
                                        <FormLabel>project name</FormLabel>
                                        <FormControl>
                                            <Input placeholder="shadcn" {...field} />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />

                            {/* Template field */}
                            <FormField
                                control={form.control}
                                name="project_template"
                                render={({ field }) => (
                                    <FormItem className='w-[45%]'>
                                        <FormLabel>Project Template</FormLabel>
                                        <FormControl >
                                            <LinkField doctype="Project Template" value={field.value} onChange={field.onChange} />
                                        </FormControl>
                                        <FormMessage />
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

                            {/* priority */}
                            <FormField
                                control={form.control}
                                name="priority"
                                render={({ field }) => (
                                    <FormItem className='w-[45%]'>
                                        <FormLabel>priority</FormLabel>
                                        <FormControl>
                                            {/* <div className="w-[45%] "> */}
                                            <Select
                                                value={field.value}
                                                onValueChange={field.onChange}
                                            >
                                                <SelectTrigger className="w-[100%]">

                                                    <SelectValue defaultValue={"Medium"} placeholder="Medium" />

                                                </SelectTrigger>

                                                <SelectContent >
                                                    <SelectGroup>
                                                        <SelectLabel> priority </SelectLabel>
                                                        <SelectItem value="Medium">Medium</SelectItem>
                                                        <SelectItem value="Low">Low</SelectItem>
                                                        <SelectItem value="High">High</SelectItem>
                                                    </SelectGroup>
                                                </SelectContent>


                                            </Select>
                                            {/* </div> */}
                                        </FormControl>

                                    </FormItem>
                                )}
                            />

                            {/* Project Type */}
                            <FormField
                                control={form.control}
                                name="project_type"
                                render={({ field }) => (
                                    <FormItem className='w-[45%]'>
                                        <FormLabel>Project Type</FormLabel>
                                        <FormControl >
                                            <LinkField doctype="Project Type" value={field.value} onChange={field.onChange} />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />

                            {/* is active field */}
                            <FormField
                                control={form.control}
                                name="is_active"
                                render={({ field }) => (
                                    <FormItem className='w-[45%]'>
                                        <FormLabel>is_active</FormLabel>
                                        <FormControl>
                                            {/* <div className="w-[45%] "> */}
                                            <Select
                                                value={field.value}
                                                onValueChange={field.onChange}
                                            >
                                                <SelectTrigger className="w-[100%]">
                                                    <SelectValue defaultValue={"Yes"} placeholder="Yes" />
                                                </SelectTrigger>

                                                <SelectContent >
                                                    <SelectGroup>
                                                        <SelectLabel> Status </SelectLabel>
                                                        <SelectItem value="Yes">Yes</SelectItem>
                                                        <SelectItem value="No">No</SelectItem>
                                                    </SelectGroup>
                                                </SelectContent>


                                            </Select>
                                            {/* </div> */}
                                        </FormControl>

                                    </FormItem>
                                )}
                            />

                            {/* expected_start_date field */}
                            <FormField
                                control={form.control}
                                name="expected_start_date"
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

                            {/* % Complete Method */}
                            <FormField
                                control={form.control}
                                name="percent_complete_method"
                                render={({ field }) => (
                                    <FormItem className='w-[45%]'>
                                        <FormLabel>Complete Method</FormLabel>
                                        <FormControl>
                                            {/* <div className="w-[45%] "> */}
                                            <Select
                                                value={field.value}
                                                onValueChange={field.onChange}
                                            >
                                                <SelectTrigger className="w-[100%]">
                                                    <SelectValue defaultValue={"Task Completion"} placeholder="Task Completion" />
                                                </SelectTrigger>

                                                <SelectContent >
                                                    <SelectGroup>
                                                        <SelectLabel> Status </SelectLabel>
                                                        <SelectItem value="Manual">Manual</SelectItem>
                                                        <SelectItem value="Task Completion">Task Completion</SelectItem>
                                                        <SelectItem value="Task Progress">Task Progress</SelectItem>
                                                        <SelectItem value="Task Weight">Task Weight</SelectItem>
                                                    </SelectGroup>
                                                </SelectContent>


                                            </Select>
                                            {/* </div> */}
                                        </FormControl>

                                    </FormItem>
                                )}
                            />

                            {/* expected_end_date field */}
                            <FormField
                                control={form.control}
                                name="expected_end_date"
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
                        </div>

                        <div>
                            <Accordion
                                type="multiple"
                                className="w-full border-y-4 p-2"
                            // defaultValue="item-1"
                            >

                                {/* Customer Details */}
                                <AccordionItem value="item-1">
                                    <AccordionTrigger className='text-lg'>Customer Details</AccordionTrigger>
                                    <AccordionContent className="flex flex-wrap justify-between gap-4 text-balance">

                                        {/* Customer field */}
                                        <FormField
                                            control={form.control}
                                            name="customer"
                                            render={({ field }) => (
                                                <FormItem className='w-[45%]'>
                                                    <FormLabel>Customer</FormLabel>
                                                    <FormControl>
                                                        <LinkField doctype={"Customer"} value={field.value} onChange={field.onChange} />
                                                    </FormControl>

                                                    <FormMessage />
                                                </FormItem>
                                            )}
                                        />

                                        {/* Sales Order field */}
                                        <FormField
                                            control={form.control}
                                            name="sales_order"
                                            render={({ field }) => (
                                                <FormItem className='w-[45%]'>
                                                    <FormLabel>Sales Order</FormLabel>
                                                    <FormControl>
                                                        <LinkField doctype={"sales_order"} value={field.value} onChange={field.onChange} />
                                                    </FormControl>

                                                    <FormMessage />
                                                </FormItem>
                                            )}
                                        />




                                    </AccordionContent>
                                </AccordionItem>

                                {/* Append Users To Project */}
                                <AccordionItem value="item-2">
                                    <AccordionTrigger className='text-lg'>Users</AccordionTrigger>
                                    <AccordionContent className="flex flex-wrap justify-between gap-4 text-balance">

                                        {/* Customer field */}
                                        <ProjectUserField />


                                    </AccordionContent>
                                </AccordionItem>

                                {/* Notes */}
                                <AccordionItem value="item-3">
                                    <AccordionTrigger className='text-lg'>Notes</AccordionTrigger>
                                    <AccordionContent className="flex flex-wrap justify-between gap-4 text-balance">

                                        {/* Notes field */}
                                        <FormField
                                            control={form.control}
                                            name="notes"
                                            render={({ field }) => (
                                                <FormItem className='w-[100%] '>
                                                    <FormLabel>Notes </FormLabel>
                                                    <FormControl>
                                                        <Textarea className='h-[200px] border-black' placeholder="shadcn" {...field} />
                                                    </FormControl>
                                                    <FormMessage />
                                                </FormItem>
                                            )}
                                        />




                                    </AccordionContent>
                                </AccordionItem>

                                {/* Costing and Billing */}
                                <AccordionItem value="item-4">
                                    <AccordionTrigger className='text-lg'>Costing and Billing</AccordionTrigger>
                                    <AccordionContent className="flex flex-wrap justify-between gap-4 text-balance">

                                        {/* Estimated Cost field */}
                                        <FormField
                                            control={form.control}
                                            name="estimated_costing"
                                            render={({ field }) => (
                                                <FormItem className='w-[45%] '>
                                                    <FormLabel>Estimated Cost</FormLabel>
                                                    <FormControl>
                                                        <Input type='number' {...field} />
                                                    </FormControl>
                                                    <FormMessage />
                                                </FormItem>
                                            )}
                                        />

                                        {/* Cost Center field */}
                                        <FormField
                                            control={form.control}
                                            name="cost_center"
                                            render={({ field }) => (
                                                <FormItem className='w-[45%] '>
                                                    <FormLabel>Cost Center </FormLabel>
                                                    <FormControl>
                                                        <LinkField doctype={"Cost Center"} value={field.value} onChange={field.onChange} />
                                                    </FormControl>
                                                    <FormMessage />
                                                </FormItem>
                                            )}
                                        />

                                        {/* company field */}
                                        <FormField
                                            control={form.control}
                                            name="company"
                                            render={({ field }) => (
                                                <FormItem className='w-[45%] '>
                                                    <FormLabel>Company</FormLabel>
                                                    <FormControl>
                                                        <LinkField doctype={"Company"} value={field.value} onChange={field.onChange} />
                                                    </FormControl>
                                                    <FormMessage />
                                                </FormItem>
                                            )}
                                        />




                                    </AccordionContent>
                                </AccordionItem>


                            </Accordion>
                        </div>

                    </div>
                </div>

            </form>
        </Form>
    )
}

export default NewProject


const ProjectUserField = () => {

    const form = useFormContext()

    const { fields, append, remove, prepend } = useFieldArray({
        name: "users"
    })

    return <div className='text-start w-[100%]'>
        <Button onClick={() => append({ user: '', welcome_email_sent: 0, view_attachments: 0, hide_timesheets: 0 })} type='button' className='mb-2'><PlusCircle /> User </Button>


        {fields.map((row, index) => (


            <div key={row.id} className='flex justify-between gap-5 mb-2 w-full'>
                <FormField
                    control={form.control}
                    name={`users.${index}.user`}
                    rules={{ required: 'user is required' }}
                    render={({ field }) => (
                        <FormItem className='w-[30%]'>
                            <LinkField doctype="User" value={field.value} onChange={field.onChange} />
                            <FormMessage />
                        </FormItem>
                    )}
                />

                {/* always = 1 (depended on system) */}
                <FormField
                    control={form.control}
                    name={`users.${index}.welcome_email_sent`}
                    render={({ field }) => (
                        <FormItem className="flex items-center">
                            <Checkbox className='border-black' disabled checked value={field.value} onCheckedChange={field.onChange} />
                            <Label>welcome email sent</Label>
                        </FormItem>
                    )}
                />

                <FormField
                    control={form.control}
                    name={`users.${index}.view_attachments`}
                    render={({ field }) => (
                        <FormItem className="flex items-center">
                            <Checkbox className='border-black' value={field.value} onCheckedChange={field.onChange} />
                            <Label className="text-xs">view attachments</Label>
                        </FormItem>
                    )}
                />

                <FormField
                    control={form.control}
                    name={`users.${index}.hide_timesheets`}
                    render={({ field }) => (
                        <FormItem className="flex items-center">
                            <Checkbox className='border-black' value={field.value} onCheckedChange={field.onChange} />
                            <Label className="text-xs">hide timesheets</Label>
                        </FormItem>
                    )}
                />

                <Button onClick={() => remove(index)} variant="destructive" type='button'><Trash /></Button>
            </div>
        )
        )}
    </div>


}