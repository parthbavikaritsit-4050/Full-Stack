

type prop={
    params:Promise<{category:string;slug:string}>;
}


export default async function Blogdetails ({params}:prop) {
   
const {category,slug}= await params;


    return (  

        <div className="p-10">
            <h1 className="text-3xl font-bold text-blue-600">
             Category:{category}
            </h1>
            <p className="mt-4 text-4xl">{slug}</p>
        </div>

    );




}

// acess http://localhost:3000/blog/technology/react