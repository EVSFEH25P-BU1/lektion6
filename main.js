const express = require('express');
const app = express();

app.use(express.json());

app.get('/hello', (request, response) => {
    response.send('Välkommen till min API!');
});

app.get('/user', (req, res) => {
    res.json({
        name: 'Ironman',
        age: 45,
        city: 'Stockholm'
    });
});

app.get("/food/:food", (req, res) => {
    console.log(req.params.food);
    res.json({ argument: req.params.food });
});

app.get("/food", (req, res) => {
    console.log(req.query);
    console.log(req.body);

    const gluten = req.query.gluten === "true";
    res.status(204).send("");
});

app.listen(3000, () => {
    console.log('Server körs på http://localhost:3000');
});