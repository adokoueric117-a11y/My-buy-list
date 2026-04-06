import { ClipboardPlus, NotebookPen, Trash, Trash2 } from "lucide-react";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function App() {
  // Définition de la structure d'une tâche
  interface Task {
    id: number;
    text: string;
    complete: boolean;
    createdAt: string;
  }

  // Initialisation sécurisée du State avec LocalStorage
  const [Tache, setTache] = useState<Task[]>(() => {
    try {
      const savedTasks = localStorage.getItem('Tache');
      return savedTasks ? JSON.parse(savedTasks) : [];
    } catch (error) {
      console.log("Erreur lors de la lecture du LocalStorage", error);
      return []; // Retourne un tableau vide en cas d'erreur
    }
  });

  const [inputValue, setInputValue] = useState('');

  // Sauvegarde automatique dans le LocalStorage
  useEffect(() => {
    localStorage.setItem('Tache', JSON.stringify(Tache));
  }, [Tache]);

  // Fonction pour ajouter une tâche
  function AddTask(): void {
    if (inputValue.trim() !== '') {
      const now = new Date();
      // Correction de '2min' par '2-digit'
      const timeString = now.toLocaleTimeString('fr-FR', { 
        hour: '2-digit', 
        minute: '2-digit' 
      });

      const newTask: Task = {
        id: Date.now(),
        text: inputValue,
        complete: false,
        createdAt: timeString
      };

      setTache([...Tache, newTask]);
      setInputValue('');
    }
  }

  // Fonction pour supprimer une tâche
  function DeleteTask(id: Task['id']) {
    setTache(Tache.filter(Tach => Tach.id !== id));
  }

  function ClearAll(): void {
  if (Tache.length === 0) return; // Rien à faire si c'est déjà vide

  const confirmClear = window.confirm("Voulez-vous vraiment supprimer toute la liste ?");
  if (confirmClear) {
    setTache([]); // On vide l'état, le LocalStorage suivra via l'useEffect
  }
}

  return (
    <div className="max-w-md mx-auto">
      <div className="flex items-center justify-center">
      <h1 className="text-3xl text-center pt-7 font-bold animate-pulse flex gap-2">My Buy List <NotebookPen size={32}/></h1>
      </div>
      
      <p className="font-thin text-xs text-center text-amber-400 mt-1.5">Noter les choses à acheter, énerve l'oubli. </p>

      <div className="mt-10 flex items-center justify-center">
        <input 
          type="text" 
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          className="border px-4 py-1.5 rounded-l-lg outline-none focus:border-amber-500"
          placeholder="Ajouter un élément..."
        />
        <button 
          className="text-white bg-amber-500 font-semibold p-1.5 rounded-r-lg flex items-center gap-2 cursor-pointer hover:bg-amber-600 transition-colors border" 
          onClick={AddTask}
        >
          Ajouter <ClipboardPlus size={20} />
        </button>
      </div>
      <div className="flex items-center justify-center">
        <button className="mt-10 p-2 bg-green-600 rounded-lg flex gap-1.5"
        onClick={ClearAll}
        >Tout supprimer <Trash/></button>
</div>

      <div className="mt-10">
        <ul className="flex flex-col gap-4">
          {/* Affichage des plus récentes en premier sans modifier l'original */}
          {[...Tache].reverse().map((Tach) => (
            <motion.li 
              key={Tach.id} 
              className="text-lg flex items-center justify-between gap-3 p-3 border rounded-2xl mx-2 bg-gray-700/10 font-semibold italic"
              initial={{opacity: 0, y:-20}}
              animate={{opacity:1, y:0}}
              transition={{duration: 0.4}}
            >
              <p className="flex-1 min-w-0 break-all text-sm">{Tach.text}</p>
              <span className="text-sm text-gray-500 font-normal">crée à {Tach.createdAt}</span>
              
              <button 
                className="text-red-600 cursor-pointer hover:scale-110 transition-transform"
                onClick={() => DeleteTask(Tach.id)}
                title="Supprimer"
              >
                <Trash2 size={20} />
              </button>
            </motion.li>
          ))}
        </ul>
        
        {Tache.length === 0 && (
          <p className="text-center text-gray-400 mt-5">Aucune tâche pour le moment.</p>
        )}
      </div>
    </div>
  );
}
