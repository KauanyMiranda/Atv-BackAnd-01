import 'dotenv/config';
import express from 'express';

const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());

app.get('/hello', (req, res) => {
    res.status(200).json({
        message: "API REST com Node.js funcionando!"
    });
});

app.use((req, res) => {
    res.status(404).json({ error: 'Not Found' });
});

app.use((err, req, res, next) => {
    console.error(err);
    res.status(500).json({ error: 'Internal Server Error' });
});

app.listen(port, ()  => {
    console.log(`Express em http://localhost:${port}`)
})