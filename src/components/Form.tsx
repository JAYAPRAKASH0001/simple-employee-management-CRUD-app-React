import React, { useEffect, useState } from 'react'
import { useAppDispatch, useAppSelector } from '../redux/hooks'
import { createEmployee, unSelectEmployee, updateEmployee } from '../redux/EmployeeSlice';

const Form = () => {
    const selectedEmployee = useAppSelector((state)=> state.employeeInfo.selectedEmployee);
    const dispatch = useAppDispatch();
    const [formInput, setFormInput] = useState({
        name: '',
        email: '',
        gender: '',
        department: '',
        date: '',
    });

    const [error, setError] = useState('');

    const onChangeHandler = (e: any) => {
        const {name, value} = e.target;
        setFormInput((curr)=>{
            return {
                ...curr,
                [name]: value
            }
        })
    }

    const formValidator = (): string => {
        if(formInput.name?.trim()==='') {
            return 'Please enter employee name';
        }
        else if(formInput.email?.trim()==='') {
            return 'Please enter email id';
        }
        else if(formInput.gender?.trim()==='') {
            return 'Please select the gender';
        }
        else if(formInput.department?.trim()==='') {
            return 'Please select the department';
        }
        else if(formInput.date?.trim() === '') {
            return 'Select the Joining Date';
        }
        else {
            return '';
        }
    }

    const resetForm = () => {
        setFormInput({
            name: '',
            email: '',
            gender: '',
            department: '',
            date: '',
        })
        setError('');
    }

    const onSubmitHandler = (mode?: string) => {
        const validationError = formValidator();
        setError(validationError)
        if(!validationError) {
            if(mode ==='update') {
                dispatch(updateEmployee(formInput));
            }
            else {
                dispatch(createEmployee(formInput));
                resetForm();
            }
        }
    }

    useEffect(()=>{
        if(selectedEmployee) {
            setFormInput({
                name: selectedEmployee.name,
                email: selectedEmployee.email,
                gender: selectedEmployee.gender,
                department: selectedEmployee.department,
                date: selectedEmployee.date,
            })
        }
        else {
            resetForm();
        }
    }, [selectedEmployee]);
    
  return (
    <div className='container'>
        <h1>Form Submission</h1>
        <div className='form'>
        <input type="text" name="name" placeholder='Enter Employee name' value={formInput.name} onChange={onChangeHandler}/>
        <input type="email" name="email" placeholder='Enter Email id' value={formInput.email} onChange={onChangeHandler}/>
        <select name="gender" value={formInput.gender} onChange={onChangeHandler}>
            <option value="" disabled hidden>Select Gender</option>
            <option value="male">Male</option>
            <option value="female">Female</option>
            <option value="other">Other</option>
        </select>
        <select name="department" value={formInput.department} onChange={onChangeHandler}>
            <option value="" disabled hidden>Select Department</option>
            <option value="Development">Development</option>
            <option value="R&D">R&D</option>
            <option value="HR">HR</option>
            <option value="Customer Support">Customer Support</option>
            <option value="Marketing">marketing</option>
        </select>
        <input type="date" name="date" value={formInput.date} onChange={onChangeHandler}/>
        {error && <span>{error}</span>}
        { selectedEmployee? 
            <div className='btn-container'>
                <button className='btn-success' onClick={()=> onSubmitHandler('update')}>Update</button>
                <button className='btn-danger' onClick={()=> dispatch(unSelectEmployee())}>Cancel</button>
            </div> :   
            <div className='btn-container'>
                <button className='btn-success' onClick={()=> onSubmitHandler()}>Submit</button>
                <button className='btn-danger' onClick={resetForm}>Reset</button>
            </div>
        }
        </div>
    </div>
  )
}

export default Form