import { useEffect, useState, useContext } from "react"
import API from "../api/api"
import { CartContext } from "../context/CartContext"

function Home() {

  const [products, setProducts] = useState([])

  const { addToCart } = useContext(CartContext)

  useEffect(() => {

  API.get("/products")
    .then(res => {
      console.log("RESPONSE:", res)
      console.log("DATA:", res.data)
      setProducts(res.data)
    })
    .catch(err => {
      console.log("ERROR:", err)
    })

}, [])

  return (

    <div className="container mt-5">

      <h2 className="mb-4">Products</h2>

      <div className="row">

        {products.length === 0 ? (

          <p>Loading products...</p>

        ) : (

          products.map((product) => (

            <div className="col-md-3 mb-4" key={product.id}>

              <div className="card h-100">

                <img
                  src={product.image}
                  className="card-img-top"
                  alt={product.name}
                />

                <div className="card-body">

                  <h5 className="card-title">
                    {product.name}
                  </h5>

                  <p className="card-text">
                    {product.description}
                  </p>

                  <h6>
                    ${product.price}
                  </h6>

                  <button
                    className="btn btn-primary"
                    onClick={() => addToCart(product)}
                  >
                    Add To Cart
                  </button>

                </div>

              </div>

            </div>

          ))

        )}

      </div>

    </div>

  )
}

export default Home