import React, { useEffect } from "react";
import "./Cell.css";

export const Cell = (cell) => {
    const handleClick = () => {
        if (!cell.cellState.clicked && !cell.gameOver) {
        }
        cell.handleCellClick(cell.x, cell.y);
    };

    useEffect(() => {
        if (cell.cellState.clicked) {
            handleClick();
        }
    }, [cell.cellState.clicked]);

    const clicked = cell.cellState.clicked ? " clicked " : "";
    let displayValue;
    let cellStyle;

    return (
        <button className={`cell ${cellStyle}`} onClick={handleClick}>
            {displayValue}
        </button>
    );
};
