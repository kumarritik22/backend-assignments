import express from "express";
import { createCatController } from "../controller/cat.controller.ts";

const router = express.Router();

router.post("/create", createCatController);

export default router;