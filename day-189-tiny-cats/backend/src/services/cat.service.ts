import catModel from "../models/cat.model.ts";

// Create cat service
export const createCatService = async (payload: object) => {
    return await catModel.create(payload);
};

// Get all cats service
export const getAllCatsService = async () => {
    return await catModel.find();
};

// Get single cat service
export const getSingleCatService = async (id: string) => {
    return await catModel.findById(id);
};

// Search cats service
export const searchCatsService = async (query: string) => {
    return await catModel.find({
        $or:[
            {
                name: {
                    $regex: query,
                    $options: "i"
                },
            },
            {
                breed: {
                    $regex: query,
                    $options: "i"
                },
            },
        ]
    });
};

// Recommend cats service
export const recommendCatsService = async (kidsFriendly: boolean, apartmentFriendly: boolean) => {
    return await catModel.find({
        kidsFriendly,
        apartmentFriendly
    });
};