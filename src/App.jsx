import "./styles.css";
import React from "react";

const personnes = [
  { nom: "Rami", age: 33, estMember: true },
  { nom: "Ariij", age: 24, estMember: false },
  { nom: "Mohaamed", age: 45, estMember: true },
  { nom: "Meriam", age: 37, estMember: false }
];

export default function App() {
  return (
    <div className="App">
      <ul>
        {personnes
          .filter((p) => p.age >= 35)
          .map((p) => (
            <li key={p.nom}>{p.nom}</li>
          ))}
      </ul>
    </div>
  );
}
