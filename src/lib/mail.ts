import nodemailer, { type SendMailOptions } from "nodemailer";
import QRCode from "qrcode";

export interface SendInvitationEmailParams {
  to: string;
  fullName: string;
  mobileNumber: string;
  tshirtSize: string;
  registrationCode: string;
  paymentProvider: string;
  transactionId: string;
  photoDataUrl: string;
  invitationUrl: string;
}

function parseDataUrl(dataUrl: string): { mime: string; buffer: Buffer } | null {
  const match = dataUrl.match(/^data:(image\/[a-zA-Z0-9+.-]+);base64,(.+)$/);
  if (!match) return null;
  return {
    mime: match[1],
    buffer: Buffer.from(match[2], "base64"),
  };
}

export async function generateQrCodeDataUrl(text: string): Promise<string> {
  return await QRCode.toDataURL(text, {
    width: 300,
    margin: 2,
    color: {
      dark: "#0f172a",
      light: "#ffffff",
    },
  });
}

export async function sendInvitationConfirmationEmail(
  params: SendInvitationEmailParams
): Promise<{ sent: boolean; reason?: string }> {
  const smtpUser = process.env.SMTP_USER;
  const smtpPass = process.env.SMTP_PASS;
  const smtpHost = process.env.SMTP_HOST || "smtp.gmail.com";
  const smtpPort = Number(process.env.SMTP_PORT || "465");

  if (!smtpUser || !smtpPass) {
    console.warn(
      "[Progoti 21 Mail] SMTP_USER or SMTP_PASS is not configured. Skipping email dispatch."
    );
    return { sent: false, reason: "SMTP_NOT_CONFIGURED" };
  }

  const qrBuffer = await QRCode.toBuffer(params.invitationUrl, {
    width: 280,
    margin: 2,
    color: {
      dark: "#0f172a",
      light: "#ffffff",
    },
  });

  const parsedPhoto = parseDataUrl(params.photoDataUrl);
  const attachments: NonNullable<SendMailOptions["attachments"]> = [
    {
      filename: "invitation-qr.png",
      content: qrBuffer,
      contentType: "image/png",
      cid: "invitation-qr",
    },
  ];

  if (parsedPhoto) {
    const ext = parsedPhoto.mime.split("/")[1] || "jpg";
    attachments.push({
      filename: `participant.${ext}`,
      content: parsedPhoto.buffer,
      contentType: parsedPhoto.mime,
      cid: "participant-photo",
    });
  }

  const transporter = nodemailer.createTransport({
    host: smtpHost,
    port: smtpPort,
    secure: smtpPort === 465,
    auth: {
      user: smtpUser,
      pass: smtpPass,
    },
  });

  const html = `
  <!DOCTYPE html>
  <html lang="bn">
  <head><meta charset="UTF-8" /></head>
  <body style="margin:0;padding:0;background-color:#f8fafc;font-family:Arial,Helvetica,sans-serif;color:#0f172a;">
    <table width="100%" cellpadding="0" cellspacing="0" style="background-color:#f8fafc;padding:24px 12px;">
      <tr>
        <td align="center">
          <table width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;background-color:#ffffff;border:1px solid #e2e8f0;border-radius:20px;overflow:hidden;">
            <!-- Header -->
            <tr>
              <td style="background:linear-gradient(135deg,#0f172a,#1e293b);padding:28px 24px;text-align:center;color:#ffffff;">
                <p style="margin:0;font-size:12px;letter-spacing:2px;color:#fbbf24;font-weight:bold;text-transform:uppercase;">
                  PROGOTI 21 • OFFICIAL INVITATION CARD
                </p>
                <h1 style="margin:8px 0 4px;font-size:24px;color:#ffffff;">
                  প্রগতি ২১ – ঈদ-উল-ফিতর পুনর্মিলনী ২০২৭
                </h1>
                <p style="margin:0;font-size:13px;color:#cbd5e1;">
                  শামসুন্নাহার-ওসমান গনি শিক্ষানিকেতন • এসএসসি ব্যাচ ২০২১
                </p>
              </td>
            </tr>

            <!-- Payment Confirmation Notice -->
            <tr>
              <td style="padding:24px 24px 8px;text-align:center;">
                <span style="display:inline-block;padding:6px 14px;border-radius:999px;background-color:#d1fae5;color:#065f46;font-size:12px;font-weight:bold;">
                  ✓ পেমেন্ট নিশ্চিত হয়েছে (৳৫০০ PAID)
                </span>
                <p style="margin:14px 0 0;font-size:15px;color:#334155;line-height:1.6;">
                  প্রিয় <strong>${params.fullName}</strong>,<br/>
                  অভিনন্দন! আপনার পুনর্মিলনী ২০২৭-এর <strong>৳৫০০</strong> পেমেন্ট সফলভাবে যাচাই ও অনুমোদিত হয়েছে। নিচে আপনার অফিসিয়াল আমন্ত্রণপত্র ও QR কোড সংযুক্ত করা হলো।
                </p>
              </td>
            </tr>

            <!-- Invitation Card Box -->
            <tr>
              <td style="padding:16px 24px 24px;">
                <table width="100%" cellpadding="0" cellspacing="0" style="background-color:#fffbeb;border:2px solid #f59e0b;border-radius:16px;padding:20px;">
                  <tr>
                    <td align="center" style="padding-bottom:14px;">
                      ${
                        parsedPhoto
                          ? `<img src="cid:participant-photo" alt="${params.fullName}" width="110" height="110" style="width:110px;height:110px;object-fit:cover;border-radius:16px;border:3px solid #f59e0b;" />`
                          : ""
                      }
                      <h2 style="margin:12px 0 4px;font-size:20px;color:#0f172a;">${params.fullName}</h2>
                      <p style="margin:0;font-size:13px;color:#92400e;font-weight:bold;">
                        রেজিস্ট্রেশন আইডি: ${params.registrationCode}
                      </p>
                    </td>
                  </tr>

                  <tr>
                    <td>
                      <table width="100%" cellpadding="6" cellspacing="0" style="background-color:#ffffff;border-radius:12px;border:1px solid #fde68a;font-size:13px;color:#334155;">
                        <tr>
                          <td><strong>মোবাইল:</strong></td>
                          <td align="right">${params.mobileNumber}</td>
                        </tr>
                        <tr>
                          <td><strong>টি-শার্ট সাইজ:</strong></td>
                          <td align="right"><strong>${params.tshirtSize}</strong></td>
                        </tr>
                        <tr>
                          <td><strong>পেমেন্ট মাধ্যম:</strong></td>
                          <td align="right">${params.paymentProvider} (TrxID: ${params.transactionId})</td>
                        </tr>
                        <tr>
                          <td><strong>পরিশোধিত ফি:</strong></td>
                          <td align="right" style="color:#059669;font-weight:bold;">৳৫০০ (অনুমোদিত)</td>
                        </tr>
                      </table>
                    </td>
                  </tr>

                  <tr>
                    <td align="center" style="padding-top:18px;">
                      <img src="cid:invitation-qr" alt="Invitation QR Code" width="160" height="160" style="width:160px;height:160px;border-radius:12px;border:1px solid #e2e8f0;background:#ffffff;padding:6px;" />
                      <p style="margin:8px 0 0;font-size:11px;color:#78350f;">
                        অনুষ্ঠানের দিন প্রবেশপথে এই QR কোডটি প্রদর্শন করুন
                      </p>
                    </td>
                  </tr>
                </table>

                <div style="text-align:center;margin-top:20px;">
                  <a href="${params.invitationUrl}" style="display:inline-block;padding:12px 24px;border-radius:10px;background-color:#f59e0b;color:#0f172a;font-weight:bold;font-size:14px;text-decoration:none;">
                    অনলাইনে আমন্ত্রণপত্র দেখুন ও প্রিন্ট করুন
                  </a>
                </div>
              </td>
            </tr>

            <!-- Footer -->
            <tr>
              <td style="background-color:#f1f5f9;padding:16px 24px;text-align:center;font-size:12px;color:#64748b;">
                © ২০২৭ প্রগতি ২১ • শামসুন্নাহার-ওসমান গনি শিক্ষানিকেতন
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
  </html>
  `;

  await transporter.sendMail({
    from: process.env.SMTP_FROM || `"Progoti 21" <${smtpUser}>`,
    to: params.to,
    subject: `প্রগতি ২১ পুনর্মিলনী ২০২৭ – পেমেন্ট নিশ্চিত ও অফিসিয়াল আমন্ত্রণপত্র (${params.registrationCode})`,
    html,
    attachments,
  });

  return { sent: true };
}
