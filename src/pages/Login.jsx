import { useState } from "react"
import API from "../api/api"
import { useNavigate } from "react-router-dom"

function Login() {

  const navigate = useNavigate()

  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

  const handleLogin = async (e) => {
    e.preventDefault()

    try {

      const res = await API.post("/login", {
        email,
        password
      })

      alert(res.data.message)

      navigate("/")

    } catch (err) {

      alert(err.response.data.message)

    }
  }

  return (

    <div className="container mt-5" style={{maxWidth:"400px"}}>

      <h2 className="mb-4">Login</h2>

      <form onSubmit={handleLogin}>

        <input
          type="email"
          className="form-control mb-3"
          placeholder="Email"
          onChange={(e)=>setEmail(e.target.value)}
        />

        <input
          type="password"
          className="form-control mb-3"
          placeholder="Password"
          onChange={(e)=>setPassword(e.target.value)}
        />

        <button className="btn btn-primary w-100">
          Login
        </button>

      </form>

    </div>

  )
}

export default Login