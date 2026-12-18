import { Link } from "react-router-dom"

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4">
      <h1 className="text-3xl font-bold">JobConnect</h1>
      <div className="flex gap-4">
        <Link to="/login" className="text-primary hover:underline">Login</Link>
        <Link to="/register" className="text-primary hover:underline">Register</Link>
      </div>
    </div>
  )
}