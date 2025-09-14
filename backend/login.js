import express from "express";
import bodyParser from "body-parser";
import pg from "pg";
import bcrypt from "bcrypt";
import passport from "passport";
import { Strategy as LocalStrategy } from "passport-local";
import session from "express-session";
import dotenv from "dotenv";
import cors from "cors";

dotenv.config();
//Used  on routes that need protection (login first)
function ensureAuthenticated(req, res, next) {
  if (req.isAuthenticated()) return next();
  res.status(401).json({ error: "You must be logged in to access this resource" });
}



const app = express();
const port = 5000;
const saltRounds = 10;

const db = new pg.Client({
  user: process.env.PG_USER,
  host: process.env.PG_HOST,
  database: process.env.PG_DATABASE,
  password: process.env.PG_PASSWORD,
  port: process.env.PG_PORT,
});
db.connect();

app.use(express.json());
app.use(bodyParser.urlencoded({extended: true}));
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);

app.use(session({
    secret: process.env.SESSION_SECRET || "TOPSECRET",
    resave: false,
    saveUninitialized: true,
    cookie: { maxAge: 1000 * 60 * 60 * 72 },
})
);

app.use(passport.initialize());
app.use(passport.session());

//strategy for login
passport.use(new LocalStrategy(
  { usernameField: 'email', passwordField: 'password' },
  async (email, password, cb) =>{
    try{
        const result = await db.query("select * from users where email = $1", [email]);
        if(result.rows.length === 0) return cb(null, false, {message: "user not found"});

        const user = result.rows[0];
        const match = await bcrypt.compare(password, user.password);
        if(!match) return cb(null, false, {message: "Incorrect password!"});

        return cb(null, user);
    }
    catch(err){
        return cb(err);
    }
})
);

passport.serializeUser((user, cb) => cb(null, user.id)); //store only the user ID in the session cookie
passport.deserializeUser(async (id, cb)=>{
    try{
        const result = await db.query("select * from users where id = $1", [id]);
        if(result.rows.length === 0) return cb(null, false);
        cb(null, result.rows[0]);
    }
    catch(err){
        return cb(err);
    }
});

 //register
app.post("/register", async (req, res)=>{
    const {email, password} = req.body;
    if(!email || !password)
        return res.status(400).json({error: "Missig email or password"});

    try{
        const checkIfExist = await db.query("select * from users where email = $1", [email]);
        if(checkIfExist.rows.length > 0){
            return res.status(400).json({error: "Email already exists. Please log in"});
        }

        const hashedPass = await bcrypt.hash(password, saltRounds);
        const result = await db.query("insert into users (email, password) values ($1, $2) RETURNING id, email", [email, hashedPass]);

        req.login(result.rows[0], (err)=>{
            if(err) return res.status(500).json({error: "Login failed after registration"});
            return res.json({message:"user registered successfully", user: result.rows[0]});
        })
    }
    catch(err){
      console.error("Register route error:", err);
        res.status(500).json({error: "server error"});
    }
});


//login route
app.post("/login", (req, res, next)=>{
  passport.authenticate("local", (err, user, info)=>{
    if(err) return res.status(500).json({error: err});
    if (!user) return res.status(400).json({error: info.message});
    req.login(user, (err)=>{
        if(err) return res.status(500).json({error: "Login failed"});
        res.json({message: "Login successful", user});
    });
  })(req, res, next);
});



app.listen(port, () => console.log(`Server running on http://localhost:${port}`));