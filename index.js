const express = require("express");
const app = express();
const port = 8080;
//for id
const path = require("path");
const {v4: uuidv4 } = require('uuid');
const methodOverride = require("method-override");


app.use(express.urlencoded({extendd: true}));
app.use(methodOverride("_method"));

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(express.static(path.join(__dirname, "public")));

let posts = [
    {
        id:uuidv4(),
        username :"Aishwarya",
        content: "I love learnig! its quite enjoyable..."
    },
    {
        id:uuidv4(),
        username :"Manisha",
        content: "Hey there! the new Anime is absolutely amazing!!"
    },
    {
        id:uuidv4(),
        username :"Live&love",
        content: "It is all about the people who you are surrounded by..."
    }
];

//api (posts api)...localhost:8080/posts

app.get("/posts", (req,res) =>{
    res.render("index.ejs", {posts});
})

//take new input username, content from user to cretae new post
app.get("/posts/new", (req,res) =>{
    res.render("new.ejs");
})

app.post("/posts", (req,res)=>{
    //console.log(req.body);
    let{username, content} = req.body;
    let id = uuidv4();
    posts.push({id, username, content});
    res.redirect("/posts");
});

app.get("/posts/:id", (req,res)=>{
    let {id} = req.params;
    //console.log(id);
    let post = posts.find((p) => id===p.id); 
    //console.log(post);
    res.render("show.ejs", {post});
});

//patch for changing the content(updating)
app.patch("/posts/:id", (req,res)=>{
    let {id} = req.params;
    let newContent = req.body.content;
    let post = posts.find((p) => id===p.id);
    post.content = newContent;
    console.log(post);
    res.redirect("/posts");
})

app.get("/posts/:id/edit", (req,res)=>{
    let {id} = req.params;
    let post = posts.find((p) => id===p.id);
    res.render("edit.ejs",{post})
})

app.delete("/posts/:id", (req,res)=>{
    let {id} = req.params;
    posts = posts.filter((p) => id!==p.id);
    res.redirect("/posts");
})

app.listen(port, ()=>{
    console.log(`Listening to port ${port}`);
});



//view - ejs files(template files)
//public - css....
//to connect different pages we use redirect