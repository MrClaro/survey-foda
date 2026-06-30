import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import fs from "fs";
import path from "path";
import { sql } from "../../../lib/db";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const {
      personId,
      personName,
      personNickname,
      rating,
      surprisedPart,
      pleasedPart,
      firstTime,
      again,
      respondentName,
      meetingLocation,
      extraComments,
      rhythm,
      noiseLevel,
      climax,
      aftercare,
      nps,
      duration,
      sizeRating,
      foreplay,
      sweatLevel,
      fetishes,
      images,
    } = body;

    const emailSubject = `🔥 Nova avaliação de satisfação para: ${personName} (${personNickname || "Sem apelido"})!`;

    const emailHtml = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 2px solid #ec4899; border-radius: 16px; background-color: #fdfafb; box-shadow: 0 4px 12px rgba(0,0,0,0.05);">
        <div style="text-align: center; border-bottom: 2px dashed #ec4899; padding-bottom: 20px; margin-bottom: 20px;">
          <h1 style="color: #db2777; margin: 0; font-size: 26px;">🌶️ Relatório de Satisfação de Cigano & Cia 🌶️</h1>
          <p style="color: #666; font-style: italic; margin: 6px 0 0 0; font-size: 14px;">"A qualidade do serviço é a nossa maior foda."</p>
        </div>

        <div style="background-color: #fce7f3; border-left: 6px solid #db2777; padding: 15px; border-radius: 8px; margin-bottom: 20px;">
          <h2 style="color: #9d174d; margin: 0 0 8px 0; font-size: 18px;">👤 Colaborador Avaliado</h2>
          <table style="width: 100%; border-collapse: collapse; font-size: 15px;">
            <tr>
              <td style="font-weight: bold; color: #4d0b2b; width: 120px; padding: 4px 0;">Nome:</td>
              <td style="color: #111; padding: 4px 0;">${personName}</td>
            </tr>
            ${
              personNickname
                ? `<tr>
              <td style="font-weight: bold; color: #4d0b2b; padding: 4px 0;">Apelido:</td>
              <td style="color: #111; padding: 4px 0;">${personNickname}</td>
            </tr>`
                : ""
            }
          </table>
        </div>

        <div style="margin-bottom: 20px;">
          <h2 style="color: #111; border-bottom: 2px solid #f3e8ff; padding-bottom: 8px; font-size: 18px;">📈 Notas & Performance</h2>
          <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
            <tr style="background-color: #fdf2f8;">
              <td style="font-weight: bold; color: #333; padding: 12px; border-bottom: 1px solid #fbcfe8; width: 220px;">⭐ Nota Geral da Foda:</td>
              <td style="color: #db2777; font-weight: bold; font-size: 20px; padding: 12px; border-bottom: 1px solid #fbcfe8;">${rating} / 10</td>
            </tr>
            <tr>
              <td style="font-weight: bold; color: #333; padding: 10px; border-bottom: 1px solid #f3e8ff;">⚙️ Ritmo & Pegada:</td>
              <td style="color: #111; padding: 10px; border-bottom: 1px solid #f3e8ff; font-weight: 500;">${rhythm || "Não informado"}</td>
            </tr>
            <tr style="background-color: #faf5ff;">
              <td style="font-weight: bold; color: #333; padding: 10px; border-bottom: 1px solid #f3e8ff;">⏳ Duração Estimada:</td>
              <td style="color: #111; padding: 10px; border-bottom: 1px solid #f3e8ff; font-weight: 500;">${duration || "Não informado"}</td>
            </tr>
            <tr style="background-color: #faf5ff;">
              <td style="font-weight: bold; color: #333; padding: 10px; border-bottom: 1px solid #f3e8ff;">🔊 Nível de Gemidos/Barulho:</td>
              <td style="color: #111; padding: 10px; border-bottom: 1px solid #f3e8ff; font-weight: 500;">${noiseLevel || "Não informado"}</td>
            </tr>
            <tr>
              <td style="font-weight: bold; color: #333; padding: 10px; border-bottom: 1px solid #f3e8ff;">🎯 O Clímax (Finalização):</td>
              <td style="color: #111; padding: 10px; border-bottom: 1px solid #f3e8ff; font-weight: 500;">${climax || "Não informado"}</td>
            </tr>
            <tr style="background-color: #faf5ff;">
              <td style="font-weight: bold; color: #333; padding: 10px; border-bottom: 1px solid #f3e8ff;">🧸 Gentileza Pós-Coito (Aftercare):</td>
              <td style="color: #111; padding: 10px; border-bottom: 1px solid #f3e8ff; font-weight: 500;">${aftercare || "Não informado"}</td>
            </tr>
            <tr>
              <td style="font-weight: bold; color: #333; padding: 10px; border-bottom: 1px solid #f3e8ff;">💄 Preliminares (Warm-up):</td>
              <td style="color: #111; padding: 10px; border-bottom: 1px solid #f3e8ff; font-weight: 500;">${foreplay || "Não informado"}</td>
            </tr>
            <tr style="background-color: #faf5ff;">
              <td style="font-weight: bold; color: #333; padding: 10px; border-bottom: 1px solid #f3e8ff;">💦 Nível de Suor:</td>
              <td style="color: #111; padding: 10px; border-bottom: 1px solid #f3e8ff; font-weight: 500;">${sweatLevel || "Não informado"}</td>
            </tr>
            <tr style="background-color: #faf5ff;">
              <td style="font-weight: bold; color: #333; padding: 10px; border-bottom: 1px solid #f3e8ff;">🆕 Primeira vez com ele(a)?</td>
              <td style="color: #111; padding: 10px; border-bottom: 1px solid #f3e8ff;">${firstTime}</td>
            </tr>
            <tr style="background-color: #faf5ff;">
              <td style="font-weight: bold; color: #333; padding: 10px; border-bottom: 1px solid #f3e8ff;">🔁 Faria de novo?</td>
              <td style="color: #be185d; font-weight: bold; padding: 10px; border-bottom: 1px solid #f3e8ff;">${again}</td>
            </tr>
            <tr>
              <td style="font-weight: bold; color: #333; padding: 10px; border-bottom: 1px solid #f3e8ff;">📢 Indicação para amigos (NPS):</td>
              <td style="color: #db2777; font-weight: bold; padding: 10px; border-bottom: 1px solid #f3e8ff;">${nps !== undefined ? `${nps} / 10` : "Não informado"}</td>
            </tr>
            <tr style="background-color: #faf5ff;">
              <td style="font-weight: bold; color: #333; padding: 10px; border-bottom: 1px solid #f3e8ff;">📐 Tamanho da Peça / Raba:</td>
              <td style="color: #db2777; font-weight: bold; padding: 10px; border-bottom: 1px solid #f3e8ff;">${sizeRating !== undefined && sizeRating !== null ? `${sizeRating} / 10` : "Não informado"}</td>
            </tr>
          </table>
        </div>

        <div style="margin-bottom: 20px;">
          <h2 style="color: #111; border-bottom: 2px solid #f3e8ff; padding-bottom: 8px; font-size: 18px;">💬 Depoimentos do(a) Cliente</h2>
          <div style="background-color: #f9fafb; border: 1px solid #e5e7eb; border-radius: 8px; padding: 12px; margin-bottom: 12px;">
            <p style="margin: 0 0 6px 0; font-weight: bold; color: #db2777; font-size: 13px;">🤯 O que mais surpreendeu:</p>
            <p style="margin: 0; font-size: 14px; color: #374151; white-space: pre-wrap;">${surprisedPart}</p>
          </div>
          <div style="background-color: #f9fafb; border: 1px solid #e5e7eb; border-radius: 8px; padding: 12px;">
            <p style="margin: 0 0 6px 0; font-weight: bold; color: #db2777; font-size: 13px;">💖 O que mais agradou:</p>
            <p style="margin: 0; font-size: 14px; color: #374151; white-space: pre-wrap;">${pleasedPart}</p>
          </div>
        </div>

        <div style="background-color: #f3f4f6; border-radius: 8px; padding: 12px; margin-bottom: 20px; font-size: 13px;">
          <table style="width: 100%; border-collapse: collapse;">
            <tr>
              <td style="font-weight: bold; color: #4b5563; width: 140px;">Quem avaliou:</td>
              <td style="color: #111; font-weight: bold;">${respondentName || "Anônimo(a)"}</td>
            </tr>
            ${
              meetingLocation
                ? `<tr>
              <td style="font-weight: bold; color: #4b5563; padding-top: 4px;">Local do Ato:</td>
              <td style="color: #111; padding-top: 4px;">${meetingLocation}</td>
            </tr>`
                : ""
            }
            ${
              extraComments
                ? `<tr>
              <td style="font-weight: bold; color: #4b5563; padding-top: 4px;">Recado Final:</td>
              <td style="color: #111; padding-top: 4px; font-style: italic;">"${extraComments}"</td>
            </tr>`
                : ""
            }
            <tr>
              <td style="font-weight: bold; color: #4b5563; padding-top: 4px;">Enviado em:</td>
              <td style="color: #111; padding-top: 4px;">${new Date().toLocaleString("pt-BR")}</td>
            </tr>
          </table>
        </div>

        <div style="text-align: center; font-size: 11px; color: #9ca3af; border-top: 1px solid #e5e7eb; padding-top: 15px;">
          Este e-mail foi gerado automaticamente pelo sistema de Auditoria Sexual Oficial de Cigano & Cia.
        </div>
      </div>
    `;

    // Gravar backup local (com try-catch para não quebrar em ambientes Serverless/Vercel)
    try {
      const logDir = path.join(process.cwd(), "logs");
      if (!fs.existsSync(logDir)) {
        fs.mkdirSync(logDir, { recursive: true });
      }
      const logFilePath = path.join(logDir, "survey_emails.log");
      const logEntry = `
