const express = require("express");
const bodyParser = require("body-parser");
const { MongoClient } = require("mongodb");
const path = require("path");

const app = express();

app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static(__dirname + "/public"));

app.listen(3000, () => {
    console.log("Server running on port 3000");
});

app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "public", "index.html"));
});

app.get("/get-movie-detial", (req, res) => {
    res.sendFile(path.join(__dirname, "public", "movie_detail.html"));
});

app.get("/headlines", (req, res) => {
    res.sendFile(path.join(__dirname, "public", "headlines.html"));
});

app.get("/get-all-movies", (req, res) => {
});

app.get("/get-movie-by-id", (req, res) => {
});

app.get("/get-headlines", (req, res) => {
    const client = new MongoClient("mongodb://localhost:27017");
    client.connect().then(() => {
        const db = client.db("movieDB");
        db.collection("headlines").find({}).toArray().then(items => {
            res.json(items);
            client.close();
        });
    });
});

function createNewsCard(item) {
    return `
    <div class="col">
        <div class="card shadow-sm h-100">
            <div class="card-body">
                <h5 class="card-title">${item.title}</h5>
                <p class="card-text text-muted">Author: ${item.author}</p>
            </div>
        </div>
    </div>`;
}

function renderHeadlines() {
    fetch("/get-headlines")
        .then(res => res.json())
        .then(list => {
            const container = document.getElementById("headlines");
            container.innerHTML = "";
            list.forEach(news => {
                container.innerHTML += createNewsCard(news);
            });
        });
}

document.addEventListener("DOMContentLoaded", renderHeadlines);
