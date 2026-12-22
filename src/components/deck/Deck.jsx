<<<<<<< HEAD
import "./deck.css";
import Minicard from "../cards/Minicard";

export default function Deck({ deck }) {
   return (
       <div className="deck">

            {deck.map((card) => (
                <Minicard
                    key={card.id}
                    minicard={card}
                />
            ))}

       </div>
   );
=======
import "./Deck.css";
import Minicard from "../cards/Minicard";

export default function Deck({ deck }) {
   return (
       <div className="deck">

            {deck.map((card) => (
                <Minicard
                    key={card.id}
                    minicard={card}
                />
            ))}

       </div>
   );
>>>>>>> efd96bba00773adba9e961541beafbf9ef32fadd
}