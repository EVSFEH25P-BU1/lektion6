const express = require('express');
const app = express();

app.use(express.json());

let users = [
    { id: 1, name: 'Anna', email: 'anna@example.com' },
    { id: 2, name: 'Erik', email: 'erik@example.com' }
];
let nextId = 3;

// CREATE
app.post('/users', (req, res) => {
    const { name, email } = req.body;
    if (!name || !email) {
        return res.status(400).json({ error: 'Name and email required' });
    }
    const newUser = { id: nextId++, name, email };
    users.push(newUser);
    res.status(201).json(newUser);
});

// READ all
app.get('/users', (req, res) => {
    res.json(users);
});

// READ one
app.get('/users/:id', (req, res) => {
    const user = users.find(u => u.id === parseInt(req.params.id));
    if (!user) {
        return res.status(404).json({ error: 'User not found' });
    }
    res.json(user);
});

// UPDATE
app.put('/users/:id', (req, res) => {
    const userId = parseInt(req.params.id);
    const userIndex = users.findIndex(u => u.id === userId);
    if (userIndex === -1) {
        return res.status(404).json({ error: 'User not found' });
    }
    users[userIndex] = { id: userId, ...req.body };
    res.json(users[userIndex]);
});

// DELETE
app.delete('/users/:id', (req, res) => {
    const userIndex = users.findIndex(u => u.id === parseInt(req.params.id));
    if (userIndex === -1) {
        return res.status(404).json({ error: 'User not found' });
    }
    const deleted = users.splice(userIndex, 1)[0];
    res.json({ message: 'User deleted', user: deleted });
});

app.listen(3000, () => console.log('Server running on port 3000'));
