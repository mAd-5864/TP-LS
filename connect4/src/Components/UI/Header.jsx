import { React } from "react";

import "./Header.css";

export const Header = ({ boardState, gameOver, gameStarted }) => {
    return (
        <div className="header center">
            <header>
                <h1 className="title">Quatro em Linha em React</h1>
                <h2 className="subtitle">Linguagens Script</h2>
            </header>
            <span>
                Tabuleiro {boardState.nLines}x{boardState.nColumns}{" "}
            </span>
        </div>
    );
};
