"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.createTransporter = void 0;
exports.sendEmail = sendEmail;
const nodemailer_1 = __importDefault(require("nodemailer"));
const dotenv_1 = __importDefault(require("dotenv"));
dotenv_1.default.config();
const getEmailConfig = () => {
    const user = process.env.GMAIL_USER;
    const pass = process.env.GMAIL_APP_PASSWORD;
    if (!user || !pass) {
        throw new Error('GMAIL_USER и GMAIL_APP_PASSWORD должны быть определены в .env файле');
    }
    return {
        user,
        pass,
        from: process.env.FROM_EMAIL,
        to: process.env.EMAIL_RECEIVER || user
    };
};
const createTransporter = () => {
    const config = getEmailConfig();
    return nodemailer_1.default.createTransport({
        service: 'gmail',
        auth: {
            user: config.user,
            pass: config.pass
        }
    });
};
exports.createTransporter = createTransporter;
async function sendEmail(data) {
    const { name = 'Не указано', email, subject = 'Сообщение с сайта', message = 'Вашим сайтом заинтересовались' } = data;
    if (!email) {
        throw new Error('Email обязателен для заполнения');
    }
    const transporter = (0, exports.createTransporter)();
    const config = getEmailConfig();
    const fromEmail = config.from || `"Сайт" <${config.user}>`;
    const toEmail = config.to;
    const mailOptions = {
        from: fromEmail,
        to: toEmail,
        subject: subject,
        html: `
    <!DOCTYPE html>
    <html>
    <head>
        <meta charset="UTF-8">
    </head>
    <body>
        <h2>Новое сообщение с сайта</h2>
        <p><strong>Имя и Фамилия:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Тема:</strong> ${subject}</p>
        <p><strong>Сообщение:</strong> ${message}</p>
        <img src="https://media3.giphy.com/media/v1.Y2lkPTc5MGI3NjExd3h2aDl0enV4dGZra3lwdmtiMmlrdXg5ODdvajYxcHdsNXpwenlrYiZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/vL8jVjKkqbVh2qdFj0/giphy.gif">
        <p><small>Отправлено с сайта: ${new Date().toLocaleString('ru-RU')}</small></p>
    </body>
    </html>
    `
    };
    await transporter.sendMail(mailOptions);
}
//# sourceMappingURL=nodemailer.js.map