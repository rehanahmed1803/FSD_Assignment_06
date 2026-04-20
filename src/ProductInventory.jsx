import { useState } from "react";

function ProductInventory() {
  const [products, setProducts] = useState([
    { id: 1, name: "Laptop", price: 55000, stock: 12 },
    { id: 2, name: "Wireless Mouse", price: 750, stock: 0 },
    { id: 3, name: "Keyboard", price: 1500, stock: 4 },
    { id: 4, name: "Monitor", price: 12000, stock: 25 },
    { id: 5, name: "USB Cable", price: 200, stock: 0 },
  ]);

  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [stock, setStock] = useState("");

  const handleAdd = (e) => {
    e.preventDefault();
    if (!name || !price || stock === "") return;
    const newProduct = {
      id: products.length + 1,
      name,
      price: Number(price),
      stock: Number(stock),
    };
    setProducts([...products, newProduct]);
    setName("");
    setPrice("");
    setStock("");
  };

  // Conditional row styling based on stock
  const getRowClass = (stock) => {
    if (stock === 0) return "table-danger";
    if (stock < 5) return "table-warning";
    return "table-success";
  };

  const getStockLabel = (stock) => {
    if (stock === 0) return <span className="badge bg-danger">Out of Stock</span>;
    if (stock < 5) return <span className="badge bg-warning text-dark">Low Stock</span>;
    return <span className="badge bg-success">In Stock</span>;
  };

  return (
    <div className="container mt-4">
      <h2 className="mb-4">Product Inventory Viewer</h2>

      {/* Add Product Form */}
      <div className="card mb-4">
        <div className="card-body">
          <h5 className="card-title">Add New Product</h5>
          <form onSubmit={handleAdd} className="row g-2">
            <div className="col-md-4">
              <input
                type="text"
                className="form-control"
                placeholder="Product Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>
            <div className="col-md-3">
              <input
                type="number"
                className="form-control"
                placeholder="Price (₹)"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
              />
            </div>
            <div className="col-md-3">
              <input
                type="number"
                className="form-control"
                placeholder="Stock Qty"
                value={stock}
                onChange={(e) => setStock(e.target.value)}
              />
            </div>
            <div className="col-md-2">
              <button type="submit" className="btn btn-success w-100">
                Add
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* Product Table */}
      <table className="table table-bordered table-hover">
        <thead className="table-dark">
          <tr>
            <th>ID</th>
            <th>Product</th>
            <th>Price (₹)</th>
            <th>Stock</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {products.map((p) => (
            <tr key={p.id} className={getRowClass(p.stock)}>
              <td>{p.id}</td>
              <td>{p.name}</td>
              <td>{p.price}</td>
              <td>{p.stock}</td>
              <td>{getStockLabel(p.stock)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default ProductInventory;
