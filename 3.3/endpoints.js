const express = require("express");
const app = express();
const port = 3000;

const names = [
  "Jeff",
  "Jason",
  "Reto",
  "Julian",
  "Lazar",
  "Gianluca",
  "Noe",
  "Uros",
  "Rico",
  "Oskar",
  "Oliver",
  "Nael",
  "Latifa",
  "Marlen",
  "Jakub",
  "Izet",
  "Jan",
  "Elias",
  "Tim",
  "Diego",
  "Loris",
  "Linus",
  "Maya",
  "Isabelle",
  "Andreas",
  "Patricia",
  "Sophie",
];

function getTime(timeZone = undefined) {
  const currentTime = new Date();
  return currentTime.toLocaleString("en-US", {
    timeZone,
    hour12: false,
  });
}

app.get("/", (request, response) => {
  const currentTime = getTime();

  response.send("Hello World!");
  console.log(`${currentTime}: Homepage visited`);
});

app.get("/now", (request, response) => {
  const tz = request.query.tz;
  const currentTime = getTime(tz);

  response.send(`The current time is: ${currentTime}.`);
  console.log(`${currentTime}: /now visited.`);
});

app.get("/zli", (request, response) => {
  const currentTime = getTime();

  response.redirect("https://www.zli.ch/");
  console.log(`${currentTime}: User redirected to "https://www.zli.ch/".`);
});

app.get("/name", (request, response) => {
  const currentTime = getTime();
  const randomNum = Math.floor(Math.random() * names.length());
  const selectedName = names[randomNum];

  response.send(`Your randomly selected name is: ${selectedName}.`);
  console.log(`${currentTime}: /name visited: ${selectedName}`);
});

app.post("/name", (request, response) => {
  const { name } = request.body;

  if (!name) {
    return res.status(400).send("Please provide a name in the request body.");
  }

  names.push(name);
  response.send(`Name "${name}" added successfully. Total names: ${names.length}`);
});


const path = require("path");

app.get("/html", (request, response) => {
  const currentTime = getTime();

  response.sendFile(path.join(__dirname, "public", "index.html"));
  console.log(
    `${currentTime}: /html visited. User has been confronted with reality.`
  );
});

app.get("/image", (request, response) => {
  const currentTime = getTime();

  response.sendFile(path.join(__dirname, "public", "images", "cat.jpg"));
  console.log(`${currentTime}: /image visited :3`);
});

app.get("/teapot", (request, response) => {
  const currentTime = getTime();

  response.status(418).send("I'm a teapot!");
  console.log(`${currentTime}: /teapot visited`);
});

app.get("/user-agent", (request, response) => {
  const currentTime = getTime();

  const userAgent = request.get("User-Agent");
  response.send(`Your User-Agent is: ${userAgent}`);
  console.log(`${currentTime}: /user-agent visited: ${userAgent}`);
});

app.get("/secret", (request, response) => {
  const currentTime = getTime();

  response.status(403).send("shh...");
  console.log(`${currentTime}: /secret exposed`);
});

app.get("/xml", (request, response) => {
  const currentTime = getTime();

  response.sendFile(path.join(__dirname, "public", "static.xml"));
  console.log(`${currentTime}: /xml visited`);
});

app.get("/me", (request, response) => {
  const currentTime = getTime();

  response.sendFile(path.join(__dirname, "public", "me.json"));
  console.log(`${currentTime}: /me visited`);
});

app.listen(port, () => {
  const currentTime = getTime();

  console.log(`${currentTime}: Example app listening on port ${port}`);
});
