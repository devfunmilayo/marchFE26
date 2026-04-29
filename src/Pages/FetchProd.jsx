import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { Bars } from 'react-loader-spinner'
import { useNavigate } from 'react-router-dom'

const FetchProd = () => {
    const [products, setproducts] = useState([])
    const [loading, setloading] = useState(true)
    const navigate = useNavigate()

    useEffect(()=>{
        const makeRequest=async()=>{
            let response = await axios.get(`${import.meta.env.VITE_BASE_URL}?limit=20`)
            console.log(response.data);
            setproducts(response.data.products)
            setloading(false)

        }
        makeRequest()
    }, [])
  return (
    <div className='d-flex justify-content-center align-items-center flex-wrap gap-4 mt-3'>{
        
        loading?(<Bars
            height="80"
            width="80"
            color="#4fa94d"
            ariaLabel="bars-loading"
            wrapperStyle={{}}
            wrapperClass=""
            visible={true}
            />):
                products.map((_, idx)=>(
                    <div className="card" style={{ maxWidth: "18rem", height: "600px"}} key={idx}>
                  <img src={_.images[0]} className="card-img-top" alt="..."/>
                  <div className="card-body">
                  
                    <h5 className="card-title">{_.id}. {_.title}</h5>
                    <p className="card-text">{_.description.slice(0,100)}....</p>
                    <p className="card-text">Category: {_.category}</p>
                    <a href="#" className="btn btn-primary">Price: {_.price}</a> <br />
                    <button className="btn btn-success mt-2" onClick={() => navigate(`/product/${_.id}`)}>
                    View Details
                </button>
                  </div>
                </div>
                                ))
            

            
        
        
        }</div>
  )
}

export default FetchProd