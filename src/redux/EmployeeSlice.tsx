import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { Employee, employeeForm } from "./EmployeeInterface";

interface employeeState {
    employees: Employee[],
    nextId: number,
    selectedEmployee: Employee | null
}

const initialState: employeeState = {
    employees: [],
    nextId: 1,
    selectedEmployee: null
}


const employeeSlice = createSlice({
    name: 'employees',
    initialState,
    reducers: {
        createEmployee: (state: employeeState, action: PayloadAction<employeeForm>) => {
            const employeeEntry: Employee = {
                ...action.payload,
                id: state.nextId
            };
            state.employees = [...state.employees, employeeEntry];
            state.nextId++;
            state.selectedEmployee = null;
        },
        updateEmployee: (state: employeeState, action: PayloadAction<employeeForm>) => {
            state.employees = state.employees.map((emp)=>{
                if(emp.id === state.selectedEmployee?.id) {
                    return {...emp, ...action.payload};
                }
                return emp;
            })
            state.selectedEmployee = null;
        },
        deleteEmployee: (state: employeeState, action: PayloadAction<number>) => {
            state.employees = state.employees.filter((emp) => emp.id !== action.payload)
        },
        selecteEmployee: (state: employeeState, action: PayloadAction<number>) => {
            state.selectedEmployee = state.employees.find((emp)=> emp.id === action.payload) || null;
        },
        unSelectEmployee: (state: employeeState) => {
            state.selectedEmployee = null;
        }
    }
});

export const { createEmployee, deleteEmployee, updateEmployee, selecteEmployee, unSelectEmployee } = employeeSlice.actions;

export default employeeSlice.reducer;