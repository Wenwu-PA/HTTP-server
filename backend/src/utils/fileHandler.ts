import fs from 'fs';
import path from 'path';
import { ServerResponse } from 'http';

const MIME_TYPES: Record<string, string> = {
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

export function getContentType(extname: string): string {
  return MIME_TYPES[extname] || 'application/octet-stream';
}

export function serveStaticFile(
  filePath: string,
  buildPath: string,
  res: ServerResponse
): void {
  fs.stat(filePath, (err, stats) => {
    if (err || !stats.isFile()) {
      filePath = path.join(buildPath, 'index.html');
    }

    const extname = path.extname(filePath);
    const contentType = getContentType(extname);

    fs.readFile(filePath, (error, content) => {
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
        } else {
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
      } else {
        res.writeHead(200, { 
          'Content-Type': `${contentType}; charset=utf-8`,
          'Cache-Control': 'public, max-age=31536000'
        });
        res.end(content, 'utf-8');
      }
    });
  });
}