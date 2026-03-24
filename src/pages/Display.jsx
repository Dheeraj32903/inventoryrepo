import React, { useEffect, useState } from 'react'
import axios from 'axios'
import './Display.css'

export default function DisplayAll() {
  const [items, setItems] = useState([])
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(true)

  const fetchData = async () => {
    try {
      setError("")
      setLoading(true)

      const response = await axios.get("http://localhost:4000/inventoryapi/displayAll")
      setItems(response.data)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchData()
  }, [])

  return (
    <div className="display-container">
      <h2>All Data</h2>

      {loading ? (
        <p className="message">Loading data...</p>
      ) : error ? (
        <p className="error-message">{error}</p>
      ) : items.length === 0 ? (
        <p className="message">No data found.</p>
      ) : (
        <div className="table-wrapper">
          <table className="data-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Available</th>
                <th>Last Updated</th>
                <th>Quantity</th>
              </tr>
            </thead>
            <tbody>
              {items.map((item) => (
                <tr key={item.id}>
                  <td>{item.id}</td>
                  <td>{item.available ? "Yes" : "No"}</td>
                  <td>{item.lastUpdated}</td>
                  <td>{item.quantity}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}