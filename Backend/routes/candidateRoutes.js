import express from "express";
import { parseCandidateEmail } from "../controllers/candidateController.js";
import {getUnreadEmails} from '../controllers/emailController.js'
const router = express.Router();


router.post("/extract", parseCandidateEmail);
router.get("getemails",getUnreadEmails)
export default router;
