import React from 'react'
import { useState } from 'react'
import Input from './Input'
import Select from './Select'

export default function ({ setExpenses, expense, setExpense, editingRowId, setEditingRowId }) {


    const validationConfig = {
        title: [{ required: true, message: 'Please enter title' },
        { minLength: 3, message: `Title should be atleast characters long` }],
        category: [{ required: true, message: 'Please select a category' }],
        amount: [{ required: true, message: 'please enter amount'},{pattern:/^\d+$/, message:'enter a valid number'}]
    }
    const [errors, setErrors] = useState({})   // ise set krre hai 
    const validate = (formData) => {
        const errorsData = {}
        Object.entries(formData).forEach(([key, value]) => {
            validationConfig[key].some((rule) => {
                if (rule.required && !value) {
                    errorsData[key] = rule.message
                    return true
                }
                if (rule.minLength && value.length < rule.minLength) {
                    errorsData[key] = rule.message
                    return true
                }
                if(rule.pattern && !rule.pattern.test(value)) {
                    errorsData[key] = rule.message
                    return true
                }
            })
        })
        setErrors(errorsData)
        return errorsData
    }
    const handleChange = (e) => {
        const { name, value } = e.target;
        setExpense((prevState) =>
            ({ ...prevState, [name]: value }))
        setErrors({})
    }
    const handleSubmit = (e) => {
        e.preventDefault()
        const validateResult = validate(expense)
        if (Object.keys(validateResult).length) return
        if (editingRowId) {
            setExpenses((prevState) =>
                prevState.map((exp) =>
                    exp.id === editingRowId ? { ...expense, id: editingRowId } : exp
                )
            );
            setEditingRowId('');
             setExpense({
                title: '',
                category: '',
                amount: ''
            })
        }
        else {
            setExpenses((prevState) => [...prevState, { ...expense, id: crypto.randomUUID() },
            ])
            setExpense({
                title: '',
                category: '',
                amount: ''
            })
        }
    }
    return (
        <div>
            <form className="expense-form" onSubmit={handleSubmit}>
                <Input
                    label="Title"
                    id="title"
                    name="title"
                    value={expense.title}
                    onChange={handleChange}
                    error={errors.title}
                />

                <Select
                    label="Category"
                    id="category"
                    name="category"
                    value={expense.category}
                    onChange={handleChange}
                    options={['Groceries', 'Clothes', 'Bills', 'Education', 'Medicine']}
                    error={errors.category}
                />
                <Input
                    label="Amount"
                    id="amount"
                    name="amount"
                    value={expense.amount}
                    onChange={handleChange}
                    error={errors.amount}
                />
                <button className="add-btn">{editingRowId ? 'Save' : 'Add'}</button>
            </form>
        </div>
    )
}
