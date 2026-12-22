<<<<<<< HEAD
import "./Login.css";

import { Button } from "@mui/material";
import { Google as GoogleIcon } from "@mui/icons-material";
import { useAuth } from "../../hooks/useAuth";

export default function Login({ }) {
    const { error, handleGoogleLogin } = useAuth();

    return (

        <div className="login-space">

            <p className="login-text"> Bienvenue sur ce jeu de cartes One Piece</p>
            <p className="login-text">   Connectez-vous via un compte Google pour jouer </p>
            <p className="login-text-black" >                                 ......</p>        
            <Button startIcon = {<GoogleIcon/>} onClick={handleGoogleLogin}>Connexion Google</Button>
          {error && <p style={{ color: "red" }}>{error}</p>}     

        </div>

    );
=======
import "./Login.css";

import { Button } from "@mui/material";
import { Google as GoogleIcon } from "@mui/icons-material";
import { useAuth } from "../../hooks/useAuth";

export default function Login({ }) {
    const { error, handleGoogleLogin } = useAuth();

    return (

        <div className="login-space">

            <p className="login-text"> Bienvenue sur ce jeu de cartes One Piece</p>
            <p className="login-text">   Connectez-vous via un compte Google pour jouer </p>
            <p className="login-text-black" >                                 ......</p>        
            <Button startIcon = {<GoogleIcon/>} onClick={handleGoogleLogin}>Connexion Google</Button>
          {error && <p style={{ color: "red" }}>{error}</p>}     

        </div>

    );
>>>>>>> efd96bba00773adba9e961541beafbf9ef32fadd
}