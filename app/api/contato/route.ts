// app/api/contato/route.ts
import { NextResponse } from 'next/server';
import { Resend } from 'resend';

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export async function POST(request: Request) {
  try {
    const body = await request.json().catch(() => null);
    if (!body) {
      return NextResponse.json(
        { success: false, error: 'Requisição inválida.' },
        { status: 400 }
      );
    }

    const nome = String(body.nome || '').trim();
    const email = String(body.email || '').trim();
    const mensagem = String(body.mensagem || '').trim();

    if (!nome || !email || !mensagem) {
      return NextResponse.json(
        { success: false, error: 'Todos os campos são obrigatórios.' },
        { status: 400 }
      );
    }

    const emailValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    if (!emailValido) {
      return NextResponse.json(
        { success: false, error: 'Informe um endereço de e-mail válido.' },
        { status: 400 }
      );
    }

    const apiKey = process.env.RESEND_API_KEY;
    if (!apiKey) {
      console.error('❌ [Contato] RESEND_API_KEY não configurada nas variáveis de ambiente.');
      return NextResponse.json(
        { success: false, error: 'Serviço de e-mail temporariamente indisponível.' },
        { status: 500 }
      );
    }

    const resend = new Resend(apiKey);
    const remetente =
      process.env.EMAIL_REMETENTE || 'Bioflow Orgânicos <vendas@biofloworganicos.com.br>';
    const destino =
      (process.env.ADMIN_EMAIL || 'vendas@biofloworganicos.com.br').trim();

    const nomeSeguro = escapeHtml(nome);
    const emailSeguro = escapeHtml(email);
    const mensagemSegura = escapeHtml(mensagem).replace(/\n/g, '<br/>');

    const htmlTemplate = `
      <div style="font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; background-color: #f7f4ee; padding: 28px 12px; color: #1f2937;">
        <div style="max-width: 600px; margin: 0 auto; background-color: #ffffff; border-radius: 16px; overflow: hidden; border: 1px solid #e7e2d6;">
          <div style="background-color: #0d2410; padding: 22px 24px; text-align: center;">
            <h1 style="color: #ffffff; margin: 0; font-size: 22px; font-weight: 900; letter-spacing: 0.5px;">
              BIOFLOW<span style="color: #d4a843;">.</span>
            </h1>
            <p style="color: #4ade80; font-size: 13px; margin: 6px 0 0; font-weight: 700;">
              Nova Mensagem do Fale Conosco
            </p>
          </div>
          <div style="padding: 26px 24px;">
            <p style="margin: 0 0 10px; font-size: 14px; color: #374151;">
              <strong>Nome:</strong> ${nomeSeguro}
            </p>
            <p style="margin: 0 0 18px; font-size: 14px; color: #374151;">
              <strong>E-mail do cliente:</strong> <a href="mailto:${emailSeguro}" style="color: #15803d;">${emailSeguro}</a>
            </p>
            <div style="background-color: #faf8f5; border: 1px solid #e7e2d6; border-radius: 10px; padding: 16px;">
              <p style="margin: 0 0 6px; font-size: 12px; font-weight: 800; color: #6b7280; text-transform: uppercase;">
                Mensagem
              </p>
              <p style="margin: 0; font-size: 14px; line-height: 1.6; color: #111827;">
                ${mensagemSegura}
              </p>
            </div>
            <p style="margin: 18px 0 0; font-size: 12px; color: #6b7280;">
              Dica: clique em "Responder" no seu e-mail para responder diretamente para ${emailSeguro}.
            </p>
          </div>
        </div>
      </div>
    `;

    const { error } = await resend.emails.send({
      from: remetente,
      to: destino,
      replyTo: email,
      subject: `[Fale Conosco] Mensagem de ${nome}`,
      html: htmlTemplate,
    });

    if (error) {
      console.error('❌ [Contato] Erro ao enviar via Resend:', error);
      return NextResponse.json(
        { success: false, error: 'Não foi possível enviar sua mensagem no momento.' },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      message: 'Mensagem recebida com sucesso! Entraremos em contato em breve.',
    });
  } catch (error: any) {
    console.error('❌ [Contato] Erro inesperado:', error);
    return NextResponse.json(
      { success: false, error: error?.message || 'Erro ao enviar mensagem.' },
      { status: 500 }
    );
  }
}
