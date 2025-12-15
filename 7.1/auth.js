const express = require("express");
const app = express();
const port = 3000;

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
        return response.status(401).send('Error Status 401. Missing Autorization Header.');
    }

    const encoded = authHeader.split(" ")[1];
    const decoded = Buffer.from(encoded, "base64").toString();
    const [username, password] = decoded.split(':');

    if (username === 'zli' && password === 'zli1234') {
        next();
    }

    else {
        response.status(401).send('Invalid username or password.');
    }
}

app.get("/", (request, response) => {
  const currentTime = getTime();

  response.send("Hello World!");
  console.log(`${currentTime}: Homepage visited`);
});

const path = require("path");

app.get("/public", (request, response) => {
  const currentTime = getTime();

  response.sendFile(path.join(__dirname, "public", "public.html"));
  console.log(`${currentTime}: /public visited`);
});

app.get("/private", (request, response) => {
  const currentTime = getTime();

  response.sendFile(path.join(__dirname, "private", "private.html"));
  console.log(`${currentTime}: /private visited.`);
});

app.listen(port, () => {
  const currentTime = getTime();

  console.log(`${currentTime}: Example app listening on port ${port}`);
});
