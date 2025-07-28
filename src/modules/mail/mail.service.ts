import { Injectable } from '@nestjs/common';
import { createTransport, Transporter } from 'nodemailer';

@Injectable()
export class MailService {
  private transporter: Transporter;

  constructor() {
    this.transporter = createTransport({
      service: 'gmail',
      auth: {
        user: process.env.GMAIL_USER,
        pass: process.env.GMAIL_APP_PASSWORD,
      },
    });
  }

  async sendPasswordResetEmail(email: string, token: string) {
    const frontendUrl = process.env.FRONTEND_URL;
    const resetLink = `${frontendUrl}/reset-password?token=${token}`;

    await this.transporter.sendMail({
      from: '"FUSA Eventos" <fusa.eventos.mail@gmail.com>',
      to: email,
      subject: 'Redefinição de senha - FUSA Eventos',
      html: `
        <p>Clique no link abaixo para redefinir sua senha:</p>
        <a href="${resetLink}" style="padding: 8px 16px; background: #2563eb; color: white; border: none; border-radius: 4px; text-decoration: none;">
          Redefinir Senha
        </a>
        <p><small>O link expira em 1 hora.</small></p>
        <p><small>Se você não solicitou esta redefinição, por favor ignore este e-mail.</small></p>
      `,
    });
  }

  async sendInitialPassword(email: string, password: string) {
    await this.transporter.sendMail({
      from: '"FUSA Eventos" <fusa.eventos.mail@gmail.com>',
      to: email,
      subject: 'Sua senha inicial - FUSA Eventos',
      html: `
        <p>Sua senha inicial é: <strong>${password}</strong></p>
        <p>Recomendamos alterá-la após o primeiro login.</p>
      `,
    });
  }
}
