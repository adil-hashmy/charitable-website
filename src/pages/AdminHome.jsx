import React from "react";
import { Link } from "react-router-dom";

const AdminHome = () => {
  return (
    <div>

      <div className="container">
        <h1>Welcome to Admin Panel</h1>
        <div className="row">
          <div className="col-md-4">
            <div className="card">
              <div className="card-body">
                <h5 className="card-title">Post Approval</h5>
                <p className="card-text">Manage donation posts</p>
                <Link to="/postApproval" className="btn btn-primary">
                  Go to posts
                </Link>
              </div>
            </div>
          </div>
          <div className="col-md-4">
            <div className="card">
              <div className="card-body">
                <h5 className="card-title">Category</h5>
                <div className="row">
                  <div className="col-md-6">
                    <p className="card-text">Manage Category</p>
                    <Link to="/manageCategory" className="btn btn-primary">
                      Manage Category
                    </Link>
                  </div>
                  <div className="col-md-6">
                    <p className="card-text">Add Category</p>
                    <Link to="/addCategory" className="btn btn-primary">
                      Go to Add Category
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="col-md-4">
            <div className="card">
              <div className="card-body">
                <h5 className="card-title">NGO</h5>
                <div className="row">
                  <div className="col-md-6">
                    <p className="card-text">Manage NGO</p>
                    <Link to="/manageNgo" className="btn btn-primary">
                      Go to NGO's
                    </Link>
                  </div>
                  <div className="col-md-6">
                    <p className="card-text">NGO Registration</p>
                    <Link to="/ngoRegistration" className="btn btn-primary">
                      NGO Registration
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminHome;
