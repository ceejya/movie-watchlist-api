import express from "express"

import { addToWatchList, removeFromWatchList, updateWatchlistItem } from "../controllers/watchlistController.js"
import { authMiddleware } from "../middleware/authMiddleware.js"
import { validateRequest} from "../middleware/validateRequest.js"
import {addTowatchlistSchema} from "../validators/watchlistValidator.js"

const router = express.Router()
// router.use(authMiddleware)
// another way to use middleware is to addd it to the route it self
router.post("/", authMiddleware, validateRequest(addTowatchlistSchema), addToWatchList)
router.delete("/:id", removeFromWatchList)
router.put("/:id", authMiddleware, updateWatchlistItem)


export default router 