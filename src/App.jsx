import React, { useEffect, useState } from "react";
import { Routes, Route } from "react-router";
import Nav from "./components/Nav";
import Footer from "./components/Footer";
import Home from "./components/Home";
import Create from "./components/Create";
import Edit from "./components/Edit";
import View from "./components/View";
export default function App() {
  let obj = {};
  obj = { name: "ali" }; // {name :"ali"}
  obj = { ...obj, age: 18 }; // {name:"ali",age:18}
  obj = { ...obj, gender: "male" }; //{name:"ali",age:18},gender:"male"}

  console.log(obj); // {gender:'male'}

  // let [data,setData] = useState(false)
  // let [error,seterror] = useState(false)
  // let [ispending,setispending] = useState(true)

  // useEffect(()=>{
  //   setTimeout(()=>{
  //     setData(true)
  //     setispending(false)
  //   },3000)

  // },[])

  return (
    //     {error && <h1>Error</h1>}
    //     {ispending && <h1>Loading ...</h1>}
    //     {data && <h1>Data ...</h1>}
    //   </>
    // <Routes>
    //   <Route path="/" element={<Home/>}  ></Route>
    //   <Route path="create" element={<Create/>}  ></Route>
    //   <Route path="edit" element={<Edit/>}  ></Route>
    //   <Route path="view" element={<View/>}  ></Route>
    // </Routes>

    <>
      <Nav />
      <Routes>
        <Route path="/" element={<Home />}></Route>
        <Route path="create" element={<Create />}></Route>
        <Route path="edit/:id" element={<Edit />}></Route>
        <Route path="view/:blogid" element={<View />}></Route>
      </Routes>
      <Footer />
    </>
  );
}
