import React, { useState } from "react";
import "../../assets/style/backlog.css";
import Selector from "../ui/selector";

/**
 * Page de création d'un backlog pour un projet
 */
export default function Backlog() {
  // État global des rôles disponibles
  const [availableRoles, setAvailableRoles] = useState([
    "Utilisateur", 
    "Administrateur", 
    "Développeur", 
    "Client", 
    "Modérateur"
  ]);
  
  // État des lignes du backlog
  const [rows, setRows] = useState([]);

  /**
   * Fonction d'ajout de ligne dans le tableau
   */
  const addLine = () => {
    setRows([...rows, { 
      id: Date.now() + Math.random(),
      role: "",
      feature: ""
    }]);
  };

  /**
   * Fonction de suppression d'une ligne
   */
  const removeLine = (id) => {
    setRows(rows.filter(row => row.id !== id));
  };

  /**
   * Callback lorsqu'un nouveau type est créé
   */
  const handleNewTypeCreated = (newType) => {
    // Ajouter le nouveau type à la liste globale des rôles
    setAvailableRoles([...availableRoles, newType]);
  };

  /**
   * Mettre à jour le rôle d'une ligne
   */
  const updateRowRole = (id, newRole) => {
    setRows(rows.map(row => 
      row.id === id ? { ...row, role: newRole } : row
    ));
  };

  /**
   * Mettre à jour la fonctionnalité d'une ligne
   */
  const updateRowFeature = (id, newFeature) => {
    setRows(rows.map(row => 
      row.id === id ? { ...row, feature: newFeature } : row
    ));
  };

  return (
    <div id="BacklogPage" className="p-6 bg-gray-50 min-h-screen">      
      <table id="BacklogTab" className="min-w-full bg-white border border-gray-300 rounded-lg overflow-hidden">
        <thead className="bg-gray-200">
          <tr>
            <th scope="col" className="py-3 px-4 border-b font-medium text-left">"En tant que</th>
            <th scope="col" className="py-3 px-4 border-b font-medium text-left">[TYPE D'UTILISATEUR]</th>
            <th scope="col" className="py-3 px-4 border-b font-medium text-left">je peux</th>
            <th scope="col" className="py-3 px-4 border-b font-medium text-left">[FONCTIONALITÉ]"</th>
            <th scope="col" className="py-3 px-4 border-b font-medium text-left w-20">Actions</th>
          </tr>
        </thead>
        <tbody>
          {rows.length === 0 ? (
            <tr>
              <td colSpan="5" className="py-4 px-4 text-center text-gray-500">
                Aucune user story ajoutée. Cliquez sur "Ajouter une ligne" pour commencer.
              </td>
            </tr>
          ) : (
            rows.map((row) => (
              <tr key={row.id} className="hover:bg-gray-50">
                <td className="py-3 px-4 border-b">En tant que</td>
                <td className="py-3 px-4 border-b">
                  <Selector 
                    canCreate={true} 
                    newMessage="Créer un nouveau type" 
                    onOptionCreate={handleNewTypeCreated}
                    options={availableRoles}
                    value={row.role}
                    onChange={(value) => updateRowRole(row.id, value)}
                  />
                </td>
                <td className="py-3 px-4 border-b">je peux</td>
                <td className="py-3 px-4 border-b">
                  <input 
                    type="text" 
                    placeholder="Décrire la fonctionnalité" 
                    className="w-full p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                    value={row.feature}
                    onChange={(e) => updateRowFeature(row.id, e.target.value)}
                  />
                </td>
                <td className="py-3 px-4 border-b text-center">
                  <button 
                    onClick={() => removeLine(row.id)}
                    className="text-red-500 hover:text-red-700 p-1 rounded-full hover:bg-red-50"
                    title="Supprimer cette ligne"
                  >
                    ✕
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
      
      <div className="mt-6 flex justify-between items-center">
        <div className="text-sm text-gray-500">
          {rows.length} ligne(s) ajoutée(s) • {availableRoles.length} rôle(s) disponible(s)
        </div>
        <div className="space-x-3">
          <button 
            onClick={addLine} 
            className="bg-blue-500 hover:bg-blue-600 text-white font-medium py-2 px-4 rounded flex items-center"
          >
            <span className="mr-1">+</span> Ajouter une ligne
          </button>
        </div>
      </div>
    </div>
  );
}