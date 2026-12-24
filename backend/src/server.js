require('dotenv').config();
const app = require('./app');
const connectDB = require('./config/db')

const PORT = process.env.PORT || 5000

console.log('hello');
const startServer = async() =>{
    try{
        await connectDB();
        app.listen(PORT, () => {
           console.log(`server running on port ${PORT}`);
        });
    }catch(error) {
        console.error('server start fail:', error.message);
        process.exit(1);
    }
};

startServer();

