<p align="center">
  <a href="http://nestjs.com/" target="blank"><img src="https://nestjs.com/img/logo-small.svg" width="120" alt="Nest Logo" /></a>
</p>

[circleci-image]: https://img.shields.io/circleci/build/github/nestjs/nest/master?token=abc123def456
[circleci-url]: https://circleci.com/gh/nestjs/nest

  <p align="center">A progressive <a href="http://nodejs.org" target="_blank">Node.js</a> framework for building efficient and scalable server-side applications.</p>
    <p align="center">
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/v/@nestjs/core.svg" alt="NPM Version" /></a>
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/l/@nestjs/core.svg" alt="Package License" /></a>
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/dm/@nestjs/common.svg" alt="NPM Downloads" /></a>
<a href="https://circleci.com/gh/nestjs/nest" target="_blank"><img src="https://img.shields.io/circleci/build/github/nestjs/nest/master" alt="CircleCI" /></a>
<a href="https://discord.gg/G7Qnnhy" target="_blank"><img src="https://img.shields.io/badge/discord-online-brightgreen.svg" alt="Discord"/></a>
<a href="https://opencollective.com/nest#backer" target="_blank"><img src="https://opencollective.com/nest/backers/badge.svg" alt="Backers on Open Collective" /></a>
<a href="https://opencollective.com/nest#sponsor" target="_blank"><img src="https://opencollective.com/nest/sponsors/badge.svg" alt="Sponsors on Open Collective" /></a>
  <a href="https://paypal.me/kamilmysliwiec" target="_blank"><img src="https://img.shields.io/badge/Donate-PayPal-ff3f59.svg" alt="Donate us"/></a>
    <a href="https://opencollective.com/nest#sponsor"  target="_blank"><img src="https://img.shields.io/badge/Support%20us-Open%20Collective-41B883.svg" alt="Support us"></a>
  <a href="https://twitter.com/nestframework" target="_blank"><img src="https://img.shields.io/twitter/follow/nestframework.svg?style=social&label=Follow" alt="Follow us on Twitter"></a>
</p>
  <!--[![Backers on Open Collective](https://opencollective.com/nest/backers/badge.svg)](https://opencollective.com/nest#backer)
  [![Sponsors on Open Collective](https://opencollective.com/nest/sponsors/badge.svg)](https://opencollective.com/nest#sponsor)-->

## Description

[Nest](https://github.com/nestjs/nest) framework TypeScript starter repository.

## Project setup

```bash
$ npm install
```

## Compile and run the project

```bash
# development
$ npm run start

# watch mode
$ npm run start:dev

# production mode
$ npm run start:prod
```

## Run tests

```bash
# unit tests
$ npm run test

# e2e tests
$ npm run test:e2e

# tests coverage
$ npm run test:cov
```

## 📄 Documentação Técnica — FUSA API

A API foi desenvolvida em TypeScript utilizando o framework NestJS com Express como plataforma HTTP subjacente.
Principais bibliotecas e ferramentas utilizadas:

NestJS — Estrutura modular e escalável para desenvolvimento de APIs.

Prisma ORM — Conexão e manipulação de dados no banco PostgreSQL.

JWT + Passport — Autenticação baseada em token.

class-validator / class-transformer — Validação e transformação de dados de entrada.

Nodemailer + Handlebars — Envio de e-mails com templates dinâmicos.

Swagger/Scalar — Documentação interativa via Swagger.

Throttler — Limitação de taxa (rate limiting) para segurança.

Jest - Testes automatizados unitários / e2e

## Padrões de Organização de Código

Arquitetura Modular — Cada funcionalidade é isolada em seu próprio módulo.

Repository Pattern — Interfaces e implementações para acesso a dados.

DTOs — Definição clara dos dados aceitos e retornados.

Interfaces de Serviço — Facilita a troca ou teste de implementações.

Nomenclatura padronizada — _.controller.ts, _.service.ts, \*.module.ts.

## Estratégia de Autenticação e Autorização

JWT (stateless) — Gerado no login e enviado no header Authorization: Bearer.

Roles — ADMIN e EVENT_OWNER definidos no schema.prisma.

    Usuários novos têm papel padrão EVENT_OWNER.

    Uso de Guards para proteger rotas baseadas no papel do usuário.

Fluxos Suportados:

    Login

    Reset de senha (token enviado por e-mail)

    Proteção de rotas privadas via @UseGuards(AuthGuard('jwt')).

## Conexão com Banco de Dados

Banco: PostgreSQL

ORM: Prisma

Configuração: URL de conexão via variável de ambiente DATABASE_URL.

Migrations: Controladas pelo Prisma (prisma migrate dev/deploy).

Schema: Definido em prisma/schema.prisma.

## Estratégias de Tratamento de Erros

Uso do tratamento padrão do NestJS com HttpException.

Validação de entrada com class-validator e ValidationPipe global:

    whitelist: true — Remove campos não permitidos.

    forbidNonWhitelisted: true — Rejeita campos inesperados.

    Conversão automática de tipos (enableImplicitConversion).

Mensagens de erro consistentes definidas nos DTOs.

## Testes Automatizados

Framework: Jest.

Testes unitários: Controllers e Services.

Testes E2E: Utilizando supertest e banco isolado.

## Integrações com Serviços Externos

Nodemailer via Gmail SMTP.

Templates Handlebars (.hbs) para:

    Envio de senha inicial.

    Confirmação de pedido.

    Recuperação de senha.

## Políticas de Segurança

CORS habilitado para domínios permitidos:

    Valor de FRONTEND_URL no .env.

Rate Limiting:

    Global: 50 req/minuto

    Login: 5 req/minuto

    Requisição de reset de senha: 3 req/hora

Autenticação Bearer Token via JWT.

## Support

Nest is an MIT-licensed open source project. It can grow thanks to the sponsors and support by the amazing backers. If you'd like to join them, please [read more here](https://docs.nestjs.com/support).

## Stay in touch

- Author - [Kamil Myśliwiec](https://twitter.com/kammysliwiec)
- Website - [https://nestjs.com](https://nestjs.com/)
- Twitter - [@nestframework](https://twitter.com/nestframework)

## License

Nest is [MIT licensed](https://github.com/nestjs/nest/blob/master/LICENSE).
