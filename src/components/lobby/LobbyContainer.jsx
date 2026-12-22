<<<<<<< HEAD
import "./LobbyContainer.css";

export default function LobbyContainer({ children, wide }) {
  return <div className={wide ? "lobby-container lobby-wide" : "lobby-container"}>{children}</div>;
}
=======
import "./LobbyContainer.css";

export default function LobbyContainer({ children }) {
  return (
    <div className="lobby-container">
        {children}
       
      </div>
  );
}
>>>>>>> efd96bba00773adba9e961541beafbf9ef32fadd
