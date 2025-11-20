const express = require('express');
const cors = require('cors');
const PORT = 5000

const app = express()
app.use(cors({
    origin: ["http://localhost:3000"]
}));
app.use(express.json());

const indexRoute = require('./routes/index');

app.use('/', indexRoute);

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
})