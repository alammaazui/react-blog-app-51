export default function Create() {

    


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
                <form>
                  <input
                    type="text"
                    placeholder="Enter Blog Title"
                    className="form-control my-2"
                  />
                  <input
                    type="text"
                    placeholder="Enter Blog Title"
                    className="form-control my-2"
                  />
                  <textarea
                    type="text"
                    placeholder="Enter Blog Title"
                    className="form-control my-2"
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
