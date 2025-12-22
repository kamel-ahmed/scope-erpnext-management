// import React from 'react'
import { PlusCircle } from "lucide-react"
import { Button } from "../../..//components/ui/button"
import {
    Dialog,
    DialogClose,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "../../../components/ui/dialog"
import { useForm } from "react-hook-form"
import { Link } from "react-router-dom"

import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "../../ui/form"
import { Input } from "../../ui/input"
import type { Task } from "../../../types/Projects/Task"
import LinkField from "../../common/FormFields/LinkField"
import { useFrappeCreateDoc } from "frappe-react-sdk"
import { useState } from "react"
import { toast } from "sonner"
import ErrorAlert from "../../common/ErrorAlert"

type props = {
    onClose: () => void
    mutate: () => void
}

const CreateTaskButton = ({ mutate }: props) => {

    const [open, setOpen] = useState(false)

    return (
        <div>
            <Dialog  open={open} onOpenChange={setOpen}>

                <DialogTrigger asChild>
                    <Button> <PlusCircle /> New</Button>
                </DialogTrigger>

                <DialogContent className="sm:max-w-[425px]">
                    <DialogHeader>
                        <DialogTitle className="text-center mb-2">New Task</DialogTitle>
                        <DialogDescription>
                            Create New Task
                        </DialogDescription>
                    </DialogHeader>


                    {/* ================================================= */}
                    <TaskForm onClose={() => setOpen(false)} mutate={mutate} />
                    {/* ================================================= */}





                </DialogContent>

            </Dialog>
        </div>
    )
}

export default CreateTaskButton



const TaskForm = ({ onClose, mutate }: props) => {

    const form = useForm<Task>({
        defaultValues:{
            project: "",
            subject: ""
        }
    })

    const { createDoc, error } = useFrappeCreateDoc()

    const handleCreateFastTask = (data: Task) => {
        createDoc("Task", data)
            .then(() => {
                onClose()
            }).then(() => {
                console.log(data);
                toast.success("Task created successfully")
                mutate()
            }).catch((error) => {
                return error.message
            })
    }

    if (error) {
        console.log(error);
        return (
            <>
                <ErrorAlert message={error.message} exception={error.exception} />
                <DialogClose asChild>
                    <Button type="button" variant="secondary">
                        Try Agine
                    </Button>
                </DialogClose>            
            </>

        )
    }


    return (
        <>

            <Form {...form}>
                <form
                    className="my-5 flex flex-col gap-3"
                    onSubmit={form.handleSubmit(handleCreateFastTask)}>
                    <FormField
                        control={form.control}
                        name="subject"
                        rules={{
                            required: 'task subject is required'
                        }}
                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Task Subject</FormLabel>
                                <FormControl>
                                    <Input placeholder="subject" {...field} />
                                </FormControl>
                                {/* <FormMessage /> */}
                            </FormItem>
                        )}
                    />

                    {/* company field */}
                    <FormField
                        control={form.control}
                        name="project"

                        render={({ field }) => (
                            <FormItem>
                                <FormLabel>Project</FormLabel>
                                <FormControl>
                                    <LinkField doctype="Project" value={field.value} onChange={field.onChange} />
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />

                    <DialogFooter className="mt-10 mb-[-30px]">
                        <div className="w-[100%] flex justify-between ">
                            <Button variant="link"> <Link to={"/task/new"}>Edit full form </Link></Button>
                            <Button type="submit">Save</Button>
                        </div>
                    </DialogFooter>

                </form>
            </Form>
        </>
    )
}