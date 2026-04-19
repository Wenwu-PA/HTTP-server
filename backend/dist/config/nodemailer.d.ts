import nodemailer from 'nodemailer';
import { EmailData } from '../types';
export declare const createTransporter: () => nodemailer.Transporter<import("nodemailer/lib/smtp-transport").SentMessageInfo, import("nodemailer/lib/smtp-transport").Options>;
export declare function sendEmail(data: EmailData): Promise<void>;
//# sourceMappingURL=nodemailer.d.ts.map