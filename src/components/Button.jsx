import React from "react";

function Button({ btnName }) {
    return (
        <div>
            <button className="px-5 py-2 m-3 bg-gray-200 rounded-lg">
                {btnName}
            </button>
        </div>
    );
}

export default Button;
