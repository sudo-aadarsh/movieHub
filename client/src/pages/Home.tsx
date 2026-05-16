import React, { useEffect, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import api from '../services/api';
import { Play, Info, ChevronRight } from 'lucide-react';

interface Movie {
  _id: string;
  title: string;
  thumbnailUrl: string;
  releaseYear: number;
  description: string;
  genre: string[];
}

const Home: React.FC = () => {
  const [allMovies, setAllMovies] = useState<Movie[]>([]);
  const [displayMovies, setDisplayMovies] = useState<Movie[]>([]);
  const [billboard, setBillboard] = useState<Movie | null>(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const location = useLocation();

  const queryParams = new URLSearchParams(location.search);
  const category = queryParams.get('category') || 'Home';
  const search = queryParams.get('search') || '';

  useEffect(() => {
    const fetchMovies = async () => {
      try {
        const { data } = await api.get('/movies');
        setAllMovies(data);
        if (data.length > 0 && !billboard) {
          const randomMovie = data[Math.floor(Math.random() * data.length)];
          setBillboard(randomMovie);
        }
      } catch (error) {
        console.error('Error fetching movies', error);
      } finally {
        setLoading(false);
      }
    };
    fetchMovies();
  }, [billboard]);

  useEffect(() => {
    if (allMovies.length === 0) return;

    let filtered = [...allMovies];

    // Search filter
    if (search) {
      filtered = allMovies.filter(m => 
        m.title.toLowerCase().includes(search.toLowerCase()) || 
        m.description.toLowerCase().includes(search.toLowerCase()) ||
        m.genre.some(g => g.toLowerCase().includes(search.toLowerCase()))
      );
    } 
    // Category filter (only if not searching)
    else {
      if (category === 'TV Shows') {
        filtered = allMovies.filter(m => m.genre.includes('Animation') || m.genre.includes('Short'));
      } else if (category === 'Movies') {
        filtered = allMovies.filter(m => m.genre.includes('Action') || m.genre.includes('Sci-Fi') || m.genre.includes('Drama'));
      } else if (category === 'New') {
        filtered = allMovies.filter(m => m.releaseYear >= 2010);
      } else if (category === 'My List') {
        filtered = allMovies.slice(0, 2); // Mock "My List"
      }
    }

    setDisplayMovies(filtered);
  }, [category, search, allMovies]);

  const handlePlay = (id: string) => {
    navigate(`/movie/${id}`);
  };

  if (loading) return (
    <div className="h-screen bg-[#141414] flex items-center justify-center">
      <div className="w-12 h-12 border-4 border-red-600 border-t-transparent rounded-full animate-spin" />
    </div>
  );

  return (
    <div className="bg-[#141414] min-h-screen text-white pb-20">
      {/* Billboard */}
      {billboard && category === 'Home' && !search && (
        <div className="relative h-[85vh] w-full">
          <img 
            src={billboard.thumbnailUrl} 
            alt={billboard.title} 
            className="absolute inset-0 h-full w-full object-cover brightness-[0.6]"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#141414] via-transparent to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#141414] via-transparent to-transparent" />
          
          <div className="absolute bottom-[20%] left-12 md:left-20 max-w-2xl">
            <h1 className="text-5xl md:text-8xl font-black mb-4 tracking-tighter drop-shadow-2xl">
              {billboard.title}
            </h1>
            <p className="text-lg md:text-xl text-gray-200 mb-8 line-clamp-3 drop-shadow-md font-medium max-w-xl">
              {billboard.description}
            </p>
            <div className="flex gap-4">
              <button 
                onClick={() => handlePlay(billboard._id)}
                className="flex items-center gap-3 bg-white text-black px-8 py-3 rounded hover:bg-white/90 transition font-bold text-xl shadow-lg"
              >
                <Play fill="currentColor" size={28} />
                Play
              </button>
              <button 
                onClick={() => handlePlay(billboard._id)}
                className="flex items-center gap-3 bg-gray-500/50 text-white px-8 py-3 rounded hover:bg-gray-500/40 transition font-bold text-xl backdrop-blur-md"
              >
                <Info size={28} />
                More Info
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Movie Rows */}
      <div className={`${(category === 'Home' && !search) ? 'mt-[-100px]' : 'pt-32'} relative z-10 px-12 md:px-20 space-y-16`}>
        <section>
          <h2 className="text-3xl font-bold mb-8 hover:text-gray-300 cursor-pointer inline-flex items-center group">
            {search ? `Search results for "${search}"` : (category === 'Home' ? 'Trending Now' : category)}
            <ChevronRight className="opacity-0 group-hover:opacity-100 transition ml-2" size={24} />
          </h2>
          
          {displayMovies.length > 0 ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6">
              {displayMovies.map((movie) => (
                <div 
                  key={movie._id} 
                  onClick={() => handlePlay(movie._id)}
                  className="group relative cursor-pointer transition duration-300 hover:scale-110 z-10 hover:z-20"
                >
                  <img 
                    src={movie.thumbnailUrl} 
                    alt={movie.title} 
                    className="w-full aspect-[2/3] object-cover rounded shadow-2xl border border-white/5" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-0 group-hover:opacity-100 transition rounded p-4 flex flex-col justify-end">
                     <p className="font-bold text-sm text-white truncate">{movie.title}</p>
                     <div className="flex items-center gap-2 text-[10px] text-gray-400 mt-1">
                        <span className="text-green-500 font-bold">New</span>
                        <span>{movie.releaseYear}</span>
                     </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="py-20 text-center">
               <p className="text-gray-500 text-xl italic">No content found matching your request.</p>
               <button onClick={() => navigate('/')} className="mt-4 text-red-600 font-bold hover:underline">Return Home</button>
            </div>
          )}
        </section>

        {category === 'Home' && !search && (
          <section>
            <h2 className="text-2xl font-bold mb-6 hover:text-gray-300 cursor-pointer inline-flex items-center group">
              Popular on MovieHub
              <ChevronRight className="opacity-0 group-hover:opacity-100 transition ml-2" size={20} />
            </h2>
            <div className="movie-row-scroll no-scrollbar gap-4 pb-8">
              {[...allMovies].reverse().map((movie) => (
                <div 
                  key={`${movie._id}-rev`} 
                  onClick={() => handlePlay(movie._id)}
                  className="flex-none w-[280px] md:w-[320px] relative group cursor-pointer transition duration-300 hover:scale-105"
                >
                  <img 
                    src={movie.thumbnailUrl} 
                    alt={movie.title} 
                    className="w-full aspect-video object-cover rounded shadow-2xl border border-white/5" 
                  />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition flex items-center justify-center rounded">
                     <Play className="text-white" size={30} fill="white" />
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
};

export default Home;
