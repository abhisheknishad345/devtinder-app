import Link from "next/link";

const Navbar = () => {
  return (
    <nav className="flex justify-between items-center px-6 py-4 border-b border-gray-700">
        <Link href="/">
      <h1 className="text-2xl font-bold">DevTinder</h1>
        </Link>

      <div className="space-x-4">
        <Link href="/login">
        <button className="bg-blue-500 px-4 py-2 rounded-lg">
          Login
        </button>
        </Link>

    <Link href="/signup"> 
        <button className="bg-green-500 px-4 py-2 rounded-lg">
          Signup
        </button>
    </Link>
      </div>
    </nav>
  );
};

export default Navbar;