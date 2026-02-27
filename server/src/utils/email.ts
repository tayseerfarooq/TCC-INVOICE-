import nodemailer from 'nodemailer';
import { env } from '../config/env';

const transporter = nodemailer.createTransport({
    host: env.EMAIL_HOST,
    port: env.EMAIL_PORT,
    secure: false, // TLS
    auth: {
        user: env.EMAIL_USER,
        pass: env.EMAIL_PASS,
    },
});

export interface EmailOptions {
    to: string | string[];
    subject: string;
    text?: string;
    html?: string;
}

export async function sendEmail(options: EmailOptions): Promise<void> {
    // Skip sending in development if no credentials configured
    if (!env.EMAIL_USER || !env.EMAIL_PASS) {
        console.log('📧 Email skipped (no credentials):', options.subject);
        console.log('   To:', options.to);
        return;
    }

    await transporter.sendMail({
        from: env.EMAIL_FROM || env.EMAIL_USER,
        to: options.to,
        subject: options.subject,
        text: options.text,
        html: options.html,
    });
}
