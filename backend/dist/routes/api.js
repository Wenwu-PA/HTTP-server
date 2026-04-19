"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.handleApiRoutes = handleApiRoutes;
const nodemailer_1 = require("../config/nodemailer");
function handleApiRoutes(req, res, url) {
    // CORS headers для всех API запросов
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
    res.setHeader('Access-Control-Max-Age', '86400'); // 24 hours
    // Обработка OPTIONS запросов
    if (req.method === 'OPTIONS') {
        res.writeHead(204);
        res.end();
        return true;
    }
    // Маршрут отправки email
    if (url === '/api/send-email' && req.method === 'POST') {
        handleSendEmail(req, res);
        return true;
    }
    // Тестовые маршруты API
    if (url === '/api/test' || url === '/api/') {
        if (req.method === 'GET') {
            handleGetApi(req, res, url);
            return true;
        }
        if (req.method === 'POST') {
            handlePostApi(req, res);
            return true;
        }
    }
    return false;
}
function handleSendEmail(req, res) {
    let body = '';
    req.on('data', (chunk) => {
        body += chunk.toString();
    });
    req.on('end', async () => {
        try {
            let data;
            const contentType = req.headers['content-type'] || '';
            if (contentType.includes('application/json')) {
                data = JSON.parse(body || '{}');
            }
            else if (contentType.includes('application/x-www-form-urlencoded')) {
                const params = new URLSearchParams(body);
                data = {
                    name: params.get('name') || undefined,
                    email: params.get('email') || '',
                    subject: params.get('subject') || undefined,
                    message: params.get('message') || undefined
                };
            }
            else {
                data = JSON.parse(body || '{}');
            }
            // Валидация
            if (!data.email) {
                const response = {
                    success: false,
                    error: 'Email обязателен для заполнения'
                };
                res.writeHead(400, { 'Content-Type': 'application/json; charset=utf-8' });
                res.end(JSON.stringify(response));
                return;
            }
            // Отправка email
            await (0, nodemailer_1.sendEmail)(data);
            const response = {
                success: true,
                message: 'Письмо успешно отправлено',
                timestamp: new Date().toISOString()
            };
            res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
            res.end(JSON.stringify(response));
        }
        catch (error) {
            console.error('Ошибка при обработке запроса:', error);
            const response = {
                success: false,
                error: 'Внутренняя ошибка сервера',
                details: error instanceof Error ? error.message : 'Unknown error'
            };
            res.writeHead(500, { 'Content-Type': 'application/json; charset=utf-8' });
            res.end(JSON.stringify(response));
        }
    });
    // Обработка ошибок запроса
    req.on('error', (error) => {
        console.error('Ошибка запроса:', error);
        const response = {
            success: false,
            error: 'Ошибка при чтении запроса'
        };
        res.writeHead(400, { 'Content-Type': 'application/json; charset=utf-8' });
        res.end(JSON.stringify(response));
    });
}
function handleGetApi(req, res, url) {
    const response = {
        success: true,
        message: 'GET запрос обработан успешно!',
        data: {
            method: 'GET',
            url: url,
            timestamp: new Date().toISOString(),
            endpoints: {
                'GET /api/test': 'Тестовый GET запрос',
                'POST /api/test': 'Тестовый POST запрос',
                'POST /api/send-email': 'Отправка email'
            }
        }
    };
    res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
    res.end(JSON.stringify(response, null, 2));
}
function handlePostApi(req, res) {
    let body = '';
    req.on('data', (chunk) => {
        body += chunk.toString();
    });
    req.on('end', () => {
        let parsedData = null;
        try {
            parsedData = body ? JSON.parse(body) : null;
        }
        catch {
            parsedData = { raw: body };
        }
        const response = {
            success: true,
            message: 'POST запрос обработан успешно!',
            data: {
                method: 'POST',
                timestamp: new Date().toISOString(),
                receivedData: parsedData,
                headers: req.headers
            }
        };
        res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
        res.end(JSON.stringify(response, null, 2));
    });
}
//# sourceMappingURL=api.js.map