import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="container mt-5">
      <h1 className="text-center mb-4">Choose a Project</h1>
      <div className="row justify-content-center">
        <div className="col-md-5 mb-3">
          <div className="card shadow-sm">
            <div className="card-body text-center">
              <h4 className="card-title">Q1. Student Course Dashboard</h4>
              <p className="card-text">
                View available courses with status indicators styled using
                Bootstrap.
              </p>
              <Link to="/courses" className="btn btn-primary">
                Open Project
              </Link>
            </div>
          </div>
        </div>

        <div className="col-md-5 mb-3">
          <div className="card shadow-sm">
            <div className="card-body text-center">
              <h4 className="card-title">Q2. Product Inventory Viewer</h4>
              <p className="card-text">
                Display products with stock availability highlights using
                Bootstrap.
              </p>
              <Link to="/products" className="btn btn-success">
                Open Project
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;
