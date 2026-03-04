export interface employeeForm {
    name: string,
    email: string,
    gender: string,
    department: string,
    date: string
}

export interface Employee extends employeeForm {
    id: number,
}