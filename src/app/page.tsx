
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <div>
      <Navbar />

      <main className="p-10">
        <h1 className="text-2xl font-bold">
          Welcome to DevTinder 🚀
        </h1>

        <p className="mt-4 text-lg">
          Find developer friends and connections.
        </p>
      </main>

      <Footer />
    </div>
  );
}