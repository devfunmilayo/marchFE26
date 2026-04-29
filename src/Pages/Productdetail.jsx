import React, { useEffect, useState } from 'react'
import { Bars } from 'react-loader-spinner'
import { useParams, useNavigate } from 'react-router-dom'
import axios from 'axios'


const Productdetail = () => {
    const { id } = useParams()
    const navigate = useNavigate()
    const [product, setProduct] = useState(null)
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        const fetchProduct = async () => {
            const response = await axios.get(`${import.meta.env.VITE_BASE_URL}/${id}`)
             console.log(response.data);
            setProduct(response.data)
            setLoading(false)
        }
        fetchProduct()
    }, [id])

        if (loading) {
            return (
                <Bars
                height="80"
                width="80"
                color="#4fa94d"
                ariaLabel="bars-loading"
                wrapperStyle={{}}
                wrapperClass=""
                visible={true}
                />
            );
            }


    return (
    <div className="container mt-4">
        <button className="btn btn-dark mb-3" onClick={() => navigate(-1)}>← Back</button>
        <div className="card p-4">
            <img src={product.thumbnail} alt={product.title} style={{ width: "300px" }} />
            <h2>{product.title}</h2>
            <p>{product.description}</p>
            <p><strong>Brand:</strong> {product.brand}</p>
            <p><strong>Category:</strong> {product.category}</p>
            <p><strong>Price:</strong> ${product.price}</p>
            <p><strong>Discount:</strong> {product.discountPercentage}%</p>
            <p><strong>Rating:</strong> {product.rating}</p>
            <p><strong>Stock:</strong> {product.stock}</p>
            <p><strong>Availability:</strong> {product.availabilityStatus}</p>
            <p><strong>Shipping:</strong> {product.shippingInformation}</p>
            <p><strong>Return Policy:</strong> {product.returnPolicy}</p>
            <p><strong>Warranty:</strong> {product.warrantyInformation}</p>
            <p><strong>Width:</strong> {product.dimensions.width}</p>
            <p><strong>Height:</strong> {product.dimensions.height}</p>
            <p><strong>Depth:</strong> {product.dimensions.depth}</p>
            <h5>Reviews</h5>
            {product.reviews.map((review, idx) => (
                <div key={idx} className="border p-2 mb-2 ml-2">
                   <p>
                <strong>{review.reviewerName}</strong> — {review.rating} {' '}
                {review.rating < 3 ? '⭐' : review.rating <= 4 ? '⭐⭐' : '⭐⭐⭐'}
                    </p>
                    <p>{review.comment}</p>
                    <p><small>{review.date}</small></p>
                </div>
            ))}
            <p><strong>SKU:</strong> {product.sku}</p>
            <p><strong>Discount Percentage:</strong> {product.discountPercentage}</p>
            <p><strong>Min. Order Quantity:</strong> {product.minimumOrderQuantity}</p>
            <p><strong>Tags:</strong> {product.tags.join(', ')}</p>
        </div>
    </div>
)
}

export default Productdetail