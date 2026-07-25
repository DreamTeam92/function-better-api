import express from "express";
import { getResendClient } from "../services/resend.js";

const router = express.Router();

router.post("/", async (req, res) => {
  const { name, email, goals, location, message } = req.body;
  const resend = getResendClient();

  try {
    // Email to Sabina
      const result = await resend.emails.send({
      from: "Function Better <hello@functionbetter.fit>",
      to: "hello@functionbetter.fit",
      subject: `New Consultation Request from ${name}`,
      html: `
        <h2>New Consultation Request</h2>

        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Goal:</strong> ${goals}</p>
        <p><strong>Location:</strong> ${location}</p>

        <hr>

        <p>${message}</p>
      `,
    });
console.log("Resend response:", result);

    // Automatic reply to client
    await resend.emails.send({
      from: "Function Better <hello@functionbetter.fit>",
      to: email,
      subject: "Thank you for contacting Function Better",
      html: `
        <h2>Thank you for your enquiry.</h2>

        <p>Dear ${name},</p>

        <p>
        Thank you for getting in touch with Function Better.
        </p>

        <p>
        Your consultation request has been safely received.
        </p>

        <p>
        Sabina will personally reply within 24 hours.
        </p>

        <br>

        <p>
        We look forward to helping you move better, feel stronger and live with confidence.
        </p>

        <br>

        <strong>Sabina</strong><br>
        Function Better
      `,
    });

    return res.json({
      success: true,
    });

  } catch (err) {

    console.error(err);

    return res.status(500).json({
      success: false,
      message: "Unable to send email.",
    });

  }

});

export default router;
