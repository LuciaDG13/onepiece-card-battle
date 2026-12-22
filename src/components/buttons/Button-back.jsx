import "./Button-back.css";

export default function ButtonBack({ onBack }) {
    return (
        <button className="button-back" onClick={onBack}>
             <p className="button-text"> ← </p>  
        </button>
    );
}