import { useEffect, useState } from "react";
import Card from "./card";

type Post = {
    id?: number;
    title: string;
    body: string;
    userId: number;
}

function PostList() {

    const [posts, setPosts] = useState<Post[]>([]);

    useEffect(() => {
        const fetchData = async () => {
            const response = await fetch("https://jsonplaceholder.typicode.com/posts");
            const json = await response.json();
            setPosts(json);
        }

        fetchData();
    }, [])

    return (
        <>

            <div className="min-h-screen bg-gray-100">

                <div className=" bg-white text-3xl my-3 mx-3 px-16 py-5 font-bold ">Posts</div>



                <div >


                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">

                        {
                            posts.map(post => (

                                <Card title={post.title} key={post.id} >
                                    <p>{post.body}</p>
                                    <small className="font-bold">{post.userId}</small>
                                </Card>

                            ))
                        }
                    </div>
                </div>
            </div>


        </>
    );
}

export default PostList;