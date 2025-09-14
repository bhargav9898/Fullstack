// const express = require('express');

import express from 'express';

const app = express();

app.get('/',(req,res)=>{
    res.send('server is ready');
});

// get a lost of 5 jokes

app.get('/api/jokes',(req,res)=>{
    const jokes =[
        {
            id:1,
            title:'A Joke',
            content:'This is Joke'
        },
        {
            id:2,
            title:'B Joke',
            content:'This is B Joke'
        },
        {
            id:3,
            title:'C Joke',
            content:'This is C Joke'
        },
        {
            id:4,
            title:'D Joke',
            content:'This is D Joke'
        },
        {
            id:5,
            title:'E Joke',
            content:'This is E Joke'
        },
        
    ];
    res.send(jokes);
});

const PORT = process.env.PORT || 3000;

app.listen(PORT,()=>{
    console.log(`server At Runnming http://localhost:${PORT}`);
});