import React, { useEffect, useState } from 'react'
import { toast } from 'react-toastify'
import  Table from "./Table"

const UseEffectTask1 = () => {
    const[products,setProducts] = useState([])

    const fData = async () =>{
        try{
            const response = await fetch("https://fakestoreapi.com/products");
            const data = await response.json();
            setProducts(data)
          }
          catch(error){
               toast.error("Failed to load the data.please try again later",{position:"top-center"})
          }
    }

    useEffect(()=>{
        fData()
    },[])

    // console.log(products)

        const handleDelete = (id) => {
        const filteredProducts = products.filter(item => item.id !== id)
        setProducts(filteredProducts)
    }
    const handleSortAscending = () => {
    const sortedData = [...products].sort((a, b) =>
        a.title.localeCompare(b.title)
    )
    setProducts(sortedData)
}


  return (
    <div>
    <h1><center>UseEffectTask1</center></h1>
    <button onClick={handleSortAscending}>Sort Title (A-Z)</button>
       {
        products.length===0?<h1>Loading......</h1>:<Table data={products} onDelete={handleDelete}  />
        }

    </div>
  )
}

export default UseEffectTask1