const express= require('express');
const cors= require('cors');
const noteRoutes = require('./routes/noteRoutes');
const errorMiddleware =require('./middlewares/errorMiddleware');

const app = express();

//middleware

app.use(cors({
    origin :[
        'http://127.0.0.1:5500',
        'http://localhost:5000'
    ]
}
));
app.use(express.json());


// test route
app.get('/api/health',(req,res) =>{
    res.status(200).json({
        success:true,
        Message:"note management api is running"
    });
} );

//notes api routes
app.use('/api/notes',noteRoutes);

//error handling middleware
app.use(errorMiddleware);
module.exports =app;