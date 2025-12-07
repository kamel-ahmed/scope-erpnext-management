// import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '../../components/ui/form'
// import { Input } from '../../components/ui/input'
// import { useForm } from 'react-hook-form'
// import type { Project } from '../../types/Projects/Project'
// import LinkField from '../../components/common/FormFields/LinkField'

// type Props = {}

// const NewProject = (props: Props) => {
//     const form = useForm<Project>()


//     return (
//         <div className='text-center'>
//             <h1 className='text-center'>NewProject</h1>
//             <div className=''>
//                 <Form {...form} >
//                     <form className='flex justify-evenly flex-wrap gap-10 mx-10'>

//                         <FormField
//                             control={form.control}
//                             name="project_name"
//                             render={({ field }) => (
//                                 <FormItem className='w-[45%]'>
//                                     <FormLabel>project_name</FormLabel>
//                                     <FormControl>
//                                         <Input placeholder="shadcn" {...field} />
//                                     </FormControl>
//                                     <FormMessage />
//                                 </FormItem>
//                             )}
//                         />

//                         {/* Template field */}
//                         <FormField
//                             control={form.control}
//                             name="project_template"
//                             render={({ field }) => (
//                                 <FormItem className='w-[45%]'>
//                                     <FormLabel>Project Template</FormLabel>
//                                     <FormControl >
//                                         <LinkField doctype="Project Template" value={field.value} onChange={field.onChange} />
//                                     </FormControl>
//                                     <FormMessage />
//                                 </FormItem>
//                             )}
//                         />

//                         <FormField
//                             control={form.control}
//                             name="project_name"
//                             render={({ field }) => (
//                                 <FormItem className='w-[45%]'>
//                                     <FormLabel>project_name</FormLabel>
//                                     <FormControl>
//                                         <Input placeholder="shadcn" {...field} />
//                                     </FormControl>
//                                     <FormMessage />
//                                 </FormItem>
//                             )}
//                         />

//                     </form>
//                 </Form>
//             </div>
//         </div>
//     )
// }

// export default NewProject