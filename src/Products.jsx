import {Link} from "react-router-dom"
import {useEffect,useState} from "react"
import "./Products.css" 
function Products(){
    const[products, setProducts] = useState([]);
    async function getdata(){
        const data = await fetch("http://localhost:3000/getproduct");
        const result = await data.json();
        console.log(result);
        setProducts(result); //Hi
    }
    useEffect(()=>{
        getdata();
    },[]);
    return(
        <div>
        <div>
        <ul>
            <li className="Home"><a href="/">Home</a></li>
            <li className="Aboutus"><a href="/About">About us</a></li>
            <li className="Product"><a href="/Products">Product</a></li>
            <li className="Orders"><a href="/Orders">Orders</a></li>
        </ul>
        </div>
            <h2>Products</h2>
            {products.map((p) => (
                <Link
                key={p._id}
                to={`/Products/${p._id}`}>
                <div className="solo">
                <img src = {p.image} alt = {p.name}/>
                <h4>{p.name}</h4>
                <p>{p.price}</p>
                </div>
                </Link>
            ))}
        </div>
    )
}
export default Products;