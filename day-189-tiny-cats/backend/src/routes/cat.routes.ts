import express from "express";
import { createCatController, getAllCatsController, getSingleCatController } from "../controller/cat.controller.ts";

const router = express.Router();

router.post("/create", createCatController);

router.get("/getAllCats", getAllCatsController);

router.get("/getSingleCat", getSingleCatController);

export default router;