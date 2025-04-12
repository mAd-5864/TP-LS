import React, { useState, useEffect } from 'react';
import './App.css';
import { Board } from './Components/Board/Board';
import { Reset } from './Components/UI/Reset';
import { Header } from './Components/UI/Header';
import Menu, { RandomizeFirstPlayer, DisplayName } from './Components/UI/Menu';
import GameOver from './Components/UI/GameOver';

function App() {
  const [gameStarted, setGameStarted] = useState(null);
  const [turn, setTurn] = useState(true);
  const [gameOver, setGameOver] = useState(false);
  const [gameWon, setGameWon] = useState(false);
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

  const checkWin = () => {

  };

  useEffect(() => {
    checkWin();
  }, [board]);

  const handleCellClick = (x, y) => {

  };

  const resetBoard = () => {
    setGameStarted(false)
    setGameOver(false)
    setBoard(createInitialBoard(boardState))
  }

  const handleGameMode = (value) => {
    setGameMode(value);
  };
  const handleStartGame = (value) => {
    setGameStarted(value);
  };

  const handleGameEnd = (won) => {
    setGameOver(true);
    setGameWon(won);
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
          {gameMode === 2 ? (
            <RandomizeFirstPlayer playerOneName={playerOneName} setPlayerOneName={setPlayerOneName}
              playerTwoName={playerTwoName} setPlayerTwoName={setPlayerTwoName} />
          ) : (
            //<Bot turn={turn} lastMove={lastMove} boardWin={boardWin} boxClick={boxClick} boards={boards} gameOver={gameOver} />
            <div></div>
          )}
          <DisplayName playerName={playerOneName} token={"X"} turn={turn} gameOver={gameOver} handleGameEnd={handleGameEnd} gameMode={gameMode} />
          <DisplayName playerName={playerTwoName} token={"O"} turn={!turn} gameOver={gameOver} handleGameEnd={handleGameEnd} gameMode={gameMode} />
          <GameOver nome={turn ? playerTwoName : playerOneName} jogador={turn ? 'O' : 'X'} display={gameOver} resetBoard={resetBoard} empate={empate} />

          <Board boardState={boardState} board={board} handleCellClick={handleCellClick} gameOver={gameOver} gameWon={gameWon} />
          <Reset resetBoard={resetBoard} />
        </>
      )}
    </div>
  );
}

export default App;
