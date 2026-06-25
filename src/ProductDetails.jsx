import { useParams } from "react-router-dom"
import {useEffect,useState} from "react"
import "./ProductDetails.css"
function ProductDetails(){
    const[products, setProducts] = useState([]);
    async function getdata(){
        const data = await fetch("http://localhost:3000/getproduct");
        const result = await data.json();
        setProducts(result);
    }
    useEffect(()=>{
        getdata();
    },[]);
    const {id} = useParams();
    const product = products.find((p) => p._id=== id);
    if(!product){
        return <h2>Product Not Found</h2>
    }
    return(
        <>
        <ul>
            <li className="Home"><a href="/">Home</a></li>
            <li className="Aboutus"><a href="/About">About us</a></li>
            <li className="Product"><a href="/Products">Product</a></li>
            <li className="Orders"><a href="/Orders">Orders</a></li>
        </ul>
        <div className="solo" >
            <h2>{product.name}</h2>
            <img src={product.image} alt={product.name}/>
            <p>{product.description}</p>
            <h3>₹{product.price}</h3>
        </div>
        </>
    )
}
export default ProductDetails;