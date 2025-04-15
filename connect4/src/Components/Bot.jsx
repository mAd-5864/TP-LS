import React, { useEffect } from "react";

export const Bot = ({ boardState, handleCellClick, board, gameOver, turn, checkWin }) => {
    const availableCols = board[0].map((_, col) => col).filter((col) => !board[0][col].clicked);

    // Simular um movimento para verificar se leva a uma vitoria
    const simulateMove = (tempBoard, col, value) => {        
        const row = tempBoard.findLastIndex((_, i) => !tempBoard[i][col]?.clicked); // retorna a primeira cell nao ocupada
        if (row === -1) return null;

        const boardCopy = tempBoard.map((row) => row.map((cell) => ({ ...cell })));
        boardCopy[row][col] = { ...boardCopy[row][col], clicked: true, value }; // simula a jogada
        const result = checkWin(boardCopy, boardState.nLines, boardState.nColumns); // verifica vitoria
        return result?.winner === value;
    };

    const BotSimple = () => {
        const targetColumn = availableCols[Math.floor(Math.random() * availableCols.length)];
        console.log("BOT JOGOU coluna: " + targetColumn);
        return targetColumn;
    };

    const BotSmart = () => {
        console.log(availableCols);
        
        const opponent = "X";
        const bot = "O";

        // 1o tenta ganhar se possivel
        for (const col of availableCols) {
            if (simulateMove(board, col, bot)) {
                console.log("ganhei aqui: " + col);
                return col;
            }
            console.log("passou ganhar result: "+simulateMove(board, col, bot));
            
        }
        
        // 2o tenta bloquear o jogador
        for (const col of availableCols) {
            if (simulateMove(board, col, opponent)) {
                console.log("block aqui: " + col);
                return col;
            }
            console.log("passou bloquear result: "+simulateMove(board, col, opponent));
        }

        // 3o caso nenhuma das codicoes se verifique joga aleatorio
        return BotSimple();
    };

    useEffect(() => {
        if (!turn && !gameOver) {
            const timeout = setTimeout(() => {
                handleCellClick(BotSmart());
            }, 1500);

            return () => clearTimeout(timeout);
        }
    }, [turn, gameOver, board]);

    return null;
};

export default Bot;
