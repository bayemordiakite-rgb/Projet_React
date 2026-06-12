import { Link } from "react-router-dom";

function LandingPage() {
  return (
    <div className="min-h-screen bg-gray-100">

      {/* Navbar */}
      <nav className="flex justify-between items-center p-5 bg-blue-600 text-white">

        {/* Logo */}
        <h1 className="text-2xl font-bold">
          TaskFlow
        </h1>

        {/* Boutons */}
        <div className="space-x-4">

          <Link to="/login">
            <button className="bg-white text-blue-600 px-4 py-2 rounded">
              Login
            </button>
          </Link>

          <Link to="/register">
            <button className="bg-black text-white px-4 py-2 rounded">
              Register
            </button>
          </Link>

        </div>
      </nav>

      {/* Hero Section */}
      <section className="text-center mt-20 px-5">

        <h2 className="text-5xl font-bold text-gray-800">
          Organisez vos tâches facilement
        </h2>

        <p className="mt-5 text-gray-600 text-lg">
          Une application moderne pour gérer votre productivité.
        </p>

        <Link to="/dashboard">
          <button className="mt-8 bg-blue-600 text-white px-6 py-3 rounded-lg">
            Commencer
          </button>
        </Link>

      </section>

      {/* Fonctionnalités */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-20 px-10">

        <div className="bg-white p-6 rounded-xl shadow">
          <h3 className="text-xl font-bold">Gestion simple</h3>
          <p className="mt-3 text-gray-600">
            Ajoutez et supprimez vos tâches rapidement.
          </p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow">
          <h3 className="text-xl font-bold">Suivi des progrès</h3>
          <p className="mt-3 text-gray-600">
            Visualisez vos tâches terminées.
          </p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow">
          <h3 className="text-xl font-bold">Responsive</h3>
          <p className="mt-3 text-gray-600">
            Compatible mobile, tablette et ordinateur.
          </p>
        </div>

      </section>

    </div>
  );
}

export default LandingPage;