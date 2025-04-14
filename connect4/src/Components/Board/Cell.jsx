import React from "react";
import "./Cell.css";

export const Cell = ({ cellState }) => {
    const cellClasses = [
        "cell",
        cellState.value || "",
        cellState.falling ? "falling" : "",
        cellState.isWinner ? "is-winner" : ""
    ].join(" ");

    return <button className={cellClasses} />;
};
