import nodemailer from 'nodemailer';
import dotenv from 'dotenv';
import { EmailData, EmailConfig } from '../types';

dotenv.config();

const getEmailConfig = (): EmailConfig => {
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

export const createTransporter = () => {
  const config = getEmailConfig();
  
  return nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: config.user,
      pass: config.pass
    }
  });
};

export async function sendEmail(data: EmailData): Promise<void> {
  const { 
    name = 'Не указано', 
    email, 
    subject = 'Сообщение с сайта', 
    message = 'Вашим сайтом заинтересовались' 
  } = data;

  if (!email) {
    throw new Error('Email обязателен для заполнения');
  }

  const transporter = createTransporter();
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