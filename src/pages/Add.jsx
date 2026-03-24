import React, { useState } from 'react'
import './Add.css'
import axios from 'axios'
export default function Add() {
  const [message,setmessage]=useState("")
  const [error,seterror]=useState("")
  const [formdata, setformdata] = useState({
    quantity:  "",
    lastUpdated: "",
    available: false
  })

  const handlechange = (e) => {
    const { name, type, value, checked } = e.target
    setformdata({
      ...formdata,
      [name]: type === 'checkbox' ? checked : value
    })
  }
  const submit = async (e) => 
  {
    e.preventDefault()
    try
    {
        const response = await axios.post("http://localhost:4000/inventoryapi/add",formdata)
        if(response.status === 200)
        {
          //alert(response.data)
          seterror("")
          setmessage(response.data)
        }
    }
    catch(err)
    {
         setmessage("")
         if (err.response?.status === 500) 
        {
           seterror("Internal Server Error - Failed to add user")
         } 
         else if (err.request) 
         {
           seterror("Network Error - Server not responding")
         } 
         else 
        {
           seterror("Bad Request - Check your input")
         }
    }
    
    
    // Reset form
    setformdata({
      quantity:"",
      lastUpdated:"",
      available:false
    })
  }

  return (
    <div className="add-container">
      <h3 className="add-title">Add Stock</h3>
 {error && (
      <p style={{ color: "red", textAlign: "center", fontWeight: "bold" }}>
        {error}
      </p>
    )}

    {message && (
      <p style={{ color: "green", textAlign: "center", fontWeight: "bold" }}>
        {message}
      </p>
    )}
      <form className="add-form" onSubmit={submit}>
        <div className="form-group">
          <label htmlFor="quantity">Quantity</label>
          <input
            type="number"
            id="quantity"
            name="quantity"
            placeholder="Enter quantity"
            value={formdata.quantity}
            onChange={handlechange}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="lastUpdated">Last Updated</label>
          <input
            type="date"
            id="lastUpdated"
            name="lastUpdated"
            value={formdata.lastUpdated}
            onChange={handlechange}
            required
          />
        </div>

        <div className="checkbox-group">
          <label htmlFor="available">Available</label>
          <input
            type="checkbox"
            id="available"
            name="available"
            checked={formdata.available}
            onChange={handlechange}
          />
        </div>
        <button type="submit" className="submit-btn">Submit</button>
      </form>
    </div>
  )
}