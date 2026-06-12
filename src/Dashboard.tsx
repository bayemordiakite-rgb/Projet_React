import { useState } from "react";

function Dashboard() {

  // Tableau contenant les tâches
  const [tasks, setTasks] = useState<string[]>([]);

  // State pour stocker la valeur du champ input
  const [newTask, setNewTask] = useState("");

  // Fonction pour ajouter une tâche
  const addTask = () => {

    // Vérifie si le champ n'est pas vide
    if (newTask.trim() === "") return;

    // Ajouter la nouvelle tâche dans le tableau
    setTasks([...tasks, newTask]);

    // Vider le champ input
    setNewTask("");
  };

  // Fonction supprimer tâche
  const deleteTask = (index: number) => {

    // Filtrer toutes les tâches sauf celle sélectionnée
    const updatedTasks = tasks.filter((_, i) => i !== index);

    // Mise à jour du state
    setTasks(updatedTasks);
  };

  return (
    <div className="min-h-screen bg-gray-100 p-10">

      <h1 className="text-4xl font-bold mb-10">
        Dashboard
      </h1>

      {/* Zone ajout tâche */}
      <div className="flex gap-4 mb-10">

        <input
          type="text"
          placeholder="Ajouter une tâche"
          value={newTask}

          // Mise à jour automatique du state
          onChange={(e) => setNewTask(e.target.value)}

          className="flex-1 border p-3 rounded"
        />

        <button
          onClick={addTask}
          className="bg-blue-600 text-white px-6 rounded"
        >
          Ajouter
        </button>

      </div>

      {/* Liste des tâches */}
      <div className="space-y-4">

        {tasks.map((task, index) => (

          <div
            key={index}
            className="bg-white p-4 rounded shadow flex justify-between items-center"
          >

            {/* Nom tâche */}
            <p>{task}</p>

            {/* Bouton suppression */}
            <button
              onClick={() => deleteTask(index)}
              className="bg-red-500 text-white px-4 py-2 rounded"
            >
              Supprimer
            </button>

          </div>

        ))}

      </div>

    </div>
  );
}

export default Dashboard;