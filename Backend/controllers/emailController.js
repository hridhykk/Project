import { fetchUnreadEmails } from "../services/gmailService.js";

export const getUnreadEmails = async (req, res) => {
  try {
    const emails = await fetchUnreadEmails();
    res.json({ success: true, emails });
  } catch (error) {
    res.status(500).json({ success: false, message: "Failed to fetch emails", error });
  }
};
