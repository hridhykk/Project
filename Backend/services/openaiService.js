import OpenAI from "openai";

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export const extractCandidateDetails = async (emailBody) => {
  const resp = await client.chat.completions.create({
    model: "gpt-5o",
    messages: [
      {
        role: "system",
        content: "Extract candidate details as JSON with keys: Candidate Name, Email ID, Contact No, Technology",
      },
      { role: "user", content: emailBody },
    ],
    response_format: { type: "json_object" },
  });

  return JSON.parse(resp.choices[0].message.content);
};
