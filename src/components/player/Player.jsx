import "./Player.css";
import Deck from "../deck/Deck";
import { Paper, Typography, Box, Avatar } from "@mui/material";
import { useAuth } from "../../hooks/useAuth";

export default function Player({ player }) {
    const { handleSignOut } = useAuth();

    return (
        <Paper className="player" elevation={0}>
            <Typography className="player-name">
                {player.name}
            </Typography>

            <Avatar
                src={player.image}
                alt={player.name}
                className="player-image"
            />
            
            <button className="deconnexion" onClick={handleSignOut}>
                Se déconnecter
            </button>


            <Box className="player-infos">
                <Typography className="player-hp">
                   PV: {"♥".repeat(player.pv)}
                </Typography>

                <Typography className="player-cards">
                    Cartes restantes: {player.cards}
                </Typography>
            </Box>

            <Box>
                <Deck deck={player.deck} />
            </Box>
        </Paper>
    );
}