import axios from 'axios'
import React, { useEffect, useState } from 'react'

const AxiosConcept = () => {
    const [products,setProducts] =useState([])

    //!Axios is a library ,it is used to handle the Api/http request in frontend.

    const fData=async () =>{
        const {data} = await axios.get("https://fakestoreapi.com/products")
        setProducts(data)
    }
    useEffect(()=>{
        fData()
    },[])
  return (
    <div>
        <h1>AxiosConcept</h1>
        {
        products.length===0? <h1>Loading</h1>:products.map((ele,index)=>{
            return(
                <h3 key={index}>{ele.title}</h3>

            )

         })
        }
    </div>
  )
}

export default AxiosConcept