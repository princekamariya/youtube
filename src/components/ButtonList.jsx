import React from "react";
import Button from "./Button";

function ButtonList() {
    const list = [
        "All",
        "Gaming",
        "Songs",
        "Live",
        "Soccer",
        "Cricket",
        "Cooking",
        "Movies",
    ];
    return (
        <div className="flex">
            {list.map((name) => (
                <Button key={name} btnName={name} />
            ))}
        </div>
    );
}

export default ButtonList;
