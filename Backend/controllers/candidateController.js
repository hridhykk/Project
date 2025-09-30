import { extractCandidateDetails } from "../services/openaiService.js";
import { branchMap } from "../utils/branchMap.js";

export const parseCandidateEmail = async (req, res) => {
  try {
    const { ["item/body"]: emailBody, ["from"]: from_email, ["cc"]: cc } = req.body;

    if (!emailBody || !from_email) {
      return res.status(400).json({ error: "Missing required fields" });
    }


    const cc_emails = cc ? cc.split(";").map(e => e.trim()) : [];

   
    const data = await extractCandidateDetails(emailBody);

   
    let branch = "GGR";
    for (let email of cc_emails) {
      if (branchMap[email]) {
        branch = branchMap[email];
        break;
      }
    }

   
    const result = {
      "Candidate Name": data["Candidate Name"],
      Branch: branch,
      "Contact No": data["Contact No"],
      "Email ID": data["Email ID"],
      Recruiter: from_email.split("@")[0],
      Technology: data["Technology"],
      resumeUnderstanding: true,
    };

    return res.json(result);
  } catch (error) {
    console.error(" Error parsing candidate:", error);
    return res.status(500).json({ error: "Internal Server Error", details: error.message });
  }
};
