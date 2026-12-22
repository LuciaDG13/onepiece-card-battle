export default function ResolutionBanner({ message, compte }) {
  const centerStyle = {
    position: "absolute",
    left: "50%",
    top: "50%",
    transform: "translate(-50%, -50%)",
    zIndex: 15,
    textAlign: "center",
  };

  return (
    <div
      style={{
        ...centerStyle,
        padding: "0.5rem 1rem",
        background: "rgba(0,0,0,0.8)",
        color: "#fff",
        borderRadius: "8px",
        fontSize: "0.75rem",
        pointerEvents: "none",
        minWidth: "200px",
      }}
    >
      <p style={{ margin: "0 0 0.3rem", fontWeight: "bold" }}>{message}</p>
      <p style={{ margin: 0, color: "#aaa" }}>{compte > 0 ? compte : ""}</p>
    </div>
  );
}