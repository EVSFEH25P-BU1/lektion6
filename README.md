---
author: Lektion 6
date: MMMM dd, YYYY
paging: "%d / %d"
---

# Lektion 6

God dag och välkomna!

## Dagens agenda

1. Frågor och repetition
2. Genomgång av övningar
3. Introduktion till Express.js
   1. Varför Express.js?
   2. Setup och installation
   3. Grundläggande Express-struktur
   4. Din första endpoint
   5. HTTP-metoder och routes
   6. Request-hantering
   7. Response-hantering
   8. Status codes
   9. Felhantering
   10. CRUD med in-memory data
4. Kahoot quiz
5. Övning med handledning

---

# Fråga

kan vi gå igenom dummyJSON och bruno igen? gick lite fort förra ggn

# Svar

Javisst! Vi tittar på Bruno idag igen.

---

# Fråga

Har läst lite om funktioner i funktioner (funktioner som argument). Kommer det i nästa kurs?

# Svar

Det kommer vi prata om idag! Det används för alla endpoints i Express.js.

---

# Fråga

Jag har fortfarande lite svårt att riktigt få in all information och förstå strukturen, skulle det vara möjligt att vi framöver kan ha en (eller fler) video/r med en slags tutorial för att bygga mini-projekt bland kursmaterialet i Omniway, utöver de andra videorna som finns? 
Att du visar steg för steg vad man gör och varför, så får man öva på att skriva koden men samtidigt ha någon som förklarar vad och varför man gör det. Tror det hade hjälpt för mig att jobba lite mer med tutorials i alla fall, så att man får göra något praktiskt utöver informations videos :)

# Svar

Tack för förslaget. Är det typ projekt-videor som är intressanta? Jag funderar och återkommer!

---

# Varför Express vs vanilla Node.js?

```javascript
const http = require('http');

const server = http.createServer((req, res) => {
  if (req.url === '/users' && req.method === 'GET') {
    res.writeHead(200, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ users: [] }));
  } else if (req.url === '/users' && req.method === 'POST') {
    let body = '';
    req.on('data', chunk => { body += chunk; });
    req.on('end', () => {
      // Parse och hantera data...
    });
  }
  // ... och så vidare för varje endpoint
});
```

**Problem:**
- Mycket boilerplate-kod
- Manuell routing
- Manuell body parsing
- Svårt att underhålla

---

# Express.js - enklare och tydligare

```javascript
const express = require('express');
const app = express();

app.use(express.json());

app.get('/users', (req, res) => {
  res.json({ users: [] });
});

app.post('/users', (req, res) => {
  const userData = req.body;
  // Hantera data direkt
});

app.listen(3000);
```

**Mycket mer läsbart och underhållbart**

---

# Fördelar med Express

**Routing**
- Enkelt att definiera endpoints
- Strukturerad URL-hantering
- Stöd för route parameters

**Middleware**
- Modulär kod
- Återanvändbar logik
- Body parsing, autentisering, logging med mera

**Community och ekosystem**
- Stort ekosystem av plugins
- Vältestad och pålitlig
- Bra dokumentation

**Produktivitet**
- Mindre kod att skriva
- Fokusera på affärslogik istället för infrastruktur
- Snabbare utveckling

---

# Setup och installation

```bash
# Skapa projekt
mkdir my-express-app
cd my-express-app
npm init -y

# Installera Express
npm install express
```

---

# Grundläggande Express-struktur

```javascript
// 1. Importera Express
const express = require('express');

// 2. Skapa Express-applikation
const app = express();

// 3. Middleware - parsing av JSON
app.use(express.json());

// 4. Routes (definieras här)
app.get('/', (req, res) => {
  res.send('Hello World!');
});

// 5. Starta servern
app.listen(3000, () => {
  console.log('Server körs på port 300');
});
```

---

# Middleware - vad är det?

**Middleware** = funktioner som körs mellan request och response

```javascript
app.use(express.json());
```

**Vad gör denna middleware?**
- Parsar inkommande JSON data
- Gör den tillgänglig via `req.body`
- Måste finnas INNAN dina routes

**Flödet:**
```
Request → Middleware → Route Handler → Response
```

**Exempel utan express.json():**
```javascript
// req.body skulle vara undefined
app.post('/users', (req, res) => {
  console.log(req.body); // undefined utan middleware!
});
```

---

# Skapa din första endpoint

```javascript
const express = require('express');
const app = express();

app.use(express.json());

// GET endpoint på root-path
app.get('/', (req, res) => {
  res.send('Välkommen till min API!');
});

app.listen(3000, () => {
  console.log('Server körs på http://localhost:3000');
});
```

