import "./PartyCode.css";

export default function PartyCode({ partyId }) {
  return (
    <div className="party-code">
     
        Code de la partie : <strong>{partyId}</strong>
        
    </div>
  );
}