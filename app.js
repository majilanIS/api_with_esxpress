import express from 'express';
import cors from 'cors';
import mongoDB from './config/mongoDB.js'
import Task from './models/task.js';
import router from './routes/taskRouter.js';

const port = 2025;
const app = express();
app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.send('Task Management REST API is running');
});

app.use('/api', router)

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
