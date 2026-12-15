// import "./app.css"
import Navbar from "./components/Navbar"
import Footer from "./components/Footer"
import ProfileCard from "./components/ProfileCard"
import Tag from "./components/Tag"
import Counter from "./components/Counter"
import Timer from "./components/Timer"
import { HiOutlineHome } from "react-icons/hi2";
import Clock from "./components/Clock"

import { Routes, Route } from "react-router-dom"
import Unique from "./components/Unique"
import Details from "./components/Details"
import Api from "./components/Api"
import Hook from "./components/Hook"

function App(){

  const name = "Adeoluwa"
  const job = "Software Engineer"
  return(
    <div>
      <Navbar/>
<Hook/>
      <HiOutlineHome/>
      <Api/>
      {/* <h1 className="welcome">Hello World</h1>
      <p>My name is {name} </p>
      <p>I'm a {job}</p> */}

      {/* <ProfileCard name="Adeoluwa" role="Software Engineer"/>
      <ProfileCard name="Solaniyun" role="Lawyer"/> */}

      

        {/* <Tag>   <ProfileCard name="Adeoluwa" role="software engineer"/> </Tag>
        <Tag>   <ProfileCard name="Daniel" role= "Lawyer"/> </Tag>
        <Tag>   <ProfileCard name="Bisi" role="Doctor"/> </Tag>

        <Counter/>
        <Counter/>
        <Timer/> */}

        {/* <Clock/> */}

        <Routes>
        <Route path="/clock" element={<Clock/>}></Route>
        <Route path="/counter" element={<Counter/>}></Route>
        <Route path="/unique" element={<Unique/>}></Route>
        <Route path="/unique/:id" element={<Details/>}></Route>
        </Routes>
      <Footer/>
    </div>
  )
}

export default App