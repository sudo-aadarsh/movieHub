import type { Request, Response } from 'express';
import Movie from '../models/Movie.ts';
import { uploadFile, deleteFile, getDownloadUrl } from '../services/storageService.ts';

export const getMovies = async (req: Request, res: Response) => {
  try {
    const movies = await Movie.find({});
    res.json(movies);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

export const getMovieById = async (req: Request, res: Response) => {
  try {
    const movie = await Movie.findById(req.params.id);
    if (movie) {
      res.json(movie);
    } else {
      res.status(404).json({ message: 'Movie not found' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

export const createMovie = async (req: Request, res: Response) => {
  const { title, description, genre, releaseYear } = req.body;
  const files = req.files as { [fieldname: string]: Express.Multer.File[] } | undefined;

  try {
    if (!files || !files.video || !files.thumbnail) {
      return res.status(400).json({ message: 'Please upload both video and thumbnail' });
    }

    const videoUrl = await uploadFile(files.video[0], 'videos');
    const thumbnailUrl = await uploadFile(files.thumbnail[0], 'thumbnails');

    const movie = new Movie({
      title,
      description,
      genre: genre ? genre.split(',') : [],
      releaseYear,
      videoUrl,
      thumbnailUrl,
    });

    const createdMovie = await movie.save();
    res.status(201).json(createdMovie);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

export const deleteMovie = async (req: Request, res: Response) => {
  try {
    const movie = await Movie.findById(req.params.id);

    if (movie) {
      await deleteFile(movie.videoUrl);
      await deleteFile(movie.thumbnailUrl);
      await movie.deleteOne();
      res.json({ message: 'Movie removed' });
    } else {
      res.status(404).json({ message: 'Movie not found' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

export const getMovieDownloadLink = async (req: Request, res: Response) => {
  try {
    const movie = await Movie.findById(req.params.id);
    if (movie) {
      const key = movie.videoUrl.split('.com/')[1];
      if (!key) return res.status(400).json({ message: 'Invalid video URL' });
      const downloadUrl = await getDownloadUrl(key);
      res.json({ downloadUrl });
    } else {
      res.status(404).json({ message: 'Movie not found' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};