=============================================
DATE: ${new Date().toISOString()}
SUBJECT: ${emailSubject}
RECIPIENT: ${process.env.SMTP_TO || "não configurado"}
CONTENT (HTML):
${emailHtml}
=============================================
`;
      fs.appendFileSync(logFilePath, logEntry, "utf-8");
    } catch (fsError) {
      console.warn("Aviso: Não foi possível gravar backup local do e-mail (ambiente Serverless/Vercel).", fsError);
    }

    // Gravar nota para o ranking no banco de dados Postgres
    if (personId) {
      try {
        // Garante que a tabela existe (autobootstrap)
        await sql`
          CREATE TABLE IF NOT EXISTS ratings (
            id SERIAL PRIMARY KEY,
            person_id VARCHAR(50) NOT NULL,
            rating INTEGER NOT NULL,
            created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
          );
        `;

        // Garante que as colunas existem na tabela (migração automática)
        await sql`ALTER TABLE ratings ADD COLUMN IF NOT EXISTS nps INTEGER;`;
        await sql`ALTER TABLE ratings ADD COLUMN IF NOT EXISTS duration VARCHAR(100);`;
        await sql`ALTER TABLE ratings ADD COLUMN IF NOT EXISTS rhythm VARCHAR(100);`;
        await sql`ALTER TABLE ratings ADD COLUMN IF NOT EXISTS noise_level VARCHAR(100);`;
        await sql`ALTER TABLE ratings ADD COLUMN IF NOT EXISTS climax VARCHAR(100);`;
        await sql`ALTER TABLE ratings ADD COLUMN IF NOT EXISTS aftercare VARCHAR(100);`;
        await sql`ALTER TABLE ratings ADD COLUMN IF NOT EXISTS surprised_part TEXT;`;
        await sql`ALTER TABLE ratings ADD COLUMN IF NOT EXISTS pleased_part TEXT;`;
        await sql`ALTER TABLE ratings ADD COLUMN IF NOT EXISTS respondent_name VARCHAR(100);`;
        await sql`ALTER TABLE ratings ADD COLUMN IF NOT EXISTS meeting_location VARCHAR(100);`;
        await sql`ALTER TABLE ratings ADD COLUMN IF NOT EXISTS extra_comments TEXT;`;
        await sql`ALTER TABLE ratings ADD COLUMN IF NOT EXISTS size_rating INTEGER;`;
        await sql`ALTER TABLE ratings ADD COLUMN IF NOT EXISTS foreplay VARCHAR(100);`;
        await sql`ALTER TABLE ratings ADD COLUMN IF NOT EXISTS sweat_level VARCHAR(100);`;
        await sql`ALTER TABLE ratings ADD COLUMN IF NOT EXISTS fetishes TEXT;`;
        await sql`ALTER TABLE ratings ADD COLUMN IF NOT EXISTS images TEXT;`;

        const npsValue = nps !== undefined ? Number(nps) : null;
        const sizeRatingValue = sizeRating !== undefined && sizeRating !== null ? Number(sizeRating) : null;

        // Salva o voto completo no banco de dados
        const imagesJson = Array.isArray(images) && images.length > 0
          ? JSON.stringify(images)
          : null;

        await sql`INSERT INTO ratings (
          person_id, rating, nps, duration, rhythm, noise_level, climax, aftercare,
          surprised_part, pleased_part, respondent_name, meeting_location, extra_comments,
          size_rating, foreplay, sweat_level, fetishes, images
        ) VALUES (
          ${personId},
          ${Number(rating)},
          ${npsValue},
          ${duration || null},
          ${rhythm || null},
          ${noiseLevel || null},
          ${climax || null},
          ${aftercare || null},
          ${surprisedPart || null},
          ${pleasedPart || null},
          ${respondentName || null},
          ${meetingLocation || null},
          ${extraComments || null},
          ${sizeRatingValue},
          ${foreplay || null},
          ${sweatLevel || null},
          ${fetishes || null},
          ${imagesJson}
        )`;
      } catch (dbError) {
        console.error("Erro ao salvar nota no banco de dados Postgres:", dbError);
      }
    }

    // SMTP
    const smtpHost = process.env.SMTP_HOST;
    const smtpPort = process.env.SMTP_PORT;
    const smtpUser = process.env.SMTP_USER;
    const smtpPass = process.env.SMTP_PASS;
    const smtpTo = process.env.SMTP_TO || smtpUser;

    if (smtpHost && smtpPort && smtpUser && smtpPass && smtpTo) {
      const transporter = nodemailer.createTransport({
        host: smtpHost,
        port: parseInt(smtpPort),
        secure: parseInt(smtpPort) === 465,
        auth: {
          user: smtpUser,
          pass: smtpPass,
        },
      });

      await transporter.sendMail({
        from: `"Cigano & Cia" <${smtpUser}>`,
        to: smtpTo,
        subject: emailSubject,
        html: emailHtml,
      });

      return NextResponse.json({
        success: true,
        message: "Auditoria enviada com sucesso por e-mail e registrada no ranking local!",
      });
    }

    return NextResponse.json({
      success: true,
      simulated: true,
      message: "Respostas gravadas e pontuação atualizada (SMTP pendente)!",
    });
  } catch (error: any) {
    console.error("Erro no envio:", error);
    return NextResponse.json(
      { success: false, error: error?.message || "Erro no servidor" },
      { status: 500 }
    );
  }
}
