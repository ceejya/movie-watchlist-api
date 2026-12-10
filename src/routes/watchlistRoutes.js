import express from "express"

import { addToWatchList, removeFromWatchList, updateWatchlistItem } from "../controllers/watchlistController.js"
import { authMiddleware } from "../middleware/authMiddleware.js"

const router = express.Router()
// router.use(authMiddleware)
// another way to use middleware is to addd it to the route it self
router.post("/", authMiddleware, addToWatchList)
router.delete("/:id", authMiddleware, removeFromWatchList)
router.put("/:id", authMiddleware, updateWatchlistItem)


export default router