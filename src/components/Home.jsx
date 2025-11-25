import { useEffect, useState } from "react";
import { Link } from "react-router";

export default function Home() {

    let api_endpoint = "http://locahost:8000/blogs" 
    const [blogs,setBlogs] = useState(false)
    useEffect(()=>{

        const getBlog  = async () => {

            const response = await fetch(api_endpoint)
            
            const data = await response.json()
            setBlogs(data)


        };
        getBlog()

    },[])

  return (
    <>
      <div className="container my-5">
        <div
          className="row justify-content-center"
          style={{ minHeight: "100vh" }}
        >
        {blogs && <div className="col-md-10 my-2">
            <div className="card">
              <div className="card-header bg-dark text-light">
                <h1>{blogs[0]?.title}</h1>
              </div>
              <div className="card-body">
                <h4>{blogs[0]?.title}</h4>
                <p>Written By {blogs[0]?.author}</p>
                <Link to={"/view"} className="btn btn-dark w-100 my-2">
                  Read More ...
                </Link>
              </div>
            </div>
          </div>}
        </div>
      </div>
    </>
  );
}
