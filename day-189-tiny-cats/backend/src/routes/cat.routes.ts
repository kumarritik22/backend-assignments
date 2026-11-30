import express from "express";
import { createCatController, getAllCatsController } from "../controller/cat.controller.ts";

const router = express.Router();

router.post("/create", createCatController);

router.get("/getAllCats", getAllCatsController);

export default router;