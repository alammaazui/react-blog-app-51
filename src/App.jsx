import React from "react";
import { Routes, Route } from "react-router";
import Nav from "./components/Nav";
import Footer from "./components/Footer";
import Home from "./components/Home";
import Create from "./components/Create";
import Edit from "./components/Edit";
import View from "./components/View";
export default function App() {
  return (
    // <Routes>
    //   <Route path="/" element={<Home/>}  ></Route>
    //   <Route path="create" element={<Create/>}  ></Route>
    //   <Route path="edit" element={<Edit/>}  ></Route>
    //   <Route path="view" element={<View/>}  ></Route>
    // </Routes>
    <>
      <Nav/>

      <Routes>
        <Route path="/" element={<Home/>}></Route>
        <Route path="create" element={<Create/>}></Route>
        <Route path="edit" element={<Edit/>}></Route>
        <Route path="view" element={<View/>}></Route>
      </Routes>
      <Footer/>
    </>
  );
}
