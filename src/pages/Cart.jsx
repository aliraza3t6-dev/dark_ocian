import { useContext } from "react"
import { CartContext } from "../context/CartContext"

function Cart() {

  const { cart, removeFromCart } = useContext(CartContext)

  const total = cart.reduce((sum, item) => sum + item.price, 0)

  return (

    <div className="container mt-5">

      <h2 className="mb-4">Shopping Cart</h2>

      {cart.length === 0 ? (

        <p>Your cart is empty</p>

      ) : (

        <>

          <div className="row">

            {cart.map((item, index) => (

              <div className="col-md-4 mb-4" key={index}>

                <div className="card">

                  <img
                    src={item.image}
                    className="card-img-top"
                    alt={item.name}
                  />

                  <div className="card-body">

                    <h5>{item.name}</h5>

                    <p>${item.price}</p>

                    <button
                      className="btn btn-danger"
                      onClick={() => removeFromCart(index)}
                    >
                      Remove
                    </button>

                  </div>

                </div>

              </div>

            ))}

          </div>

          <h4>Total: ${total}</h4>

        </>

      )}

    </div>

  )

}

export default Cart