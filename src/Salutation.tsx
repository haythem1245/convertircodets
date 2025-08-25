import React from "react";

// Interface pour les props
interface SalutationProps {
  nom: string; // Le nom est une chaîne de caractères
}

// Composant fonctionnel typé
const Salutation: React.FC<SalutationProps> = ({ nom }) => {
  return <div>Bonjour, {nom} !</div>;
};

export default Salutation;
