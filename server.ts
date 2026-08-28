import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import nodemailer from "nodemailer";
import dotenv from "dotenv";

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  // JSON Body Parser
  app.use(express.json());

  // API: Health check
  app.get("/api/health", (_req, res) => {
    res.json({ status: "ok", timestamp: new Date().toISOString() });
  });

  // API: Receber e Notificar Orçamento
  app.post("/api/quotes", async (req, res) => {
    try {
      const {
        name,
        email,
        phone,
        company,
        employeeCount,
        actionDurationAndPeriods,
        serviceInterest,
        selectedComplementaryActions = [],
        message,
        createdAt,
      } = req.body;

      if (!name || !email || !company || !serviceInterest) {
        return res.status(400).json({
          error: "Campos obrigatórios ausentes (nome, e-mail, empresa, tema)",
        });
      }

      const targetEmail = process.env.NOTIFICATION_EMAIL || "gabriela@reque.com.br";
      const subject = `[NOVO ORÇAMENTO REQUE SST] ${company} - ${serviceInterest}`;

      const actionsList =
        selectedComplementaryActions.length > 0
          ? selectedComplementaryActions.map((a: string) => `• ${a}`).join("\n")
          : "Nenhuma ação presencial complementar selecionada (apenas palestra)";

      const plainText = `
NOVA SOLICITAÇÃO DE ORÇAMENTO RECEBIDA
======================================

DADOS DO SOLICITANTE:
• Nome: ${name}
• E-mail Corporativo: ${email}
• Telefone / WhatsApp: ${phone || "Não informado"}
• Empresa: ${company}

DETALHES DA PROPOSTA:
• Tema da Palestra: ${serviceInterest}
• Quantidade de Participantes: ${employeeCount || "Não informado"}
• Duração e Períodos/Turnos: ${actionDurationAndPeriods || "Não especificado"}

AÇÕES DE SAÚDE IN LOCO (COMPLEMENTARES):
${actionsList}

OBSERVAÇÕES / PREVISÃO DE DATA:
${message || "Nenhuma observação informada"}

Data/Hora do Envio: ${createdAt || new Date().toLocaleString("pt-BR")}
Destinatário Comercial: ${targetEmail}
======================================
`;

      const htmlContent = `
        <div style="font-family: Arial, sans-serif; color: #1e293b; max-width: 600px; margin: 0 auto; border: 1px solid #e2e8f0; border-radius: 16px; overflow: hidden; background-color: #ffffff;">
          <div style="background: linear-gradient(135deg, #0f172a 0%, #1e3a8a 100%); color: #ffffff; padding: 24px; text-align: left;">
            <h2 style="margin: 0; font-size: 20px; font-weight: 800; letter-spacing: -0.5px;">Reque SST • Novo Orçamento Recebido</h2>
            <p style="margin: 6px 0 0 0; font-size: 13px; color: #93c5fd;">Catálogo de Palestras e Ações de Saúde</p>
          </div>
          
          <div style="padding: 24px;">
            <div style="background-color: #f8fafc; border: 1px solid #e2e8f0; border-radius: 12px; padding: 16px; margin-bottom: 20px;">
              <h3 style="margin: 0 0 12px 0; font-size: 14px; color: #0f172a; text-transform: uppercase; letter-spacing: 0.5px;">Dados da Empresa & Contato</h3>
              <p style="margin: 4px 0; font-size: 14px;"><strong>Nome:</strong> ${name}</p>
              <p style="margin: 4px 0; font-size: 14px;"><strong>E-mail Corporativo:</strong> <a href="mailto:${email}" style="color: #2563eb;">${email}</a></p>
              <p style="margin: 4px 0; font-size: 14px;"><strong>Telefone/WhatsApp:</strong> <a href="https://wa.me/${(phone || '').replace(/\D/g, '')}" style="color: #16a34a; font-weight: bold;">${phone || 'Não informado'}</a></p>
              <p style="margin: 4px 0; font-size: 14px;"><strong>Empresa:</strong> ${company}</p>
            </div>

            <div style="background-color: #eff6ff; border: 1px solid #bfdbfe; border-radius: 12px; padding: 16px; margin-bottom: 20px;">
              <h3 style="margin: 0 0 12px 0; font-size: 14px; color: #1e3a8a; text-transform: uppercase; letter-spacing: 0.5px;">Detalhes do Pedido</h3>
              <p style="margin: 6px 0; font-size: 15px;"><strong>Tema da Palestra:</strong> <span style="color: #1e40af; font-weight: bold;">${serviceInterest}</span></p>
              <p style="margin: 6px 0; font-size: 14px;"><strong>Nº de Participantes:</strong> ${employeeCount || 'A definir'}</p>
              <p style="margin: 6px 0; font-size: 14px;"><strong>Duração & Turnos:</strong> ${actionDurationAndPeriods || 'A definir'}</p>
              
              <div style="margin-top: 12px; pt-2; border-top: 1px solid #dbeafe;">
                <p style="margin: 4px 0 2px 0; font-size: 13px; font-weight: bold; color: #1e3a8a;">Ações In Loco Selecionadas:</p>
                <p style="margin: 2px 0; font-size: 13px; color: #334155;">${selectedComplementaryActions.length > 0 ? selectedComplementaryActions.join(', ') : 'Apenas a palestra'}</p>
              </div>
            </div>

            ${message ? `
              <div style="background-color: #fefce8; border: 1px solid #fef08a; border-radius: 12px; padding: 16px; margin-bottom: 20px;">
                <h4 style="margin: 0 0 6px 0; font-size: 13px; color: #854d0e; text-transform: uppercase;">Observações / Previsão:</h4>
                <p style="margin: 0; font-size: 13px; color: #713f12; line-height: 1.5;">${message}</p>
              </div>
            ` : ''}

            <div style="text-align: center; margin-top: 24px;">
              <a href="mailto:${email}?subject=Proposta Comercial Reque SST - ${encodeURIComponent(serviceInterest)}" style="display: inline-block; background-color: #f97316; color: #ffffff; padding: 12px 24px; border-radius: 10px; font-weight: bold; font-size: 14px; text-decoration: none; margin-right: 8px;">
                Responder por E-mail
              </a>
              ${phone ? `
                <a href="https://wa.me/55${phone.replace(/\D/g, '')}?text=${encodeURIComponent(`Olá ${name}! Recebemos sua solicitação de proposta para a empresa ${company} sobre ${serviceInterest}.`)}" style="display: inline-block; background-color: #16a34a; color: #ffffff; padding: 12px 24px; border-radius: 10px; font-weight: bold; font-size: 14px; text-decoration: none;">
                  Chamar no WhatsApp
                </a>
              ` : ''}
            </div>
          </div>

          <div style="background-color: #f1f5f9; padding: 16px; text-align: center; font-size: 12px; color: #64748b; border-top: 1px solid #e2e8f0;">
            Notificação gerada automaticamente pela Plataforma Reque SST • Enviado para <strong>${targetEmail}</strong>
          </div>
        </div>
      `;

      // Se houver configuração SMTP de produção no ambiente, dispara o e-mail real
      if (process.env.SMTP_HOST && process.env.SMTP_USER) {
        const transporter = nodemailer.createTransport({
          host: process.env.SMTP_HOST,
          port: Number(process.env.SMTP_PORT) || 587,
          secure: Number(process.env.SMTP_PORT) === 465,
          auth: {
            user: process.env.SMTP_USER,
            pass: process.env.SMTP_PASS,
          },
        });

        await transporter.sendMail({
          from: process.env.SMTP_FROM || `"Reque SST Plataforma" <${process.env.SMTP_USER}>`,
          to: targetEmail,
          replyTo: email,
          subject,
          text: plainText,
          html: htmlContent,
        });
      } else {
        console.log("==================================================");
        console.log(`[NOTIFICAÇÃO DE ORÇAMENTO PARA ${targetEmail}]`);
        console.log(plainText);
        console.log("==================================================");
      }

      res.status(200).json({
        success: true,
        message: `Orçamento processado com sucesso e notificação destinada para ${targetEmail}`,
        targetEmail,
      });
    } catch (err: any) {
      console.error("Erro ao processar orçamento:", err);
      res.status(500).json({
        error: "Falha interna ao processar notificação de orçamento.",
        details: err?.message || String(err),
      });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
