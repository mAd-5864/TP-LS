import { React } from "react";
import { Cell } from "./Cell";
import "./Board.css";

export const Board = ({ boardState, handleCellClick, board, gameOver, gameWon }) => {
    let ind = 0;
    let arrayBoard = [];
    if (board.length * board[0].length === boardState.nLines * boardState.nColumns) {
        for (let i = 0; i < boardState.nLines; i++) {
            let row = [];
            for (let j = 0; j < boardState.nColumns; j++) {
                row.push(
                    <Cell
                        key={ind++}
                        x={i}
                        y={j}
                        handleCellClick={handleCellClick}
                        cellState={board[i][j]}
                        gameOver={gameOver}
                        gameWon={gameWon}
                    />
                );
            }
            let rowClass = i % 2 === 0 ? " even " : " odd ";
            arrayBoard.push(
                <div key={i} className={"linha" + rowClass}>
                    {row}
                </div>
            );
        }
    }

    return <div className="board">{arrayBoard}</div>;
};
