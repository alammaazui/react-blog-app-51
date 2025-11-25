import React from 'react'
import { Link } from 'react-router';
export default function View() {
  return (
    <div className="container my-5">
      <div
        className="row justify-content-center"
        style={{ minHeight: "100vh" }}
      >
        <div className="col-md-10 my-2">
          <div className="card">
            <div className="card-header bg-dark text-light">
              <h1>Blog Title</h1>
            </div>
            <div className="card-body">
              <h4>Blog Title</h4>
              <p>
                Lorem ipsum dolor sit amet, consectetur adipisicing elit. Provident doloremque labore numquam placeat nihil non tenetur deleniti alias, asperiores tempore obcaecati itaque culpa exercitationem dolorem esse velit laboriosam dolor quo. Fugit nam suscipit adipisci cupiditate reiciendis et deleniti eos consequatur provident distinctio, voluptatum minima accusamus veniam quibusdam nisi accusantium, ad architecto eum, sed optio. Nobis explicabo consequatur repellat. Est, aut. Consequuntur, placeat. Voluptas, fuga possimus sequi aperiam adipisci velit eligendi consequuntur ad dignissimos quaerat unde, voluptate repudiandae doloremque saepe consequatur porro ut cum. Sed, repellendus dolores. Dolore accusantium odit ex consectetur hic sed vitae alias itaque, doloremque soluta aliquam sequi!
              </p>
              <p>Written By {"author Name"}</p>
              <Link to="/edit" className="btn btn-dark w-100 my-2">Edit</Link>
              <button className="btn btn-danger w-100 my-2">Delete</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
