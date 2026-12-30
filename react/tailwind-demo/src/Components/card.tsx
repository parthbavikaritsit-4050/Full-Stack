type CardProps = {
    title: string;
    children: React.ReactNode
}
function Card({title,children} : CardProps) {
    return ( 
        
         <div className="rounded-xl bg-white px-3 py-2 shadow-md hover:shadow-xl ">
            <p className="font-bold my-3">{title}</p>
            <div>{children}</div>
        </div>
     );
}

export default Card;
//apply tailwind CSS here