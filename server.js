import express from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
const port = Number(process.env.PORT || 3000);

app.disable('x-powered-by');
app.use('/public', express.static(path.join(__dirname, 'public'), { maxAge: '1h' }));
app.use('/src', express.static(path.join(__dirname, 'src'), { maxAge: '1h' }));

app.get('/health', (_request, response) => {
  response.json({ status: 'ok', service: 'eduspace-ued', architecture: 'mvc' });
});

app.use((_request, response) => {
  response.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(port, '0.0.0.0', () => {
  console.log(`EduSpace UED đang chạy tại cổng ${port}`);
});
