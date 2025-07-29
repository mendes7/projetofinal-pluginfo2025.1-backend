import { Injectable } from '@nestjs/common';
import { createTransport, Transporter } from 'nodemailer';
import { OrderResponseDto } from 'src/features/order/dto/order-response.dto';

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

  async sendOrderConfirmation(email: string, order: OrderResponseDto) {
    const eventGroups = order.tickets.reduce(
      (groups, ticket) => {
        const eventId = ticket.event.id;
        if (!groups[eventId]) {
          groups[eventId] = {
            eventName: ticket.event.name,
            ticketPrice: Number(ticket.event.ticketPrice),
            quantity: 0,
            subtotal: 0,
          };
        }
        groups[eventId].quantity++;
        groups[eventId].subtotal += Number(ticket.event.ticketPrice);
        return groups;
      },
      {} as Record<
        string,
        {
          eventName: string;
          ticketPrice: number;
          quantity: number;
          subtotal: number;
        }
      >,
    );

    const itemsHtml = Object.values(eventGroups)
      .map(
        (group) => `
      <tr>
        <td>${group.eventName}</td>
        <td>${group.quantity}</td>
        <td>R$ ${group.ticketPrice.toFixed(2)}</td>
        <td>R$ ${group.subtotal.toFixed(2)}</td>
      </tr>
      `,
      )
      .join('');

    const ticketsDetails = order.tickets
      .map((ticket) => `<li>${ticket.event.name}: ${ticket.code}</li>`)
      .join('');

    const totalAmount = Object.values(eventGroups).reduce(
      (sum, group) => sum + group.subtotal,
      0,
    );

    await this.transporter.sendMail({
      from: '"FUSA Eventos" <fusa.eventos.mail@gmail.com>',
      to: email,
      subject: 'Confirmação de Compra - FUSA Eventos',
      html: `
      <h1>Obrigado por sua compra!</h1>
      <p>Seu pedido #${order.id} foi confirmado com sucesso.</p>
      
      <h2>Detalhes do Pedido</h2>
      <table border="1" cellpadding="5" cellspacing="0" style="width: 100%; border-collapse: collapse;">
        <thead>
          <tr>
            <th>Evento</th>
            <th>Quantidade</th>
            <th>Preço Unitário</th>
            <th>Subtotal</th>
          </tr>
        </thead>
        <tbody>
          ${itemsHtml}
        </tbody>
        <tfoot>
          <tr>
            <td colspan="3" style="text-align: right;"><strong>Total:</strong></td>
            <td><strong>R$ ${totalAmount.toFixed(2)}</strong></td>
          </tr>
        </tfoot>
      </table>

      <h2>Seus Ingressos</h2>
      <ul>
        ${ticketsDetails}
      </ul>
      
      <p>Em caso de dúvidas, entre em contato conosco.</p>
      <p>Atenciosamente,<br/>Equipe FUSA Eventos</p>
    `,
    });
  }
}
