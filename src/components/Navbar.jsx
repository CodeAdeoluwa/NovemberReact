// import "../app.css"
import { NavLink } from "react-router-dom"

function Navbar(){
    return(
        <div>
         <h3 style={{color: "red", fontSize: "20px"}}>Logo</h3>
        <NavLink to={"/counter"} style={({isActive}) => ({
            color: isActive ? "red" : "black",
            textDecoration: isActive ? "underline" : "none"
        })}>
            Counter
        </NavLink>


     <NavLink to={"/clock"} style={({isActive}) => ({
            color: isActive ? "red" : "black",
            textDecoration: isActive ? "underline" : "none"
        })}>
            Clock
        </NavLink>
        </div>
    )
}

export default Navbar