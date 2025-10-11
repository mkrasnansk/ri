export const sendingTemplate = async (body) => {
  // Dynamically import nodemailer to ensure it's only loaded server-side
  const nodemailer = (await import("nodemailer")).default;
  const username = process.env.NODE_EMAIL_USERNAME;
  const password = process.env.NODE_EMAIL_PASSWORD;
  const SALT = process.env.CANCEL_TOKEN_SALT;

  // Filter out empty or whitespace-only recipients
  body.recipients = (body.recipients || []).filter(
    (e) => typeof e === "string" && e.trim() !== ""
  );

  if (body?.recipients[0] === "" || !body?.recipients.length) {
    return { error: "No recipients provided", status: 400 };
  }

  const isValidEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(body?.recipients[0]);
  if (!isValidEmail) {
    return { error: "Invalid email format", status: 422 };
  }
  try {
    const transporter = nodemailer.createTransport({
      host: "smtp.recenze.sk",
      port: 587,
      secure: false,
      requireTLS: true,
      tls: {
        ciphers: "SSLv3",
        rejectUnauthorized: false,
      },
      auth: {
        user: username,
        pass: password,
      },
    });

    console.log(transporter, "transporter");

    const mail = await transporter.sendMail({
      from: username,
      to: [body.recipients[0]],
      bcc: ["dev.krasnansky@gmail.com"],
      replyTo: "",
      subject: body.subject,
      attachments: body.attachments ?? [],
      html: `
                <!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd">
                <html dir="ltr" lang="en">
                    <head>
                        <meta content="text/html; charset=UTF-8" http-equiv="Content-Type" />
                        <meta name="x-apple-disable-message-reformatting" />
						<link rel="preconnect" href="https://fonts.gstatic.com" />
  						<link href="https://fonts.googleapis.com/css2?family=Lora:wght@700&family=Poppins:wght@300;400;500;600&display=swap" rel="stylesheet" />
						<style>
              :root {
                --brand-dark: #425d6c;
                --brand-primary: #02b875; /* accent for links */
                --brand-accent: #ff7a2b; /* orange button & icons */
                --gray-100: #f1f1f1;
                --gray-900: #1a1a1a;
                --container-max: 1100px;
                        }

                        * { box-sizing: border-box; }
                        body {
                margin: 0;
                font-family: 'Poppins', Arial, Helvetica, sans-serif;
                color: var(--gray-900);
                background: #ffffff;
                        }

                        /* ——— Utility ——— */
                        .container { width: 90%; max-width: var(--container-max); margin-inline: auto; }
                        .btn {
                display: inline-block;
                padding: 12px 32px;
                border-radius: 30px;
                text-decoration: none;
                font-weight: 600;
                        }
                        .btn--primary {
                background: var(--brand-accent);
                color: #ffffff;
                        }

                        /* ——— Top bar ——— */
                        .topbar {
                background: #ffffff;
                padding-block: 12px;
                display: flex;
                align-items: center;
                justify-content: space-between;
                border-bottom: 1px solid var(--gray-100);
                position: sticky; top: 0; z-index: 1000;
                        }
                        .logo {
                font-family: 'Lora', serif;
                font-size: 1.75rem;
                font-weight: 700;
                color: var(--brand-dark);
                display: flex;
                align-items: center;
                gap: 8px;
                        }
                        .logo span { color: var(--brand-accent); }

                        .socials {
                display: flex;
                gap: 16px;
                font-size: 0.9rem;
                        }

                        /* ——— Nav ——— */
                        nav {
                background: var(--brand-dark);
                        }
                        nav ul {
                margin: 0;
                padding: 0;
                list-style: none;
                display: flex;
                justify-content: center;
                gap: 64px;
                        }
                        nav a {
                display: inline-block;
                padding: 18px 0;
                color: #ffffff;
                font-weight: 500;
                text-decoration: none;
                transition: opacity .2s;
                        }
                        nav a:hover { opacity: 0.8; }

                        /* ——— Hero ——— */
                        .hero {
                position: relative;
                color: #ffffff;
                text-align: center;
                        }
                        .hero img {
                width: 100%;
                height: clamp(50px, 15vh, 200px);
                object-fit: cover;
                object-position: center;
                filter: brightness(0.55);
                        }
                        .hero__content {
                position: absolute;
                inset: 0;
                display: flex;
                flex-direction: column;
                align-items: center;
                justify-content: center;
                padding-inline: 20px;
                        }
                        .tagline {
                background: rgba(255, 255, 255, 0.1);
                padding: 8px 22px;
                border-radius: 24px;
                letter-spacing: 1.5px;
                font-size: 0.8rem;
                margin-bottom: 16px;
                        }
                        .hero h1 {
                margin: 0 0 12px 0;
                font-family: 'Lora', serif;
                font-size: clamp(2.2rem, 4vw + 1rem, 3rem);
                max-width: 600px;
                        }
                        .hero p { max-width: 460px; margin: 0 0 28px 0; }

                        /* ——— Decorative divider ——— */
                        .divider {
                background: url('https://res.cloudinary.com/dwfhkf8p9/image/upload/v1757927161/yeh2athdjq3e4sugivbb.png') center/contain repeat-x; /* placeholder decorative shapes */
                width: 100%; height: 48px;
                        }

                        /* ——— Services ——— */
                        .services {width:100%; text-align: center; padding-block: 80px; }
                        .services h2 {
                          letter-spacing: 2px;
                          font-size: 0.9rem;
                          font-weight: 600;
                          color: var(--brand-dark);
                          margin-bottom: 18px;
                        }
                        .services p { max-width: 520px; margin: 0 auto; color: #555; }
                        .service-grid {
                          display: grid;
                          grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
                          gap: 40px;
                        }
                        .service {
                          display: flex;
                          flex-direction: column;
                          align-items: center;
                          gap: 10px;
                        }
                        .service svg {
                          width: 52px;
                          height: 52px;
                          stroke: var(--brand-accent);
                          stroke-width: 1.5;
                          fill: none;
                        }
                        .service span { font-weight: 600; font-size: 0.85rem; }

                        /* ——— Feature section ——— */
                        .feature {
                          background: var(--brand-dark);
                          color: #ffffff;
                          padding-block: 80px;
                        }
                        .feature-inner {
                          display: flex;
                          flex-direction: column;
                          gap: 48px;
                        }
                        .feature-inner img { border-radius: 4px; width: 100%; max-width: 440px; }
                        .feature-content { flex: 1; }
                        .feature h3 { font-family: 'Lora', serif; font-size: 2rem; margin-top: 0; }
                        .avatar {
                          display: flex;
                          align-items: center;
                          gap: 16px;
                          margin-top: 32px;
                        }
                        .avatar img { width: 48px; height: 48px; border-radius: 50%; }
                        .avatar div { line-height: 1.4; }
                        .avatar div strong { display: block; font-weight: 600; }

                        @media(min-width: 840px) {
                          .feature-inner { flex-direction: row; }
                        }
                      </style>
                                        </head>
                                      <body style="Margin:0;padding:0;background-color:#ffffff;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Helvetica,Arial,sans-serif;color:#242424;">
                    				  <section class="hero">
                        <img src="https://res.cloudinary.com/dwfhkf8p9/image/upload/v1757927161/yeh2athdjq3e4sugivbb.png" alt="People working together" />
                      </section>

          					    			${body.template}

                              </body>
                          </html>`,
    });

    console.log("Mail sent: ", mail);

    if (mail?.accepted) {
      return { success: true, status: 200 };
    }
    return { error: mail, status: 500 };
  } catch (error) {
    return { error, status: 500 };
  }
};
