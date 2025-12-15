const express = require("express");
const session = require("express-session");
const path = require("path");

const app = express();
const port = 3000;

app.use(express.json());

app.use(express.json());

// Session middleware
app.use(
  session({
    secret: "my-secret-key",
    resave: false,
    saveUninitialized: true,
    cookie: { secure: false }
  })
);

function getTime(timeZone = undefined) {
  const currentTime = new Date();
  return currentTime.toLocaleString("en-US", {
    timeZone,
    hour12: false,
  });
}

function auth(request, response, next) {
  const authHeader = request.headers.authorization;

  if (!authHeader) {
    return response.status(401).send("Error 401. Missing Authorization Header.");
  }

  const encoded = authHeader.split(" ")[1];
  const decoded = Buffer.from(encoded, "base64").toString();
  const [username, password] = decoded.split(":");

  if (username === "zli" && password === "zli1234") {
    next();
  } else {
    response.status(401).send("Invalid username or password.");
  }
}

app.get("/", (request, response) => {
  const currentTime = getTime();
  response.send("Hello World!");
  console.log(`${currentTime}: Homepage visited`);
});

app.get("/public", (request, response) => {
  const currentTime = getTime();
  response.sendFile(path.join(__dirname, "public", "public.html"));
  console.log(`${currentTime}: /public visited`);
});

app.get("/private", auth, (request, response) => {
  const currentTime = getTime();
  response.sendFile(path.join(__dirname, "private", "private.html"));
  console.log(`${currentTime}: /private visited`);
});

app.post("/name", (request, response) => {
  const { name } = request.body;
  if (!name) return response.status(400).send("Please provide a name.");

  request.session.name = name;
  response.send(`Name "${name}" saved in session.`);
});

app.get("/name", (request, response) => {
  const name = request.session.name;
  if (!name) return response.send("No name saved in session.");
  response.send(`Name in session: ${name}`);
});

app.delete("/name", (request, response) => {
  if (request.session.name) {
    delete request.session.name;
    response.send("Name deleted from session.");
  } else {
    response.send("No name to delete in session.");
  }
});

app.listen(port, () => {
  const currentTime = getTime();
  console.log(`${currentTime}: Example app listening on port ${port}`);
});
