import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="bg-zinc-900 text-white px-8 py-4 flex justify-between items-center">
      
      <h1 className="text-2xl font-bold">
        MockTester AI
      </h1>

      <div className="flex gap-6 text-lg">
        <Link to="/">Home</Link>
        <Link to="/dashboard">Dashboard</Link>
        <Link to="/signup">Signup</Link>
        <Link to="/login">Login</Link>
        
      </div>

    </nav>
  );
}

export default Navbar;