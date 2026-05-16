import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Movie from './models/Movie';
import User from './models/User';
import bcrypt from 'bcryptjs';

dotenv.config();

const movies = [
  {
    title: "Inception",
    description: "Cobb, a skilled thief who commits corporate espionage by infiltrating the subconscious of his targets is offered a chance to regain his old life as payment for a task considered to be impossible: \"inception\", the implantation of another person's idea into a target's subconscious.",
    thumbnailUrl: "https://image.tmdb.org/t/p/original/edv3bs1vYvHc8mYvS9C97u1no97.jpg",
    genre: ["Action", "Sci-Fi", "Adventure"],
    releaseYear: 2010,
    tmdbId: "27205",
    sourceType: "embed"
  },
  {
    title: "The Dark Knight",
    description: "Batman raises the stakes in his war on crime. With the help of Lt. Jim Gordon and District Attorney Harvey Dent, Batman sets out to dismantle the remaining criminal organizations that plague the streets. The partnership proves to be effective, but they soon find themselves prey to a reign of chaos unleashed by a rising criminal mastermind known to the terrified citizens of Gotham as the Joker.",
    thumbnailUrl: "https://image.tmdb.org/t/p/original/qJ2tW6WMUDp9sSjkTuTUMa97LsO.jpg",
    genre: ["Action", "Crime", "Drama"],
    releaseYear: 2008,
    tmdbId: "155",
    sourceType: "embed"
  },
  {
    title: "Interstellar",
    description: "The adventures of a group of explorers who make use of a newly discovered wormhole to surpass the limitations on human space travel and conquer the vast distances involved in an interstellar voyage.",
    thumbnailUrl: "https://image.tmdb.org/t/p/original/gEU2QniE6E77NI6vCU67oYvBPv9.jpg",
    genre: ["Adventure", "Drama", "Sci-Fi"],
    releaseYear: 2014,
    tmdbId: "157336",
    sourceType: "embed"
  },
  {
    title: "Big Buck Bunny",
    description: "A large, lovable rabbit is poked, prodded, and harassed by three kleptomaniacal rodents. When they kill a beautiful butterfly, the rabbit's casual tolerance of the rodents reaches its limit.",
    videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
    thumbnailUrl: "https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&q=80&w=1000",
    genre: ["Animation", "Comedy", "Short"],
    releaseYear: 2008,
    sourceType: "native"
  }
];

const seedDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27018/moviehub');
    console.log("Connected to MongoDB for seeding...");

    await Movie.deleteMany({});
    await Movie.insertMany(movies);
    console.log("Movies seeded successfully!");

    const adminExists = await User.findOne({ role: 'admin' });
    if (!adminExists) {
      const salt = await bcrypt.genSalt(10);
      const passwordHash = await bcrypt.hash('admin123', salt);
      await User.create({
        username: 'admin',
        passwordHash,
        role: 'admin'
      });
      console.log("Admin user created (admin/admin123)");
    }

    process.exit();
  } catch (error) {
    console.error("Error seeding database:", error);
    process.exit(1);
  }
};

seedDB();