**Starta servern:**
```bash
node app.js # Testa i webbläsare eller Bruno: http://localhost:3000
```

---

# Request (req) och Response (res)

**Request (req):** Innehåller allt om den inkommande förfrågan:
- `req.params` - URL parameters
- `req.query` - Query string parameters
- `req.body` - Request body (JSON data)
- `req.headers` - HTTP headers
- `req.method` - HTTP-metod (GET, POST, etc.)

**Response (res):** Används för att skicka svar tillbaka:
- `res.send()` - Skicka text/HTML
- `res.json()` - Skicka JSON
- `res.status()` - Sätt status code
- `res.set()` - Sätt headers

---

# res.send() vs res.json()

## res.send()
```javascript
app.get('/text', (req, res) => {
  res.send('Detta är text');
});

app.get('/html', (req, res) => {
  res.send('<h1>Detta är HTML</h1>');
});
```

## res.json()
```javascript
app.get('/user', (req, res) => {
  res.json({
    name: 'Ironman',
    age: 45,
    city: 'Stockholm'
  });
});
```

**Använd res.json() för API:er - det sätter automatiskt rätt Content-Type header**

---

# Starta och testa servern

## Starta servern
```bash
node app.js
```

## Testa med webbläsare
```
http://localhost:3000/
```

## Testa med Bruno/Postman/Insomnia
- GUI för att testa API:er
- Enklare för POST/PUT/DELETE requests
- Kan spara requests

---

# Endpoints och routes

**Route** = URL-sökväg + HTTP-metod

```javascript
// Olika routes
app.get('/users', (req, res) => {
  res.json({ message: 'Hämta alla användare' });
});

app.get('/products', (req, res) => {
  res.json({ message: 'Hämta alla produkter' });
});

app.get('/orders', (req, res) => {
  res.json({ message: 'Hämta alla ordrar' });
});
```

**Varje route är en endpoint i ditt API**

**Best practice:**
- Använd substantiv i plural: `/users`, `/products`
- Håll URL:er enkla och läsbara
- Följ RESTful conventions

---

# HTTP-metoder i Express

```javascript
// GET - hämta data
app.get('/users', (req, res) => {
  res.json({ message: 'Hämta användare' });
});

// POST - skapa ny data
app.post('/users', (req, res) => {
  res.json({ message: 'Skapa användare' });
});

// PUT - uppdatera befintlig data
app.put('/users/:id', (req, res) => {
  res.json({ message: 'Uppdatera användare' });
});

// DELETE - radera data
app.delete('/users/:id', (req, res) => {
  res.json({ message: 'Radera användare' });
});
```

**Samma URL, olika metoder = olika operationer**

---

# HTTP-metoder - när använder vi vad?

## GET
- Hämta data
- Ändrar ALDRIG data på servern
- Kan cachas av webbläsaren

## POST
- Skapa ny resurs
- Skickar data i body

## PUT
- Uppdatera befintlig resurs
- Hela objektet skickas

## DELETE
- Radera resurs

---

# Request-hantering: URL Parameters

**URL parameters** = dynamiska delar av URL:en

```javascript
// Route med parameter
app.get('/users/:id', (req, res) => {
  const userId = req.params.id;
  res.json({ 
    message: `Hämtar användare med id: ${userId}` 
  });
});

// Flera parameters
app.get('/users/:userId/posts/:postId', (req, res) => {
  const { userId, postId } = req.params;
  res.json({ 
    userId: userId,
    postId: postId
  });
});
```

**Testa:**
```
GET http://localhost:3000/users/123
GET http://localhost:3000/users/456/posts/789
```

---

# Request-hantering: Query Parameters

**Query parameters** = optional parametrar efter `?` i URL:en

```javascript
app.get('/users', (req, res) => {
  const { age, city, limit } = req.query;
  
  res.json({
    message: 'Söker användare',
    filters: {
      age: age,
      city: city,
      limit: limit
    }
  });
});
```

**Testa:**
```
GET http://localhost:3000/users?age=25&city=Stockholm&limit=10
```

**Användningsområden:**
- Filtrering
- Sortering
- Paginering
- Sökning

---

# Request-hantering: Request Body

**Request body** = data som skickas med POST/PUT requests

```javascript
app.post('/users', (req, res) => {
  const userData = req.body;
  
  res.json({
    message: 'Skapar användare',
    receivedData: userData
  });
});
```

**Viktigt:**
- Kräver `app.use(express.json())` middleware
- Används för POST och PUT
- Skickas inte i URL:en (säkrare för känslig data)

