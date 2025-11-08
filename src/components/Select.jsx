import React from 'react'

export default function Select({ label, id, name, value, onChange, options, error }) {
    return (
        <div className="input-container">
            <label htmlFor="category">{label}</label>
            <select
                id={id}
                name={name}
                value={value}
                onChange={onChange}
            >
                <option value="" hidden>
                    Select {label}
                </option>
                {options.map((opt,i) => (
                    <option key={i} value={opt}>
                        {opt}
                    </option>
                ))}
            </select>
            <p className='error'>{error}</p>
        </div>
    )
}
