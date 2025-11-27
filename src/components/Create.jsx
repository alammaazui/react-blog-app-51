import { useState } from "react";
import { useNavigate } from "react-router";

export default function Create() {

  let [data,setData] = useState({}) 

  let nav = useNavigate()

  const post_blog = async (e)=>{
    e.preventDefault()
    try{
        let response = await fetch('http://localhost:8000/blogs',{
          method:"POST",
          headers:{"content-type":"application/json"},
          body:JSON.stringify(data)
        })

        if(!response.ok){
          throw `error while posting blog ${response.status}`
        }
        nav('/')
    } 
    catch(error){
      console.log(error)
    }

  }

  return (
    <>
      <div className="container">
        <div className="row justify-content-center align-content-center" style={{minHeight:'100vh'}}>
          <div className="col-md-10">
            <div className="card">
              <div className="card-header bg-dark text-light">
                <h3>Write Your ideas ...</h3>
              </div>
              <div className="card-body">
                <form onSubmit={(e)=>{post_blog(e)}}>
                  <input
                    type="text"
                    placeholder="Enter Blog Title"
                    className="form-control my-2"
                    onChange={(e)=>{setData({...data,title:e.target.value})}}
                    />
                  <input
                    type="text"
                    placeholder="Enter Blog Author"
                    className="form-control my-2"
                    onChange={(e)=>{setData({...data,author:e.target.value})}}
                    />
                  <textarea
                    type="text"
                    placeholder="Enter Blog Description"
                    className="form-control my-2"
                    onChange={(e)=>{setData({...data,description:e.target.value})}}
                    rows={10}
                  />
                  <input type="submit" className="btn btn-success w-100 my-2" value={'Create Blog'} />
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
