import express from 'express';
import* as clintControllers from "../controllers/clintController.js";

const router = express.Router();

router.get("/", clintControllers.getclint);
router.delete("/:id", clintControllers.deleteClint);
router.post("/", clintControllers.createClint);
router.put('/:id', clintControllers.updateClient);
router.get("/search", clintControllers.searchClints);
router.put('/:id', clintControllers.updateClintStatus)


export default router;