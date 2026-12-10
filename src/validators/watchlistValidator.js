import z from "zod";

const addTowatchlistSchema = z.object({
    movieId: z.string().uuid(),
    status: z.enum(["PLANNED","WATCHING","COMPLETED","DROPPED"
    ], {error: ()=> {
        message: "status must be one of PLANNED, WATCHING, COMPLETED, DROPPED"
    }}).optional(),
    rating: z.int().number().int("Rating must be an integer").min(1),
    notes: z.string().max(500, "Notes must be less than 500 characters").optional()

})

export { addTowatchlistSchema }
