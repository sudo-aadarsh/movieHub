import express from 'express';
import multer from 'multer';
import { getMovies, getMovieById, createMovie, deleteMovie, getMovieDownloadLink } from '../controllers/movieController.ts';
import { protect, admin } from '../middlewares/authMiddleware.ts';

const router = express.Router();
const storage = multer.memoryStorage();
const upload = multer({ storage });

router.get('/', getMovies);
router.get('/:id', getMovieById);
router.get('/:id/download', protect, getMovieDownloadLink);

router.post('/', protect, admin, upload.fields([
  { name: 'video', maxCount: 1 },
  { name: 'thumbnail', maxCount: 1 }
]), createMovie);

router.delete('/:id', protect, admin, deleteMovie);

export default router;