---

# Request-hantering: Headers

**Headers** = metadata om requesten

```javascript
app.get('/info', (req, res) => {
  const contentType = req.headers['content-type'];
  const userAgent = req.headers['user-agent'];
  const authorization = req.headers['authorization'];
  
  res.json({
    contentType: contentType,
    userAgent: userAgent,
    authorization: authorization
  });
});
```

**Vanliga headers:**
- `Content-Type` - typ av data som skickas
- `Authorization` - autentisering (t.ex. JWT token)
- `User-Agent` - information om klienten
- `Accept` - vilka format klienten accepterar

---

# Response-hantering: res.json()

**res.json()** = skicka JSON-data tillbaka

```javascript
app.get('/user', (req, res) => {
  const user = {
    id: 1,
    name: 'Anna',
    email: 'anna@example.com',
    active: true
  };
  
  res.json(user);
});

app.get('/users', (req, res) => {
  const users = [
    { id: 1, name: 'Anna' },
    { id: 2, name: 'Erik' }
  ];
  
  res.json(users);
});
```

**Sätter automatiskt:**
- `Content-Type: application/json` header
- Konverterar JavaScript-objekt till JSON-sträng

---

# Response-hantering: res.status()

**res.status()** = sätt HTTP status code

```javascript
// Chainad med json()
app.get('/user/:id', (req, res) => {
  const user = findUser(req.params.id);
  
  if (!user) {
    return res.status(404).json({ 
      error: 'Användare hittades inte' 
    });
  }
  
  res.status(200).json(user);
});

// Separat
app.post('/users', (req, res) => {
  const newUser = createUser(req.body);
  res.status(201);
  res.json(newUser);
});
```

**Status() returnerar res-objektet = chaining möjligt**

---

# Response-hantering: res.send()

**res.send()** = skicka olika typer av data

```javascript
// Text
app.get('/text', (req, res) => {
  res.send('Detta är en textsträng');
});

// HTML
app.get('/html', (req, res) => {
  res.send('<h1>Rubrik</h1><p>Text</p>');
});

// Buffer
app.get('/buffer', (req, res) => {
  res.send(Buffer.from('Buffer data'));
});

// Objekt (konverteras automatiskt till JSON)
app.get('/object', (req, res) => {
  res.send({ message: 'Hello' });
});
```

**För API:er: använd res.json() istället för tydlighet**

---

# Response-hantering: Custom Headers

**res.set()** = sätt custom headers

```javascript
app.get('/data', (req, res) => {
  // Sätt en header
  res.set('X-Custom-Header', 'MyValue');
  
  // Sätt flera headers
  res.set({
    'X-Powered-By': 'My API',
    'X-Response-Time': '123ms',
    'Cache-Control': 'no-cache'
  });
  
  res.json({ data: 'example' });
});
```

**Vanliga use cases:**
- CORS headers
- Caching instruktioner
- Custom API metadata
- Rate limiting information

---

# Status codes i praktiken

## 200 OK
```javascript
app.get('/users', (req, res) => {
  const users = getAllUsers();
  res.status(200).json(users);
});
```

## 201 Created
```javascript
app.post('/users', (req, res) => {
  const newUser = createUser(req.body);
  res.status(201).json(newUser);
});
```

## 400 Bad Request
```javascript
app.post('/users', (req, res) => {
  if (!req.body.name) {
    return res.status(400).json({ 
      error: 'Name is required' 
    });
  }
});
```

---

# Status codes i praktiken (fortsättning)

## 404 Not Found
```javascript
app.get('/users/:id', (req, res) => {
  const user = findUser(req.params.id);
  
  if (!user) {
    return res.status(404).json({ 
      error: 'User not found' 
    });
  }
  
  res.json(user);
});
```

## 500 Internal Server Error
```javascript
app.get('/data', (req, res) => {
  try {
    const data = riskyOperation();
    res.json(data);
  } catch (error) {
    res.status(500).json({ 
      error: 'Something went wrong' 
    });
  }
});
```

---

# Felhantering: Validering av input

```javascript
app.post('/users', (req, res) => {
  const { name, email, age } = req.body;
  
  // Validera att fält finns
  if (!name || !email) {
    return res.status(400).json({
      error: 'Name and email are required'
    });
  }
  
  // Validera datatyp
  if (typeof age !== 'number' || age < 0) {
    return res.status(400).json({
      error: 'Age must be a positive number'
    });
  }
  
  // Validera format
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return res.status(400).json({
      error: 'Invalid email format'
    });
  }
  
  // Allt OK - skapa användare
  const newUser = createUser({ name, email, age });
  res.status(201).json(newUser);
});
```

