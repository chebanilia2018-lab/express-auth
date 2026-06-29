import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import dotenv from "dotenv";
import cookieParser from "cookie-parser";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

dotenv.config();

const app = express();
const PORT = 3000;

const SECRET = process.env.SECRET_KEY || "test_secret";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// fake DB
const users = [];

// middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(cookieParser());

// static files
app.use(express.static(path.join(__dirname, "public")));

// views
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

/* ======================
   HOME + THEME COOKIE
====================== */

app.get("/", (req, res) => {
    const theme = req.cookies.theme || "light";
    res.render("index", { theme });
});

app.get("/theme/:mode", (req, res) => {
    res.cookie("theme", req.params.mode, { maxAge: 86400000 });
    res.redirect("/");
});

/* ======================
   REGISTER
====================== */

app.get("/register", (req, res) => {
    res.render("register");
});

app.post("/register", async (req, res) => {
    const { username, password } = req.body;

    if (!username || !password) {
        return res.send("fill all fields");
    }

    const exist = users.find(u => u.username === username);
    if (exist) {
        return res.send("user exists");
    }

    const hash = await bcrypt.hash(password, 10);

    users.push({ username, password: hash });

    res.redirect("/login");
});

/* ======================
   LOGIN + JWT
====================== */

app.get("/login", (req, res) => {
    res.render("login");
});

app.post("/login", async (req, res) => {
    const { username, password } = req.body;

    const user = users.find(u => u.username === username);

    if (!user) {
        return res.send("wrong user");
    }

    const ok = await bcrypt.compare(password, user.password);

    if (!ok) {
        return res.send("wrong password");
    }

    const token = jwt.sign(
        { username },
        SECRET,
        { expiresIn: "1h" }
    );

    res.cookie("token", token, {
        httpOnly: true
    });

    res.redirect("/private");
});

/* ======================
   JWT MIDDLEWARE
====================== */

function auth(req, res, next) {
    const token = req.cookies.token;

    if (!token) {
        return res.redirect("/login");
    }

    try {
        const data = jwt.verify(token, SECRET);
        req.user = data;
        next();
    } catch (e) {
        return res.redirect("/login");
    }
}

/* ======================
   PRIVATE
====================== */

app.get("/private", auth, (req, res) => {
    res.render("private", { user: req.user.username });
});

/* ======================
   LOGOUT
====================== */

app.get("/logout", (req, res) => {
    res.clearCookie("token");
    res.redirect("/login");
});

/* ======================
   PUG PAGE
====================== */

app.get("/profile", (req, res) => {
    res.render("profile.pug");
});

/* ======================
   START
====================== */

app.listen(PORT, () => {
    console.log("Server running: http://localhost:" + PORT);
});