import React from 'react'
import { useState,useEffect } from 'react'
import axios from 'axios'

const Home = () => {

  const [users, setUsers] = useState([])

  useEffect(()=>{
   const fetchData=async()=>{
    try {
      const response=await axios.get('https://orange-rotary-phone-px5577j966vf9wp-5000.app.github.dev/api/products')
      setUsers(response.data)

    } catch (error) {
      console.log("Error fetching products",error.message)
    }

   }
    fetchData()
  },[])

  return (
    <>
    <h1>hello home</h1>
{users.map((user)=>(
  <div key={user._id}>
    <h2>{user.name}</h2>
    <p>{user.description}</p>
    <p>{user.price}</p>
    <p>{user.category}</p>
    <p>{user.stock}</p>
  </div>
))}
    </>
  )
}

export default Home