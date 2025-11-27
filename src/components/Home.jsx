import { useEffect, useState } from "react";
import { Link } from "react-router";

export default function Home() {
  let [blogs, setBlogs] = useState([]);
  let [ispending, setispending] = useState(true)
  let [error,setError] = useState(false)
  useEffect(() => {

    console.log("first")
    let get_blogs = async () => {
      try {
        let response = await fetch("http://localhost:8000/blogs");
        if(!response.ok){
            throw `error while req ${response.status}`
        }
        let data = await response.json();
  
        setBlogs(data);
        setispending(false)
        console.log("data : ", data);
        
      } 
      catch (error) {
        setError(error)
        setispending(false)
      }
    };
    // setTimeout(()=>{
      get_blogs();

    // },3000)
  }, []);
  console.log("second")
  return (
    <>
      <div className="container my-5">
        <div
          className="row justify-content-center"
          style={{ minHeight: "100vh" }}
        >
          {error && (
            <h1 className="bg-danger text-light text-center h-25">{error}</h1>
          )}
          {ispending && <h1>Loading ...</h1>}
          {blogs.map((blog) => (
            <>
              <div className="col-md-10 my-2">
                <div className="card">
                  <div className="card-header bg-dark text-light">
                    <h1>{blog?.title}</h1>
                  </div>
                  <div className="card-body">
                    <h4>{blog?.title}</h4>
                    <p>Written By {blog?.author}</p>
                    <Link to={`/view/${blog.id}`} className="btn btn-dark w-100 my-2">
                      Read More ...
                    </Link>
                  </div>
                </div>
              </div>
            </>
          ))}
        </div>
      </div>
    </>
  );
}
