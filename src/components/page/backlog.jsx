import React from "react";
import "../../assets/style/backlog.css";

/**
 * Page de création d'un backlog pour un projet
 */
export default function Backlog() {
    /**
     * Fonction d'ajout de ligne dans le tableau d'id 'BacklogTab' avec
     * préremplisement de certaine ligne telle que "en tant que" et "je peux"
     */
    const addLine = () => {
        const tab = document.getElementById("BacklogTab");
        const tbody = tab.getElementsByTagName("tbody")[0];
        
        const newRow = tbody.insertRow();
        
        const cell1 = newRow.insertCell(0);
        const cell2 = newRow.insertCell(1);
        const cell3 = newRow.insertCell(2);
        const cell4 = newRow.insertCell(3);
        
        cell1.innerHTML = "En tant que";
        cell2.innerHTML = "<input type='text' placeholder='Type utilisateur' />";
        cell3.innerHTML = "je peux";
        cell4.innerHTML = "<input type='text' placeholder='Fonctionnalité' />";
    }

    return (
        <div id="BacklogPage" className="p-6 bg-gray-50 min-h-screen">
            
            <table id="BacklogTab" className="min-w-full bg-white border border-gray-300">
                <thead className="bg-gray-200">
                    <tr>
                        <th scope="col" className="py-2 px-4 border-b">En tant que</th>
                        <th scope="col" className="py-2 px-4 border-b">Type d'utilisateur</th>
                        <th scope="col" className="py-2 px-4 border-b">je peux</th>
                        <th scope="col" className="py-2 px-4 border-b">Fonctionnalité</th>
                    </tr>
                </thead>
                <tbody>
                    {/* Les lignes seront ajoutées ici dynamiquement */}
                </tbody>
            </table>
            
            <button 
                onClick={addLine} 
                className="mt-4 bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
            >
                + Ajouter une ligne
            </button>
        </div>
    )
}