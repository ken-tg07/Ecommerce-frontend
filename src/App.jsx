import {Routes,Route} from "react-router-dom"
import Home from "./Home.jsx"
import About from "./About.jsx"
import Products from "./Products.jsx"
import ProductDetails from "./ProductDetails.jsx"
import Orders from "./Orders.jsx"
function App(){
    return(
    <>
    <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/About" element={<About />}/>
        <Route path="/Products" element={<Products />}/>
        <Route path="Products/:id" element={<ProductDetails />}/>
        <Route path="/Orders" element={<Orders />}/>
    </Routes>
    </>
    )
}
export default App;