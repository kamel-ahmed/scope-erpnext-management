export function getUserDefault(key:string) {
    return (window as any).frappe?.boot?.user?.defaults?.[key]
}