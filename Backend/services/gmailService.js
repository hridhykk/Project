import { google } from "googleapis";
import dotenv from "dotenv";

dotenv.config();


const oAuth2Client = new google.auth.OAuth2(
  process.env.GMAIL_CLIENT_ID,
  process.env.GMAIL_CLIENT_SECRET,
  process.env.GMAIL_REDIRECT_URI
);


oAuth2Client.setCredentials({ refresh_token: process.env.GMAIL_REFRESH_TOKEN });


const gmail = google.gmail({ version: "v1", auth: oAuth2Client });


export const fetchUnreadEmails = async () => {
  try {
    const res = await gmail.users.messages.list({
      userId: "me",
      labelIds: ["UNREAD"],
      maxResults: 5, 
    });

    if (!res.data.messages) return [];

    const emails = await Promise.all(
      res.data.messages.map(async (msg) => {
        const fullMsg = await gmail.users.messages.get({
          userId: "me",
          id: msg.id,
        });

        const headers = fullMsg.data.payload.headers;
        const subject = headers.find((h) => h.name === "Subject")?.value;
        const from = headers.find((h) => h.name === "From")?.value;
        const date = headers.find((h) => h.name === "Date")?.value;

        let body = "";
        if (fullMsg.data.payload.parts) {
          const part = fullMsg.data.payload.parts.find(
            (p) => p.mimeType === "text/plain"
          );
          body = Buffer.from(part?.body?.data || "", "base64").toString("utf8");
        }

        return {
          id: msg.id,
          subject,
          from,
          date,
          body,
        };
      })
    );

    return emails;
  } catch (err) {
    console.error("Error fetching emails:", err);
    throw err;
  }
};
