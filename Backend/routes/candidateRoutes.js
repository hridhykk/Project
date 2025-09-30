import express from "express";
import { parseCandidateEmail } from "../controllers/candidateController.js";
import {emailController} from '../controllers/emailController.js'
const router = express.Router();


router.post("/extract", parseCandidateEmail);
router.get("getemails",emailController)
export default router;
