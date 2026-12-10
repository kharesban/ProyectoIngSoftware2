import {useEffect,useRef} from "react";
import {Link} from "react-router-dom";
import {mountCase} from "./juego";
import css from "./academia.css?raw";
import b0 from "./arte/b0.webp";
import b1 from "./arte/b1.webp";
import b2 from "./arte/b2.webp";
import b3 from "./arte/b3.webp";
import p0 from "./tripulantes/Alisson.png";
import p1 from "./tripulantes/Ro.png";
import p2 from "./tripulantes/Kim.png";
import p3 from "./tripulantes/Nicole.png";
import p4 from "./tripulantes/José.png";
import p5 from "./tripulantes/Hanako.png";
import p6 from "./tripulantes/Kenya.png";
import p7 from "./tripulantes/Alexis.png";
import p8 from "./tripulantes/Juan.png";
import walk from "../assets/characters-walking.gif";
import trial from "../assets/trial/class-trial.gif";
const assets={trial,b0,b1,b2,b3,p0,p1,p2,p3,p4,p5,p6,p7,p8,walk};

export default function CasoAcademia() {
  const host=useRef(null);
  useEffect(()=>{
    const root=host.current.shadowRoot || host.current.attachShadow({mode:"open"});
    return mountCase(root,assets,css);
  },[]);
  return <div style={{width:"100%",minHeight:"100vh",background:"#111119"}}>
    <div ref={host} />
    <nav aria-label="Modo de recuerdos" style={{padding:"10px 18px"}}><Link style={{color:"#ffe636"}} to="/recuerdos">Abrir el expediente de recuerdos original →</Link></nav>
  </div>;
}
