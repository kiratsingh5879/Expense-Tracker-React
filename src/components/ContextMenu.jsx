import React from 'react'

export default function ContextMenu({ setEditingRowId,expenses,position,setExpense, setPosition, setExpenses, rowId }) {
  if (!position.left && !position.top) return null; // ✅ Always return null explicitly

  return (
    <div
      className="context-menu"
      style={{
        position: 'absolute',
        left: `${position.left}px`,
        top: `${position.top}px`,
        backgroundColor: '#313647',
        border: '1px solid #ccc',
        borderRadius: '6px',
        boxShadow: '0 2px 6px rgba(0,0,0,0.15)',
        padding: '6px 0',
        width: '100px',
        zIndex: 10,
      }}
    >
      <div className="menu-item" onClick={() => {
        const {title,category,amount} = expenses.find(item => item.id === rowId)
        setExpense({title,category,amount})
        setEditingRowId(rowId)
        setPosition({})
      }}>Edit</div>
      <div className="menu-item" onClick={() => {
        setExpenses((prevState) => prevState.filter((exp) =>
          exp.id != rowId
        ))
        setPosition({})
      }}>Delete</div>
    </div>
  );
}
