import ButtonBack from "../buttons/Button-back";

export default function WaitingDeckOverlay({ onLeave }) {
  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: "rgba(0,0,0,0.7)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 1000,
      }}
    >
      <p style={{ color: "white", fontSize: "1.2rem", textAlign: "center" }}>
        En attente de la validation du deck de l'adversaire...
      </p>
      <ButtonBack onBack={onLeave} />
    </div>
  );
}
