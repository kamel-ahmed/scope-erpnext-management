import { PlusCircleIcon } from "lucide-react"
import { Button } from "../../ui/button"
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "../../ui/dialog"
import { Input } from "../../ui/input"
import { useForm } from "react-hook-form"
import type { Project } from "../../../types/Projects/Project"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "../../ui/form"
import LinkField from "../../common/FormFields/LinkField"
import { useFrappeCreateDoc } from "frappe-react-sdk"
import { useState } from "react"
import { toast } from "sonner"
import { Link, NavLink } from "react-router-dom"
import { getUserDefault } from "../../../lib/defaults"
import ErrorAlert from "../../common/ErrorAlert"

type props = {
    onClose: VoidFunction
    mutate: () => void
}

const CreateProjectButton = ({ mutate }: props) => {

    const [open, setOpen] = useState(false)

    return (

        <Dialog open={open} onOpenChange={setOpen}>

            <DialogTrigger asChild>
                <Button variant="default" size="lg">
                    <PlusCircleIcon></PlusCircleIcon>
                    New
                </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                    <DialogTitle className="text-center"> New Project</DialogTitle>
                    <DialogDescription>
                        Create a new project
                    </DialogDescription>
                </DialogHeader>


                {/* ================================================= */}
                <ProjectForm onClose={() => setOpen(false)} mutate={mutate} />
                {/* ================================================= */}



            </DialogContent>

        </Dialog>

    )
}

export default CreateProjectButton


const ProjectForm = ({ onClose, mutate }: props) => {

    const form = useForm<Project>({
        defaultValues: {
            project_name: "",
            project_template: "",
            company: getUserDefault('company')
        },
    })

    const { createDoc, loading, error } = useFrappeCreateDoc<Project>()

    const handleSubmit = (data: Project) => {
        console.log(data);

        createDoc("Project", data)
            .then(() => {
                onClose()
            }).then(() => {
                toast.success("Project created successfully")
                mutate()
            }).catch((error) => {
                console.log(error);

            })

        // console.log("submited");
    }

    if (error) {
        console.log(error);
        return (

            <ErrorAlert message={error.message} exception={error.exception} />

        )
    }

    return (
        <>
            <Form {...form}>

                <form onSubmit={form.handleSubmit(handleSubmit)}>

                    <div className="grid gap-8">


                        {/* Project name field */}
                        <FormField
                            control={form.control}
                            name="project_name"
                            rules={{
                                required: 'project name is required', maxLength: {
                                    value: 150,
                                    message: "project name lenngth should't be greater than 150 litter"
                                }
                            }}
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Project Name</FormLabel>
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
                                <FormItem>
                                    <FormLabel>Project Template</FormLabel>
                                    <FormControl>
                                        <LinkField doctype="Project Template" value={field.value} onChange={field.onChange} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />

                        {/* company field */}
                        <FormField
                            control={form.control}
                            name="company"
                            rules={{ required: 'company is required' }}
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>company</FormLabel>
                                    <FormControl>
                                        <LinkField doctype="Company" value={field.value} onChange={field.onChange} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />



                    </div>
                    <DialogFooter className="mt-10 gap-10 ">
                        <div className="w-[100%] flex justify-between ">

                            <Button variant="link" > <Link to={"/project/new"}>Edit full field</Link> </Button>
                            <Button type="submit" disabled={loading}>{loading ? "saving..." : "save changeies"}</Button>
                        </div>
                    </DialogFooter>
                </form>
            </Form>
        </>
    )


}