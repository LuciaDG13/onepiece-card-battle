<<<<<<< HEAD
import "./Button-back.css";

export default function ButtonBack({ onBack }) {
  const handleClick = () => {
    if (window.confirm("Quitter la partie en cours ?")) onBack();
  };
  return (
    <button className="button-back" onClick={handleClick} aria-label="Quitter la partie" title="Quitter la partie">
      ←
    </button>
  );
}
=======
import "./Button-back.css";

export default function ButtonBack({ onBack }) {
    return (
        <button className="button-back" onClick={onBack}>
             <p className="button-text"> ← </p>  
        </button>
    );
}
>>>>>>> efd96bba00773adba9e961541beafbf9ef32fadd
