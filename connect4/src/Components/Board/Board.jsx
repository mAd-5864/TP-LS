import React, { useState } from "react";
import { Cell } from "./Cell";
import "./Board.css";

export const Board = ({ boardState, handleCellClick, board, gameOver, turn, gameMode }) => {
    const [hoveredColumn, setHoveredColumn] = useState(null);

    const handleColumnClick = (col) => {
        if (gameMode===1 && !turn) return;
        if (board[0][col].clicked) return;

        if (!gameOver) {
            handleCellClick(col);
            setHoveredColumn(null);
        }
    };

    let ind = 0;
    let arrayBoard = [];
    if (board.length * board[0].length === boardState.nLines * boardState.nColumns) {
        for (let j = 0; j < boardState.nColumns; j++) {
            let column = [];

            for (let i = 0; i < boardState.nLines; i++) {
                column.push(
                    <Cell key={ind++} x={i} y={j} cellState={board[i][j]}/>
                );
            }

            arrayBoard.push(
                <div
                    key={j}
                    className="coluna"
                    onMouseEnter={() => setHoveredColumn(!(gameMode===1 && !turn) ? j : null)}
                    onMouseLeave={() => setHoveredColumn(null)}
                    onClick={() => handleColumnClick(j)}
                >
                    {column}
                </div>
            );
        }
    }

    const previewRow = (
        <div className="preview-row">
            {Array.from({ length: boardState.nColumns }, (_, j) => (
                <div key={`preview-${j}`} className="preview-cell">
                    {!gameOver && hoveredColumn === j && <div className={`peca-flutuante ${turn ? "X" : "O"}`} />}
                </div>
            ))}
        </div>
    );

    return (
        <div className="board-wrapper">
            {previewRow}
            <div className="board">{arrayBoard}</div>
        </div>
    );
};
