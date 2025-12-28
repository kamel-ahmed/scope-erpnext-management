import { ChartLegend, ChartLegendContent, ChartTooltip, ChartTooltipContent, type ChartConfig } from "../../../components/ui/chart"
import { Area, Bar, BarChart, CartesianGrid, XAxis, YAxis } from "recharts"
import { ChartContainer } from "../../../components/ui/chart"
import { useFrappeGetDocCount } from "frappe-react-sdk"
import { Copy } from "lucide-react"


const DashboardChart = () => {

    const { data: project } = useFrappeGetDocCount("Project")
    const { data: task } = useFrappeGetDocCount("Task")
    const { data: SalesInvoices } = useFrappeGetDocCount("Sales Invoice")
    const { data: Customer } = useFrappeGetDocCount("Customer")
    const { data: User } = useFrappeGetDocCount("User")
    const { data: item } = useFrappeGetDocCount("Item")
    const { data: SalesOrder } = useFrappeGetDocCount("Sales Order")
    const { data: PurchaseInvoice } = useFrappeGetDocCount("Purchase Invoice")

    const chartData = [
        { doc: "Project", count: project },
        { doc: "Task", count: task },
        { doc: "Sales Invoices", count: SalesInvoices },
        { doc: "Customers", count: Customer },
        { doc: "Users", count: User },
        { doc: "Items", count: item },
        { doc: "Sales Orders", count: SalesOrder },
        { doc: "Purchase Invoice", count: PurchaseInvoice },

    ]

    const chartConfig = {
        count: {
            label: "count",
            theme: {
                light: "#5e91ffff",
                dark: "#7e8696ff",
            },
        },

    } satisfies ChartConfig



    return (
        <>
            <ChartContainer config={chartConfig} className="h-[400px] w-full">
                <BarChart accessibilityLayer data={chartData}>
                    <CartesianGrid vertical={false} />
                    <XAxis
                        dataKey="doc"
                        tickLine={false}
                        tickMargin={10}
                        axisLine={false}
                    // tickFormatter={(value) => value.slice(0, 5)}
                    />
                    <YAxis
                        dataKey="count"
                        tickLine={false}
                        tickMargin={10}
                        tickCount={6}
                    />
                    <ChartTooltip content={<ChartTooltipContent />} />

                    <ChartLegend content={<ChartLegendContent />} />


                    <Bar dataKey="count" fill="var(--color-count)" radius={4} maxBarSize={80} />
                    {/* <Bar dataKey="count2" fill="var(--color-count2)" radius={4} /> */}

                </BarChart>
            </ChartContainer>
        </>
    )
}

export default DashboardChart