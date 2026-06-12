function ForgotPassword() {
  return (
    <div className="min-h-screen flex justify-center items-center bg-gray-100">

      <div className="bg-white p-8 rounded-xl shadow-lg w-96">

        <h1 className="text-3xl font-bold text-center mb-6">
          Réinitialisation
        </h1>

        <input
          type="email"
          placeholder="Votre email"
          className="w-full border p-3 rounded mb-4"
        />

        <button className="w-full bg-blue-600 text-white py-3 rounded">
          Envoyer
        </button>

      </div>

    </div>
  );
}

export default ForgotPassword;