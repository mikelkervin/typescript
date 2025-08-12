import express from 'express';
const app = express();
app.use(express.json());
app.get('/health', (_,res) => res.json({ok:true}));
app.listen(4000, ()=> console.log('Fullstack backend running on :4000'));
