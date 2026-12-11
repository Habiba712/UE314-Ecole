import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import sequelize from './config/db.js';
import classeRoutes from './routes/classeRoutes.js';

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());
app.use('/api/classes', classeRoutes);

app.get('/', (req, res) => {
    res.status(200).json({
        message: 'L314 - Ecole API',
        status: 'is running'
    });
});

const PORT = process.env.PORT || 3000;

const connectDB = async () => {
    try{
        await sequelize.authenticate();
        console.log('DB connection has been successfully established.');
        app.listen(PORT, () =>{
            console.log(`Server is running on http://localhost:${PORT}`);
        })

    }
    catch(error){
        console.error('Unable to connect to DB Mysql', error.message);
        process.exit(1);
    }
}

connectDB();