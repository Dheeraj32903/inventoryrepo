import React, { useState } from 'react'
import axios from 'axios'
import './Update.css'

export default function Update() {
  const [message,setmessage]=useState("")
    const [error,seterror]=useState("")
  const [formdata, setformdata] = useState({
    id: "",
    quantity: "",
    lastUpdated: "",
    available: false
  })

  const handlechange = (e) => {
    const { name, type, value, checked } = e.target

    setformdata({
      ...formdata,
      [name]: type === "checkbox" ? checked : value
    })
  }
const d = {
  ...formdata,quantity:Number(formdata.quantity),id:Number(formdata.id)
}
  const submit = async(e) => {
    e.preventDefault()
     try
    {
        const response = await axios.put("http://localhost:4000/inventoryapi/update",d)
        if(response.status === 201)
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
      id:"",
      quantity:"",
      lastUpdated:"",
      available:false
    })
}
  return (
    <div className="update-wrapper">
      <div className="update-card">
        <h2 className="update-title">Update Stock</h2>
      {message && (
  <p
    style={{
      color: "green",
      textAlign: "center",
      marginBottom: "10px",
      fontWeight: "bold"
    }}
  >
    {message}
  </p>
)}

{error && (
  <p
    style={{
      color: "red",
      textAlign: "center",
      marginBottom: "10px",
      fontWeight: "bold"
    }}
  >
    {error}
  </p>
)}
        <form onSubmit={submit}>
          <div className="form-group">
            <label htmlFor="id">Id</label>
            <input
              type="number"
              name="id"
              value={formdata.id}
              onChange={handlechange}
              placeholder="Enter id"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="quantity">Quantity</label>
            <input
              type="number"
              name="quantity"
              value={formdata.quantity}
              onChange={handlechange}
              placeholder="Enter quantity"
            />
          </div>

          <div className="form-group">
            <label htmlFor="lastUpdated">Last Updated</label>
            <input
              type="date"
              name="lastUpdated"
              value={formdata.lastUpdated}
              onChange={handlechange}
            />
          </div>

          <div className="checkbox-group">
            <label htmlFor="available">Available</label>
            <input
              type="checkbox"
              name="available"
              checked={formdata.available}
              onChange={handlechange}
            />
          </div>

          <button type="submit" className="submit-btn">Update</button>
        </form>
      </div>
    </div>
  )
}