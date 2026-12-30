
import { useState } from 'react';

function App() {

    const [data, setData] = useState(null);

    const getData = async () => {

        const response = await fetch(
            'http://localhost:5000/api/data'
        );

        const result = await response.json();

        setData(result);
    };

    return (
        <div>
            <h1>React Frontend</h1>

            <button onClick={getData}>
                Get Backend Data
            </button>

            {data && (
                <div>
                    <h2>{data.message}</h2>
                    <p>{data.status}</p>
                </div>
            )}
        </div>
    );
}

export default App;
