<<<<<<< HEAD
export default function DefensePanel({ onEncaisser }) {
  return (
    <div className="game-defense">
      <p>Choisis une carte pour bloquer, ou encaisse l'attaque.</p>
      <button onClick={onEncaisser}>Encaisser (-1 PV)</button>
    </div>
  );
}
=======
export default function DefensePanel({ onEncaisser }) {
  const centerStyle = {
    position: "absolute",
    left: "50%",
    top: "50%",
    transform: "translate(-50%, -50%)",
    zIndex: 15,
    textAlign: "center",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: "0.5rem",
  };

  return (
    <div style={centerStyle}>
      <p
        style={{
          margin: 0,
          padding: "0.3rem 0.8rem",
          background: "rgba(0,0,0,0.7)",
          color: "#fff",
          borderRadius: "6px",
          fontSize: "0.7rem",
        }}
      >
        Choisis une carte pour bloquer ou encaisse
      </p>

      <button
        onClick={onEncaisser}
        style={{
          padding: "0.5rem 1.2rem",
          backgroundColor: "#c62828",
          color: "white",
          border: "none",
          borderRadius: "6px",
          cursor: "pointer",
          fontWeight: "bold",
          fontSize: "0.8rem",
        }}
      >
        Encaisser (-1 PV)
      </button>
    </div>
  );
}
>>>>>>> efd96bba00773adba9e961541beafbf9ef32fadd
