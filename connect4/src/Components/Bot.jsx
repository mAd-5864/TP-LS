import React, { useEffect } from "react";

export const Bot = ({ boardState, handleCellClick, board, gameOver, turn }) => {

  const BotSimple = () =>{
    let targetColumn;
    do {
        
        targetColumn = Math.floor(Math.random() * boardState.nColumns);
    } while (board[0][targetColumn].clicked);
    console.log("BOT JOGOU coluna: " + targetColumn);
    return targetColumn;
  }

  useEffect(() => {
    if (!turn && !gameOver) {
      const timeout = setTimeout(() => {
        handleCellClick(BotSimple());
      }, 1500);

      return () => clearTimeout(timeout);
    }
  }, [turn, gameOver, board]);

  return null;
};

export default Bot;