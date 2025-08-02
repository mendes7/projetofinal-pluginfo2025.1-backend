import { Injectable, Logger } from '@nestjs/common';
import { createTransport, Transporter } from 'nodemailer';
import { OrderResponseDto } from 'src/features/order/dto/order-response.dto';
import * as handlebars from 'handlebars';
import * as fs from 'fs';
import * as path from 'path';
import { OrderConfirmationData } from './interfaces/template-data.interface';

@Injectable()
export class MailService {
  private readonly logger = new Logger(MailService.name);
  private transporter: Transporter;
  private templateDir: string;

  constructor() {
    this.transporter = createTransport({
      service: 'gmail',
      auth: {
        user: process.env.GMAIL_USER,
        pass: process.env.GMAIL_APP_PASSWORD,
      },
    });

    this.templateDir = path.join(
      process.cwd(),
      process.env.NODE_ENV === 'production' ? 'dist' : 'src',
      'modules',
      'mail',
      'templates',
    );

    if (!fs.existsSync(this.templateDir)) {
      throw new Error(`Templates directory not found at: ${this.templateDir}`);
    }
  }

  private async loadTemplate<T>(
    templateName: string,
  ): Promise<handlebars.TemplateDelegate<T>> {
    const templatePath = path.join(this.templateDir, templateName);

    try {
      const templateContent = await fs.promises.readFile(templatePath, 'utf8');
      return handlebars.compile(templateContent);
    } catch {
      this.logger.error(`Failed to load template: ${templateName}`);
      throw new Error(`Template loading failed: ${templateName}`);
    }
  }

  async sendPasswordResetEmail(email: string, token: string) {
    const template = await this.loadTemplate<{ resetLink: string }>(
      'password-reset.hbs',
    );
    const frontendUrl = process.env.FRONTEND_URL;
    const resetLink = `${frontendUrl}/reset-password?token=${token}`;
    const html = template({ resetLink });

    await this.transporter.sendMail({
      from: '"FUSA Eventos" <fusa.eventos.mail@gmail.com>',
      to: email,
      subject: 'Redefinição de senha - FUSA Eventos',
      html,
    });
  }

  async sendInitialPassword(email: string, password: string) {
    const template = await this.loadTemplate<{ password: string }>(
      'initial-password.hbs',
    );
    const html = template({ password });

    await this.transporter.sendMail({
      from: '"FUSA Eventos" <fusa.eventos.mail@gmail.com>',
      to: email,
      subject: 'Sua senha inicial - FUSA Eventos',
      html,
    });
  }

  async sendOrderConfirmation(email: string, order: OrderResponseDto) {
    const eventGroups = order.tickets.reduce(
      (groups, ticket) => {
        const eventId = ticket.event.id;
        const ticketPrice = Number(ticket.event.ticketPrice);

        if (!groups[eventId]) {
          groups[eventId] = {
            eventName: ticket.event.name,
            ticketPrice: ticketPrice.toFixed(2),
            quantity: 0,
            subtotal: '0.00',
          };
        }

        groups[eventId].quantity++;
        groups[eventId].subtotal = (
          groups[eventId].quantity * ticketPrice
        ).toFixed(2);
        return groups;
      },
      {} as Record<string, OrderConfirmationData['eventGroups'][0]>,
    );

    const totalAmount = Object.values(eventGroups)
      .reduce((sum, group) => sum + parseFloat(group.subtotal), 0)
      .toFixed(2);

    const formattedDate = new Intl.DateTimeFormat('pt-BR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    }).format(new Date(order.createdAt));

    const templateData: OrderConfirmationData = {
      order: {
        id: order.id,
        createdAt: formattedDate,
        buyerName: order.buyerName,
      },
      eventGroups: Object.values(eventGroups),
      tickets: order.tickets.map((ticket) => ({
        event: {
          name: ticket.event.name,
        },
        code: ticket.code,
      })),
      totalAmount,
    };

    const template = await this.loadTemplate<OrderConfirmationData>(
      'order-confirmation.hbs',
    );
    const html = template(templateData);

    await this.transporter.sendMail({
      from: '"FUSA Eventos" <fusa.eventos.mail@gmail.com>',
      to: email,
      subject: 'Confirmação de Compra - FUSA Eventos',
      html,
    });
  }
}
