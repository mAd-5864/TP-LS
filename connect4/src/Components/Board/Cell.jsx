import React from "react";
import "./Cell.css";

export const Cell = ({ cellState }) => {
    const cellClasses = [
        "cell",
        cellState.value || "",
        cellState.falling ? "falling" : ""
    ].join(" ");

    return <button className={cellClasses} />;
};
