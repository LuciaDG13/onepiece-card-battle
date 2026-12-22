<<<<<<< HEAD
import { useState, useEffect } from "react";
import { Container, Grid, Box } from "@mui/material";
import { fetchCardsFromAPI } from "../services/apiService";
import Card from "../components/cards/Card";

export default function DeckBuilder({ selectedDeck, onToggleCard }) {
  const [availableCards, setAvailableCards] = useState([]);

  useEffect(() => {
    fetchCardsFromAPI(20).then(setAvailableCards);
  }, []);

  return (
    <Container
      sx={{
        height: "min(42vh, 190px)",
        flexShrink: 0,
        width: "100%",
        overflowY: "auto",
        overflowX: "hidden",
        borderRadius: "12px",
        backgroundColor: "rgb(121, 40, 134)",
        boxSizing: "border-box",
        "--card-h": "96px",
        "--card-w": "73px",
      }}
    >
      <Box sx={{ my: 1, color: "white", fontSize: "13px" }}>
        La partie se lancera automatiquement une fois que les deux joueurs auront composé leur deck
      </Box>
      <Grid container spacing={1}>
        {availableCards.map((card) => (
          <Grid item key={card.id}>
            <Card
              card={card}
              isSelected={selectedDeck.some((c) => c.id === card.id)}
              onClick={() => onToggleCard(card)}
            />
          </Grid>
        ))}
      </Grid>
    </Container>
  );
}
=======
import { useState, useEffect } from "react";
import { Container, Grid, Box } from "@mui/material";
import { fetchCardsFromAPI } from "../services/apiService";
import Card from "../components/cards/Card";

export default function DeckBuilder({ selectedDeck, onToggleCard }) {
  const [availableCards, setAvailableCards] = useState([]);

  useEffect(() => {
    fetchCardsFromAPI(20).then(setAvailableCards);
  }, []);

  return (
    <Container
      sx={{
        height: "50vh",
        width: "100%",
        overflowY: "auto",
        overflowX: "hidden",
        borderRadius: "12px",
        backgroundColor: "rgb(121, 40, 134)",
        boxSizing: "border-box"
      }}>
      <Box sx={{ my: 3, color: "white", fontSize: "15px" }}>
        La partie se lancera automatiquement une fois que les deux joueurs auront composé leur deck
      </Box>
      <Grid container spacing={2}>
        {availableCards.map((card) => (
          <Grid item key={card.id}>
            <Card
              card={card}
              isSelected={selectedDeck.some((c) => c.id === card.id)}
              onClick={() => onToggleCard(card)}
            />
          </Grid>
        ))}
      </Grid>
    </Container>
  );
}
>>>>>>> efd96bba00773adba9e961541beafbf9ef32fadd
