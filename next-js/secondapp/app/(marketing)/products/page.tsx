import Link from "next/link";

const products=[
    {id:101,name:"Laptop",price:89000},
    {id:102,name:"Mobile",price:29000},
    {id:101,name:"Television",price:49000},

]
export default function Products(){
    
return(
    <div className="p=10">
     <h1 className="text-3xl font-bold text-blue-600">Products</h1>

     <div className="grid grid cols-1 gap-5 md:grid-cols-3">
        {
            products.map(products=>(
                <div key={products.id} className="rounded-lg border p-5 ">
                    <h1 className="text-xl font-bold">{products.name}</h1>
                    <p className="my-3">Price:{products.price}</p>

                    <Link href={`/products/${products.id}`}>View Details</Link>
                </div>
            ))
        }

     </div>

    </div>
);  

}


//acess:http://localhost:3000/products/1