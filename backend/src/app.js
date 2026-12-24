const express= require('express');
const cors= require('cors');

const app = express();

//middleware

app.use(cors());
app.use(express.json());

// test route
app.get('/api/health',(req,res) =>{
    res.status(200).json({
        success:true,
        Message:"note management api is running"
    });
} );

module.exports =app;