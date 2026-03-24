import React, { useEffect, useState } from 'react'
import axios from 'axios'
import './style.css'

export default function DeleteInventory() {
  const [items, setItems] = useState([])
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
//asyn function 
  const fetchItems = async () => {
    try {
      setError('')
      const response = await axios.get('http://localhost:4000/inventoryapi/displayAll')
      setItems(response.data)
    } catch (err) {
      setMessage('')
      setError('Failed to fetch inventory data')
    }
  }

  useEffect(() => {
    fetchItems()
  }, [])

  const handleDelete = async (id) => {
    try {
      const response = await axios.delete(`http://localhost:4000/inventoryapi/delete/${id}`)
      setError('')
      setMessage(response.data)
      fetchItems()
    } catch (err) {
      setMessage('')
      setError('Failed to delete inventory item')
    }
  }

  return (
    <div className="view-users-container">
      <h2>Delete Inventory</h2>

      {message && (
        <p
          style={{
            color: 'green',
            textAlign: 'center',
            fontWeight: 'bold',
            marginBottom: '10px'
          }}
        >
          {message}
        </p>
      )}

      {error && (
        <p
          style={{
            color: 'red',
            textAlign: 'center',
            fontWeight: 'bold',
            marginBottom: '10px'
          }}
        >
          {error}
        </p>
      )}

      {items.length === 0 ? (
        <p className="no-users-message">No inventory data found.</p>
      ) : (
        <div className="table-wrapper">
          <table className="users-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Available</th>
                <th>Last Updated</th>
                <th>Quantity</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {items.map((item) => (
                <tr key={item.id}>
                  <td>{item.id}</td>
                  <td>{item.available ? 'Yes' : 'No'}</td>
                  <td>{item.lastUpdated}</td>
                  <td>{item.quantity}</td>
                  <td>
                    <button
                      type="button"
                      className="submit-btn"
                      style={{
                        marginTop: 0,
                        padding: '0.45rem 0.8rem',
                        fontSize: '0.9rem'
                      }}
                      onClick={() => {
                        if (
                          window.confirm(
                            `Are you sure you want to delete item with ID ${item.id}?`
                          )
                        ) {
                          handleDelete(item.id)
                        }
                      }}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}