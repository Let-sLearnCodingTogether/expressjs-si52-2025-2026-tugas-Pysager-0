import express from "express"
import * as leluconController from "../controllers/leluconController.js"

const api = express.Router()

api.get("/lelucon", leluconController.listLelucon)
api.post("/lelucon", leluconController.createLeucon)
api.put("/lelucon/:id", leluconController.updateLelucon)
api.delete("/lelucon/:id", leluconController.deleteLelucon)

export default api