import express from "express";
import authRoutes from "./modules/auth.js";
import doctorRoutes from "./modules/doctor.js";
import consultationRoutes from "./modules/consultation.js";

const router = express.Router();

router.use("/auth", authRoutes);
router.use("/doctors", doctorRoutes);
router.use("/consultations", consultationRoutes);

export default router;
