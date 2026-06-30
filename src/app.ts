import express from 'express';
import accountController from './controllers/accountController';

const app = express();
app.use(express.json());

app.use('/accounts', accountController);

app.listen(3000, () => {
  console.log('Server is running on port 3000');
});