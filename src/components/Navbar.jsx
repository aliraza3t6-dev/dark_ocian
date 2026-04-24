import { Link } from "react-router-dom"
import { useContext } from "react"
import { CartContext } from "../context/CartContext"

function Navbar() {

  const { cart } = useContext(CartContext)

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
      <div className="container">

        <Link className="navbar-brand" to="/">
          Dark Ocean
        </Link>

        <ul className="navbar-nav me-auto">

          <li className="nav-item">
            <Link className="nav-link" to="/">Home</Link>
          </li>

          <li className="nav-item">
            <Link className="nav-link" to="/cart">
              Cart ({cart.length})
            </Link>
          </li>

        </ul>

        <Link className="btn btn-outline-light me-2" to="/login">
          Login
        </Link>

        <Link className="btn btn-primary" to="/register">
          Register
        </Link>

      </div>
    </nav>
  )
}

export default Navbar