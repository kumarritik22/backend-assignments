import catModel from "../models/cat.model.ts";

// Create cat service
export const createCatService = async (payload: object) => {
    return await catModel.create(payload);
};

// Get all cats service
export const getAllCatsService = async () => {
    return await catModel.find()
}