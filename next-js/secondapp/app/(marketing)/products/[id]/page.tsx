

type prop={
    params:Promise<{id:string}>;
}


export default async function Productdetails ({params}:prop) {
   
const {id}= await params;


    return (  

        <div className="p-10">
            <h1 className="text-3xl font-bold text-blue-600">
                Product Details
            </h1>
            <p className="mt-4 text-4xl">Product ID :{id}</p>
        </div>

    );


}

//acess:http://localhost:3000/products/1