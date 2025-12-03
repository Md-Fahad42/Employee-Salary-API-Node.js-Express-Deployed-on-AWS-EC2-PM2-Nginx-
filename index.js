const express = require('express');

const app = express();

app.get('/',(req,res)=>{
    res.json([
        {
            id:1,
            name:"Fahad",
            salary:90000
        },
        {
            id:2,
            name:"Ali",
            salary:50000
        },
        {
            id:3,
            name:"Farzeen",
            salary:90000
        },
        {
            id:4,
            name:"  Diksha",
            salary:60000
        },
        {
            id:5,
            name:"Farhan",
            salary:70000
        },
    ])
})

app.listen(4000,()=>{
    console.log("App is running....");
})
