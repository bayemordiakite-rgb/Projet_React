function Register() {
  return (
    <div className="min-h-screen flex justify-center items-center bg-gray-100">

      <div className="bg-white p-8 rounded-xl shadow-lg w-96">

        <h1 className="text-3xl font-bold text-center mb-6">
          Inscription
        </h1>

        <input
          type="text"
          placeholder="Nom"
          className="w-full border p-3 rounded mb-4"
        />

        <input
          type="email"
          placeholder="Email"
          className="w-full border p-3 rounded mb-4"
        />

        <input
          type="password"
          placeholder="Mot de passe"
          className="w-full border p-3 rounded mb-4"
        />

        <button className="w-full bg-black text-white py-3 rounded">
          Créer un compte
        </button>

      </div>

    </div>
  );
}

export default Register;