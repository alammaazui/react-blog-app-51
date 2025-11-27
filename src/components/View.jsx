import React, { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router';
export default function View() {
  let [blog,setBlog]= useState({})
  let {blogid} = useParams()

  useEffect(()=>{

    let get_blog = async ()=>{

      try {
        let response = await fetch(`http://localhost:8000/blogs/${blogid}`)    
        if(!response.ok){
          throw `error while requesting api ${response.status}`
        }
        let blog= await response.json()
        setBlog(blog)
      } catch (error) {
        console.log(error)
      }
    }
    get_blog()

  },[])



  return (
    <div className="container my-5">
      <div
        className="row justify-content-center"
        style={{ minHeight: "100vh" }}
      >
        <div className="col-md-10 my-2">
          <div className="card">
            <div className="card-header bg-dark text-light">
              <h1>{blog?.title}</h1>
            </div>
            <div className="card-body">
              <h4>{blog?.title}</h4>
              <p>
                {blog.description}
              </p>
              <p>Written By {blog?.author}</p>
              <Link to="/edit" className="btn btn-dark w-100 my-2">Edit</Link>
              <button className="btn btn-danger w-100 my-2">Delete</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
