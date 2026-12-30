import type { ReactNode } from "react";
import "./card.css";
 type CardProps={
    title:string;
    children:ReactNode;
 }

 function Card({title,children}:CardProps) {
    
    return (
        <div className="card">
        <h1>Titlle:{title}</h1>
        <div>{children}</div>


        </div>

      );
 }
 
 export default Card;