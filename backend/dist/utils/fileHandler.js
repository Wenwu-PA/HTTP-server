"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getContentType = getContentType;
exports.serveStaticFile = serveStaticFile;
const fs_1 = __importDefault(require("fs"));
const path_1 = __importDefault(require("path"));
const MIME_TYPES = {
    '.html': 'text/html',
    '.js': 'text/javascript',
    '.css': 'text/css',
    '.json': 'application/json',
    '.png': 'image/png',
    '.jpg': 'image/jpg',
    '.jpeg': 'image/jpeg',
    '.gif': 'image/gif',
    '.svg': 'image/svg+xml',
    '.ico': 'image/x-icon',
    '.webp': 'image/webp',
    '.txt': 'text/plain',
    '.pdf': 'application/pdf'
};
function getContentType(extname) {
    return MIME_TYPES[extname] || 'application/octet-stream';
}
function serveStaticFile(filePath, buildPath, res) {
    fs_1.default.stat(filePath, (err, stats) => {
        if (err || !stats.isFile()) {
            filePath = path_1.default.join(buildPath, 'index.html');
        }
        const extname = path_1.default.extname(filePath);
        const contentType = getContentType(extname);
        fs_1.default.readFile(filePath, (error, content) => {
            if (error) {
                console.error(`Error reading file ${filePath}:`, error);
                if (error.code === 'ENOENT') {
                    res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' });
                    res.end(`
            <!DOCTYPE html>
            <html>
            <head><title>404 Not Found</title></head>
            <body>
              <h1>404 - Страница не найдена</h1>
              <p>Запрашиваемая страница не существует.</p>
              <a href="/">Вернуться на главную</a>
            </body>
            </html>
          `);
                }
                else {
                    res.writeHead(500, { 'Content-Type': 'text/html; charset=utf-8' });
                    res.end(`
            <!DOCTYPE html>
            <html>
            <head><title>500 Server Error</title></head>
            <body>
              <h1>500 - Внутренняя ошибка сервера</h1>
              <p>Произошла ошибка при обработке запроса.</p>
            </body>
            </html>
          `);
                }
            }
            else {
                res.writeHead(200, {
                    'Content-Type': `${contentType}; charset=utf-8`,
                    'Cache-Control': 'public, max-age=31536000'
                });
                res.end(content, 'utf-8');
            }
        });
    });
}
//# sourceMappingURL=fileHandler.js.map