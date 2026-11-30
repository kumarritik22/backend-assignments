import express from "express";
import { createCatController, getAllCatsController, getSingleCatController, searchCatsController } from "../controller/cat.controller.ts";

const router = express.Router();

router.post("/create", createCatController);

router.get("/", getAllCatsController);

router.get("/:id", getSingleCatController);

router.get("/search/all", searchCatsController);

export default router;