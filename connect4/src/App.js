import React, { useState, useEffect } from 'react';
import './App.css';
import { Board } from './Components/Board/Board';
import { Reset } from './Components/UI/Reset';
import { Header } from './Components/UI/Header';
import Bot from './Components/Bot';
import Menu, { RandomizeFirstPlayer, DisplayName } from './Components/UI/Menu';
import GameOver from './Components/UI/GameOver';

function App() {
  const [gameStarted, setGameStarted] = useState(null);
  const [turn, setTurn] = useState(true);
  const [gameOver, setGameOver] = useState(false);
  const [winner, setWinner] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [boardState, setBoardState] = useState({
    nLines: 7,
    nColumns: 7
  });
  const [gameMode, setGameMode] = useState(null);
  const [empate, setEmpate] = useState(false);

  const createInitialBoard = (state) => {
    return Array.from({ length: state.nLines }, () =>
      Array.from({ length: state.nColumns }, () => ({
        value: null,
        clicked: false
      }))
    );
  };
  const [board, setBoard] = useState(() => createInitialBoard(boardState));

  useEffect(() => {
    setBoard(createInitialBoard(boardState));
    setGameStarted(false);
    setGameOver(false);
  }, [boardState]);

  function checkWin(board, nLines, nColumns) {
    const directions = [
      { dx: 0, dy: 1 },   // Horizontal
      { dx: 1, dy: 0 },   // Vertical
      { dx: 1, dy: 1 },   // Diagonal
      { dx: 1, dy: -1 }   // Diagonal
    ];

    for (let x = 0; x < nLines; x++) {
      for (let y = 0; y < nColumns; y++) {
        const cell = board[x][y];
        if (!cell.clicked || !cell.value) continue;

        for (let { dx, dy } of directions) {
          let positions = [{ x, y }];
          let value = cell.value;

          for (let step = 1; step < 4; step++) {
            const nx = x + dx * step;
            const ny = y + dy * step;

            if (
              nx < 0 || nx >= nLines ||
              ny < 0 || ny >= nColumns
            ) break;

            const nextCell = board[nx][ny];
            if (nextCell.value === value) {
              positions.push({ x: nx, y: ny });
            } else break;
          }

          if (positions.length === 4) {
            positions.forEach(pos => {
              board[pos.x][pos.y].isWinner = true; // Marca a célula como vencedora
            });
            return { winner: value, positions };
          }
        }
      }
    }

    return null; // Sem vencedor
  }

  useEffect(() => {
     let result = checkWin(board, boardState.nLines, boardState.nColumns);

    if (result) {
      const { winner, positions } = result
      setWinner(winner === "X" ? playerOneName : playerTwoName);
      handleGameEnd(true);
    }
    if (!result && board.flat().every(cell => cell.clicked) && !gameOver) {
      setWinner("EMPATE");
      setEmpate(true);
      handleGameEnd(true);
    }
  }, [board]);

  const handleCellClick = (y) => {
    if (gameOver) return;

    if (!gameStarted) {
      setGameStarted(true);
    }

    setBoard(prevBoard => {
      const updatedBoard = prevBoard.map(row => row.map(cell => ({ ...cell }))); // copia profunda
      let targetRow = null;

      for (let i = boardState.nLines - 1; i >= 0; i--) {
        if (!updatedBoard[i][y].clicked) {
          targetRow = i;
          break;
        }
      }

      if (targetRow === null) return updatedBoard; // coluna cheia

      updatedBoard[targetRow][y].clicked = true;
      updatedBoard[targetRow][y].value = turn ? "X" : "O";

      return updatedBoard;
    });

    // Alternar jogador
    setTurn(prev => !prev);
  };

  const resetBoard = () => {
    setBoard(createInitialBoard(boardState));
    setGameStarted(false);
    setGameOver(false);
    setTurn(true);
    setWinner(null);
    setEmpate(false);
    setModalOpen(false);
  }

  const handleGameMode = (value) => {
    setGameMode(value);
  };
  const handleStartGame = (value) => {
    setGameStarted(value);
  };

  const handleGameEnd = () => {
    setGameOver(true);
    setModalOpen(true);
  };

  const [playerOneName, setPlayerOneName] = useState("");
  const [playerTwoName, setPlayerTwoName] = useState("");
  const handlePlayerOne = (name) => {
    setPlayerOneName(name.playerOneName);
  };
  const handlePlayerTwo = (name) => {
    setPlayerTwoName(name.playerTwoName);
  };


  return (
    <div className="App">
      <Header boardState={boardState} gameStarted={gameStarted} gameOver={gameOver} />
      <Menu startGame={gameStarted} setStartGame={handleStartGame}
        playerOneName={playerOneName} setPlayerOneName={setPlayerOneName}
        playerTwoName={playerTwoName} setPlayerTwoName={setPlayerTwoName}
        gameMode={gameMode} setGameMode={handleGameMode}
      />
      {gameStarted && (
        <>
          {gameMode === 2 ? (<>
            <GameOver isOpen={modalOpen} onClose={() => setModalOpen(false)} message={winner === playerOneName ? playerOneName + ' GANHOU!' : playerTwoName + ' GANHOU!'} isWin={winner} />
            <RandomizeFirstPlayer playerOneName={playerOneName} setPlayerOneName={setPlayerOneName}
              playerTwoName={playerTwoName} setPlayerTwoName={setPlayerTwoName} /></>
          ) : (<>
            <Bot turn={turn} boardState={boardState} board={board} handleCellClick={handleCellClick} gameOver={gameOver} checkWin={checkWin} />
            <GameOver isOpen={modalOpen} onClose={() => setModalOpen(false)} message={winner === playerOneName ? 'YOU WIN!' : 'YOU LOST!'} isWin={winner === playerOneName} /></>
          )}
          <DisplayName playerName={playerOneName} token={"X"} turn={turn} gameOver={gameOver} changeTurn={() => setTurn(prev => !prev)} gameMode={gameMode} />
          <DisplayName playerName={playerTwoName} token={"O"} turn={!turn} gameOver={gameOver} changeTurn={() => setTurn(prev => !prev)} gameMode={gameMode} />
          <GameOver nome={turn ? playerTwoName : playerOneName} jogador={turn ? 'O' : 'X'} display={gameOver} resetBoard={resetBoard} empate={empate} />

          <Board boardState={boardState} board={board} handleCellClick={handleCellClick} gameOver={gameOver} turn={turn} gameMode={gameMode} />
          <Reset resetBoard={resetBoard} />
        </>
      )}
    </div>
  );
}

export default App;
