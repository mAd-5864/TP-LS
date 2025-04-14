import React, { useState, useEffect } from "react";

export const Clock = ({ turn, gameOver, changeTurn }) => {
    const [timer, setTimer] = useState(10);

    useEffect(() => {
        if (!turn || gameOver) {
            setTimer(10);
            return;
        }
        let interval;

        if (turn && !gameOver) {
            interval = setInterval(() => {
                setTimer((prev) => prev - 1);
            }, 1000);
        }

        return () => clearInterval(interval);
    }, [turn, gameOver]);

    useEffect(() => {
        if (timer <= 0 && turn && !gameOver) {
          changeTurn();
          setTimer(10);
        }
      }, [timer, turn, gameOver, changeTurn]);

    return <h2>{ timer + "s"}</h2>;
};
