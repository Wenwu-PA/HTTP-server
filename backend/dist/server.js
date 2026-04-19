"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const http_1 = __importDefault(require("http"));
const path_1 = __importDefault(require("path"));
const dotenv_1 = __importDefault(require("dotenv"));
const api_1 = require("./routes/api");
const fileHandler_1 = require("./utils/fileHandler");
dotenv_1.default.config();
const server = http_1.default.createServer((req, res) => {
    const timestamp = new Date().toISOString();
    // console.log(`[${timestamp}] ${req.method} ${req.url}`);
    // Базовые заголовки
    res.setHeader('X-Powered-By', 'Node.js');
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('X-Frame-Options', 'DENY');
    // Путь к статическим файлам React (относительно backend/dist)
    const buildPath = path_1.default.join(__dirname, '../../frontend/dist');
    // Парсинг URL
    const parsedUrl = new URL(req.url || '/', `http://${req.headers.host}`);
    const pathname = parsedUrl.pathname;
    // Обработка API запросов
    if (pathname.startsWith('/api/')) {
        const handled = (0, api_1.handleApiRoutes)(req, res, pathname);
        if (!handled) {
            res.writeHead(404, { 'Content-Type': 'application/json; charset=utf-8' });
            res.end(JSON.stringify({
                success: false,
                error: 'API endpoint не найден',
                method: req.method,
                path: pathname
            }));
        }
        return;
    }
    // Проверка на запрос к фронтенду
    if (req.url === '/' || req.url?.startsWith('/static/') || /\.(.*)$/.test(req.url || '')) {
        let filePath = path_1.default.join(buildPath, pathname === '/' ? 'index.html' : pathname);
        (0, fileHandler_1.serveStaticFile)(filePath, buildPath, res);
    }
    else {
        // Для всех остальных запросов отдаем index.html (для SPA)
        const filePath = path_1.default.join(buildPath, 'index.html');
        (0, fileHandler_1.serveStaticFile)(filePath, buildPath, res);
    }
});
// Порт из .env или 443 по умолчанию
const PORT = process.env.PORT || 443;
const HOST = process.env.HOST || '0.0.0.0';
server.listen(Number(PORT), HOST, () => {
    console.log(`http://localhost:${PORT}`);
    console.log(`http://localhost:${PORT}/api/send-email`);
    console.log(`http://localhost:${PORT}/api/test`);
});
//# sourceMappingURL=server.js.map