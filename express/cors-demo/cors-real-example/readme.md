# React and Express – Frontend & Backend Communication

## Project Overview

This project demonstrates how a React frontend communicates with an Express.js backend using HTTP requests and how CORS (Cross-Origin Resource Sharing) allows communication between different origins.

The React frontend runs on port **3000**, while the Express backend runs on port **5000**.

## 1. Backend – Express.js (Port 5000)

The backend is created using Node.js and Express.js.

### Packages Used

- **express:** Used to create the backend server and define API routes.
- **cors:** Used to allow cross-origin requests from the React frontend.

### Code Explanation

1. Import Express and CORS packages.
2. Create an Express application using `express()`.
3. Define port 5000 for the backend server.
4. Configure CORS middleware to allow requests from `http://localhost:3000`.
5. Allow GET, POST, PUT and DELETE HTTP methods.
6. Enable credentials to support cookies and authentication information in cross-origin requests.
7. Create a GET API endpoint `/api/data`.
8. Send a JSON response containing a message and status.
9. Start the server using `app.listen()`.

### Backend API URL

`http://localhost:5000/api/data`

### API Response

```json
{
    "message": "Hello From Backend!",
    "status": "Success"
}
```

## 2. Frontend – React (Port 3000)

The frontend is created using React.

### Concepts Used

- **useState:** Stores the data received from the backend.
- **fetch():** Sends an HTTP GET request to the Express API.
- **async/await:** Handles asynchronous API communication.
- **response.json():** Converts the JSON response into a JavaScript object.
- **onClick:** Calls the API request function when the user clicks the button.

### Working

1. Create a React component.
2. Initialize state using `useState(null)`.
3. Create a function named `getData()`.
4. Send a GET request to `http://localhost:5000/api/data` using `fetch()`.
5. Convert the response into JSON using `response.json()`.
6. Store the received data using `setData()`.
7. Display the backend response on the React frontend.

## 3. Understanding CORS

CORS stands for Cross-Origin Resource Sharing.

It is a browser security mechanism that controls whether frontend JavaScript running on one origin can access resources from another origin.

In this project:

- Frontend origin: `http://localhost:3000`
- Backend origin: `http://localhost:5000`

Since both applications run on different ports, they have different origins.

The backend uses CORS middleware to allow the React frontend to access its API response.

**Important:** CORS does not start the frontend. It only configures which origins are allowed to access responses through browsers.

## 4. Project Execution Steps

### Step 1: Start Backend

Open the first terminal:

```bash
cd backend
node server.js
```

Backend runs at:

`http://localhost:5000`

### Step 2: Start Frontend

Open a second terminal:

```bash
cd frontend
npm run dev -- --port 3000
```

Frontend runs at:

`http://localhost:3000`

### Step 3: Test API

Open the React application in your browser and click the **Get Backend Data** button.

The frontend sends a GET request to the backend and displays the received JSON data.

You can also directly open the backend API URL:

`http://localhost:5000/api/data`

## 5. Request-Response Flow

1. User clicks the Get Backend Data button in React.
2. React sends a GET request using `fetch()`.
3. The browser checks the CORS policy for the cross-origin request.
4. Express processes the request through the `/api/data` route.
5. Express sends a JSON response.
6. React receives the response and updates its state.
7. The received data is displayed on the frontend.

## 6. Technologies Used

- HTML
- CSS
- JavaScript
- React.js
- Node.js
- Express.js
- CORS
- HTTP GET Request
- JSON

## Conclusion

This project demonstrates basic frontend and backend integration using React and Express.js. It explains how to create an API in Express, configure CORS, send HTTP requests using Fetch API, and display backend data in a React application.