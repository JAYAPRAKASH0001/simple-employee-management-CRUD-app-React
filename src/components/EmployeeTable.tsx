import React, { useEffect, useState } from 'react'
import { useAppDispatch, useAppSelector } from '../redux/hooks';
import { deleteEmployee, selecteEmployee } from '../redux/EmployeeSlice';
import { employeeForm } from '../redux/EmployeeInterface';

const EmployeeTable = () => {
    const employees = useAppSelector((state)=> state.employeeInfo.employees);
    const dispatch = useAppDispatch();
    console.log(employees);

    const defaultColumns: employeeForm = {
        name: '',
        gender: '',
        department: '',
        date: '',
        email: ''
    }
    const [columnsList, setColumnsList] = useState(defaultColumns); 
    const [sortedEmployeeList, setSortedEmployeeList] = useState(employees);
    
    useEffect(()=>{
        setColumnsList(defaultColumns);
        setSortedEmployeeList(employees)
    },[employees]);

    const getIcon = (col: keyof employeeForm): string => {
        const value = columnsList[col];

        if(value === 'asc') {
            return '🔼';
        }
        else if(value === 'desc') {
            return '🔽';
        }
        else {
            return '↕️';
        }
    }
    const toggleSort = (prevSort: string): string => {
        if(prevSort === ''){ 
            return 'asc';
        }
        else if(prevSort === 'asc') {
            return 'desc';
        }
        else {
            return '';
        }
    }
    const handleSort = (col: keyof employeeForm)=> {
        const nextSort: string = toggleSort(columnsList[col]);
        setColumnsList({
            ...defaultColumns,
            [col] : nextSort
        })
        if(nextSort !== '') {
            const sortedList = [...employees].sort((a,b)=> {
                return (nextSort === 'asc') ?
                    a[col].localeCompare(b[col]) :
                    b[col].localeCompare(a[col]);
            })
            setSortedEmployeeList(sortedList);
        }
        else {
            setSortedEmployeeList([...employees]);
        }
    }

  return (
    <div className='container'>
        <h1>Employee List</h1>
        <table>
            <thead>
                <tr>
                    <th>Name <button onClick={()=> handleSort('name')}>{getIcon('name')}</button></th>
                    <th>Gender <button onClick={()=> handleSort('gender')}>{getIcon('gender')}</button></th>
                    <th>Department <button onClick={()=> handleSort('department')}>{getIcon('department')}</button></th>
                    <th>Date <button onClick={()=> handleSort('date')}>{getIcon('date')}</button></th>
                    <th>Email <button onClick={()=> handleSort('email')}>{getIcon('email')}</button></th>
                    <th>Actions</th>
                </tr>
            </thead>
            <tbody>
                {
                    sortedEmployeeList?.map((employee) => {
                        return <tr key={employee.id}>
                            <td>{employee.name}</td>
                            <td>{employee.gender}</td>
                            <td>{employee.department}</td>
                            <td>{employee.date}</td>
                            <td>{employee.email}</td>
                            <td>
                                <button className='btn-warning' onClick={()=> dispatch(selecteEmployee(employee.id))}>Edit</button>
                                <button className='btn-danger' onClick={()=> dispatch(deleteEmployee(employee.id))}>Delete</button>
                            </td>
                        </tr>
                    })
                }
            </tbody>
        </table>
    </div>
  )
}

export default EmployeeTable