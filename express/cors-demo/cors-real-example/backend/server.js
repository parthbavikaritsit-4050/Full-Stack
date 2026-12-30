
import express from 'express';
import cors from 'cors';

const app = express();
const PORT = 5000;

// Allow React frontend
app.use(cors({
    origin: 'http://localhost:3000',
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true
}));

// GET API
app.get('/api/data', (req, res) => {
    res.json({
        message: "Hello From Backend!",
        status: "Success"
    });
});

app.listen(PORT, () => {
    console.log("Server started on port 5000");
});