---

# Felhantering: Try-catch

```javascript
app.get('/users/:id', (req, res) => {
  try {
    const userId = parseInt(req.params.id);
    
    // Kan kasta error om user inte finns
    const user = getUserById(userId);
    
    if (!user) {
      return res.status(404).json({ 
        error: 'User not found' 
      });
    }
    
    res.json(user);
    
  } catch (error) {
    console.error('Error:', error);
    res.status(500).json({ 
      error: 'Internal server error',
      message: error.message 
    });
  }
});
```

**Använd try-catch när:**
- Du arbetar med databaser
- Du parsar data
- Du anropar externa API:er
- Operationer kan misslyckas

---

# Felhantering: Error Middleware

**Error middleware** = centraliserad felhantering

```javascript
// Vanliga routes
app.get('/users', (req, res) => {
  // Om något går fel, throw error
  throw new Error('Something went wrong!');
});

// Error middleware - definieras SIST
app.use((err, req, res, next) => {
  console.error('Error:', err.message);
  
  res.status(500).json({
    error: 'Internal Server Error',
    message: err.message
  });
});

app.listen(3000);
```

**Error middleware har 4 parametrar: (err, req, res, next)**

**Alla fel i routes hamnar här automatiskt**

---

# CRUD med in-memory data

**CRUD** = Create, Read, Update, Delete

```javascript
const express = require('express');
const app = express();

app.use(express.json());

// In-memory databas (array)
let users = [
  { id: 1, name: 'Anna', email: 'anna@example.com' },
  { id: 2, name: 'Erik', email: 'erik@example.com' }
];

let nextId = 3;
```

**Data lagras i minnet:**
- Försvinner när servern startas om
- Bra för utveckling och testning
- Senare: ersätt med riktig databas

---

# CREATE - POST endpoint

```javascript
// CREATE - Skapa ny användare
app.post('/users', (req, res) => {
  const { name, email } = req.body;
  
  // Validering
  if (!name || !email) {
    return res.status(400).json({
      error: 'Name and email are required'
    });
  }
  
  // Skapa ny användare
  const newUser = {
    id: nextId++,
    name: name,
    email: email
  };
  
  // Lägg till i array
  users.push(newUser);
  
  // Returnera med 201 Created
  res.status(201).json(newUser);
});
```

---

# READ - GET endpoints

```javascript
// READ - Hämta alla användare
app.get('/users', (req, res) => {
  res.json(users);
});

// READ - Hämta en specifik användare
app.get('/users/:id', (req, res) => {
  const userId = parseInt(req.params.id);
  
  const user = users.find(u => u.id === userId);
  
  if (!user) {
    return res.status(404).json({
      error: 'User not found'
    });
  }
  
  res.json(user);
});
```

**find()** = hittar första elementet som matchar

---

# UPDATE - PUT endpoint

```javascript
// UPDATE - Uppdatera användare
app.put('/users/:id', (req, res) => {
  const userId = parseInt(req.params.id);
  const { name, email } = req.body;
  
  // Hitta användare
  const userIndex = users.findIndex(u => u.id === userId);
  
  if (userIndex === -1) {
    return res.status(404).json({
      error: 'User not found'
    });
  }
  
  // Uppdatera användare
  users[userIndex] = {
    id: userId,
    name: name,
    email: email
  };
  
  res.json(users[userIndex]);
});
```

**findIndex()** = hittar index för elementet

---

# DELETE - DELETE endpoint

```javascript
// DELETE - Radera användare
app.delete('/users/:id', (req, res) => {
  const userId = parseInt(req.params.id);
  
  const userIndex = users.findIndex(u => u.id === userId);
  
  if (userIndex === -1) {
    return res.status(404).json({
      error: 'User not found'
    });
  }
  
  // Ta bort användare från array
  const deletedUser = users.splice(userIndex, 1)[0];
  
  res.json({
    message: 'User deleted',
    user: deletedUser
  });
});
```

**splice()** = tar bort element från array och returnerar dem

---

# Komplett CRUD exempel

```javascript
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
```

---

# Sammanfattning: vad vi har lärt oss

- Varför Express används över vanilla Node.js
- Grundläggande Express-struktur och middleware
- Hur man skapar endpoints med olika HTTP-metoder
- Request-hantering (params, query, body, headers)
- Response-hantering (json, status, send, headers)
- HTTP status codes och när de används
- Felhantering och validering
- Implementera fullständig CRUD med in-memory data
