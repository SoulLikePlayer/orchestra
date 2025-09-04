import React, { useState, useRef, useEffect } from "react";

/**
 * Créer un menu déroulant personnalisé avec option de création via popup
 * 
 * @param {boolean} canCreate - Si true, permet de créer une nouvelle option
 * @param {string} newMessage - Message pour l'option de création
 * @param {function} onOptionCreate - Callback quand une nouvelle option est créée
 * @param {array} options - Options du sélecteur
 * @param {string} value - Valeur sélectionnée
 * @param {function} onChange - Callback quand la sélection change
 * @returns un menu déroulant avec fonctionnalité de création
 */
export default function Selector({ 
  canCreate = false, 
  newMessage = "Créer un nouveau type", 
  onOptionCreate,
  options = [],
  value = "",
  onChange
}) {
  const [showModal, setShowModal] = useState(false);
  const [newOption, setNewOption] = useState("");
  const selectRef = useRef(null);

  const handleSelectChange = (e) => {
    const selectedValue = e.target.value;
    
    if (selectedValue === "create-new") {
      setShowModal(true);
      if (onChange) onChange("");
    } else {
      if (onChange) onChange(selectedValue);
    }
  };

  const handleCreateNew = () => {
    if (newOption.trim() !== "") {
      if (onOptionCreate) {
        onOptionCreate(newOption.trim());
      }
      if (onChange) onChange(newOption.trim());
      setNewOption("");
      setShowModal(false);
    }
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setNewOption("");
  };

  useEffect(() => {
    if (selectRef.current && value) {
      selectRef.current.blur();
    }
  }, [value]);

  return (
    <div className="relative">
      <select
        ref={selectRef}
        value={value}
        onChange={handleSelectChange}
        className="w-full p-2 border border-gray-300 rounded bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
      >
        <option value="" disabled>Sélectionner un type</option>
        {options.map((option, index) => (
          <option key={index} value={option}>{option}</option>
        ))}
        {canCreate && <option value="create-new">-- {newMessage} --</option>}
      </select>

      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-96">
            <h3 className="text-lg font-medium mb-4">Créer un nouveau type</h3>
            <input
              type="text"
              value={newOption}
              onChange={(e) => setNewOption(e.target.value)}
              placeholder="Nom du nouveau type"
              className="w-full p-2 border border-gray-300 rounded mb-4"
              autoFocus
              onKeyDown={(e) => {
                if (e.key === 'Enter') handleCreateNew();
              }}
            />
            <div className="flex justify-end space-x-3">
              <button
                onClick={handleCloseModal}
                className="px-4 py-2 text-gray-600 hover:text-gray-800"
              >
                Annuler
              </button>
              <button
                onClick={handleCreateNew}
                className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 disabled:opacity-50"
                disabled={!newOption.trim()}
              >
                Créer
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}