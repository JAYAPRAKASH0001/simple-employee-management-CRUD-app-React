import React, { useState } from 'react'
import './App.css';
import { useAppDispatch, useAppSelector } from './redux/hooks';
import Form from './components/Form';
import EmployeeTable from './components/EmployeeTable';

const App = () => {
  const dispatch = useAppDispatch();
  
  return (
    <div>
      <Form />
      <EmployeeTable />
    </div>
  )
}

export default App