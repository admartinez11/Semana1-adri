import { useState } from "react";
import "./App.css";
import Acordeon from "./assets/components/acordion/Acordion";
import Boton from "./assets/components/boton/Boton";
import Boton2 from "./assets/components/boton/Boton2";
import Card from "./assets/components/card/Card";
import Carousel from "./assets/components/carousel/Carousel";
import DropDown from "./assets/components/dropdown/Dropdown";
import Lista from "./assets/components/list/List";
import Modal from "./assets/components/modal/Modal";
import Popover from "./assets/components/popovers/Popovers";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <Acordeon></Acordeon>

      <Boton
        texto={"Excelente"}
        clickHere={() => alert("mega excelente")}
      ></Boton>

      <Boton2></Boton2>

      <div className="card-contenedor">
        <Card></Card>
        <Card></Card>
        <Card></Card>
      </div>

      <Carousel></Carousel>

      <DropDown></DropDown>

      <Lista></Lista>

      <Modal></Modal>

      <div className="card-contenedor">
      <Popover></Popover>
      </div>
    
    </>
  );
}

export default App;
