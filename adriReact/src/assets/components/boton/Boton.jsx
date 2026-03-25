import React from "react";

const Boton = ({ texto, clickHere }) =>{
    return(
    <button type="button" className="btn btn-success mt-5" onClick={clickHere}>{texto}</button>
)
    
}

export default Boton