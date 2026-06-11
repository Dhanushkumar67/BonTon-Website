import express from 'express';
import cors from 'cors';
import bodyParser from 'body-parser';
import twilio from 'twilio';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const port = process.env.PORT || 5000;

app.use(cors());
app.use(bodyParser.json());

const accountSid = process.env.TWILIO_ACCOUNT_SID;
const authToken = process.env.TWILIO_AUTH_TOKEN;

if (!accountSid || !authToken) {
    console.error('Twilio credentials missing. Please check .env file.');
    process.exit(1);
}

const client = twilio(accountSid, authToken);

app.post('/api/send-whatsapp', async (req, res) => {
    const { name, email, phone, message } = req.body;

    const whatsappMessage = `
    New Contact Form Submission:
    Name: ${name}
    Email: ${email}
    Phone: ${phone}
    Message: ${message}
  `;

    try {
        const response = await client.messages.create({
            body: whatsappMessage,
            from: `whatsapp:${process.env.TWILIO_PHONE_NUMBER}`,
            to: `whatsapp:+917826005025` // User's number
        });

        console.log('WhatsApp message sent:', response.sid);
        res.status(200).json({ success: true, message: 'Message sent successfully' });
    } catch (error) {
        console.error('Error sending WhatsApp message:', error);
        res.status(500).json({
            success: false,
            error: error.message || 'Failed to send message',
            details: error
        });
    }
});

app.listen(port, () => {
    console.log(`Server running on port ${port}`);
});
