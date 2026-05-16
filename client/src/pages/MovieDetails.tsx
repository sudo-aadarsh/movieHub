import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../services/api';
import { Download, Play, ChevronLeft, Volume2, Info, Monitor, RefreshCw, ExternalLink } from 'lucide-react';

interface Movie {
  _id: string;
  title: string;
  description: string;
  videoUrl: string;
  thumbnailUrl: string;
  genre: string[];
  releaseYear: number;
  tmdbId?: string;
  sourceType: 'native' | 'embed';
}

const MovieDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [movie, setMovie] = useState<Movie | null>(null);
  const [loading, setLoading] = useState(true);
  const [server, setServer] = useState(1); // Server toggle
  const navigate = useNavigate();

  useEffect(() => {
    const fetchMovie = async () => {
      try {
        const { data } = await api.get(`/movies/${id}`);
        setMovie(data);
      } catch (error) {
        console.error('Error fetching movie details', error);
      } finally {
        setLoading(false);
      }
    };
    fetchMovie();
    window.scrollTo(0, 0);
  }, [id]);

  const handleDownload = async () => {
    if (!movie || movie.sourceType !== 'native') {
       return alert('Downloads are only available for native movies.');
    }
    try {
      const { data } = await api.get(`/movies/${id}/download`);
      window.open(data.downloadUrl, '_blank');
    } catch (error) {
      alert('You must be logged in to download movies');
    }
  };

  const getEmbedUrl = () => {
    if (!movie?.tmdbId) return '';
    // Use different popular free embed servers
    if (server === 1) return `https://vidsrc.to/embed/movie/${movie.tmdbId}`;
    if (server === 2) return `https://vidsrc.me/embed/movie?tmdb=${movie.tmdbId}`;
    if (server === 3) return `https://embed.su/embed/movie/${movie.tmdbId}`;
    return `https://vidsrc.to/embed/movie/${movie.tmdbId}`;
  };

  if (loading) return (
    <div className="min-h-screen bg-[#141414] flex items-center justify-center">
      <div className="w-16 h-16 border-4 border-red-600 border-t-transparent rounded-full animate-spin" />
    </div>
  );

  if (!movie) return (
    <div className="min-h-screen bg-[#141414] flex flex-col items-center justify-center text-white">
      <h2 className="text-2xl font-bold mb-4">Movie not found</h2>
      <button onClick={() => navigate('/')} className="bg-red-600 px-6 py-2 rounded font-bold">Go Home</button>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#141414] pt-24 pb-20">
      <div className="container mx-auto px-4 md:px-12 lg:px-20">
        <div className="flex justify-between items-center mb-8">
          <button 
            onClick={() => navigate('/')}
            className="inline-flex items-center gap-2 text-gray-400 hover:text-white transition group font-medium"
          >
            <ChevronLeft size={24} className="group-hover:-translate-x-1 transition" />
            Back to Browse
          </button>
          
          {movie.sourceType === 'embed' && (
            <div className="flex items-center gap-4 bg-gray-900/80 p-1.5 rounded-xl border border-white/5">
               <span className="text-[10px] text-gray-500 uppercase font-black px-3 tracking-widest">Server</span>
               {[1, 2, 3].map((s) => (
                 <button
                   key={s}
                   onClick={() => setServer(s)}
                   className={`px-4 py-1.5 rounded-lg text-xs font-bold transition ${server === s ? 'bg-red-600 text-white shadow-lg' : 'text-gray-400 hover:bg-white/5'}`}
                 >
                   {s}
                 </button>
               ))}
               <button 
                 onClick={() => window.open(getEmbedUrl(), '_blank')}
                 className="p-1.5 text-gray-400 hover:text-blue-400 transition ml-2 border-l border-white/10"
                 title="Open in new tab"
               >
                 <ExternalLink size={16} />
               </button>
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Main Player Area */}
          <div className="lg:col-span-8">
            <div className="bg-black rounded-xl overflow-hidden shadow-2xl border border-white/5 aspect-video relative group">
              {movie.sourceType === 'embed' ? (
                <iframe
                  key={`${movie.tmdbId}-${server}`}
                  src={getEmbedUrl()}
                  className="w-full h-full"
                  frameBorder="0"
                  allowFullScreen
                  scrolling="no"
                  sandbox="allow-forms allow-pointer-lock allow-same-origin allow-scripts allow-top-navigation"
                  title={movie.title}
                ></iframe>
              ) : (
                <video
                  key={movie.videoUrl}
                  autoPlay
                  controls
                  className="w-full h-full"
                  poster={movie.thumbnailUrl}
                  src={movie.videoUrl}
                >
                  Your browser does not support the video tag.
                </video>
              )}
            </div>
            
            <div className="mt-10">
              <div className="flex items-center gap-4 mb-4">
                 <span className="text-green-500 font-bold text-lg">98% Match</span>
                 <span className="text-gray-400 font-bold">{movie.releaseYear}</span>
                 <span className="border border-gray-600 px-2 py-0.5 rounded text-xs text-gray-300 font-black uppercase">
                   {movie.sourceType === 'embed' ? `STREAMING: SERVER ${server}` : '4K NATIVE'}
                 </span>
              </div>
              <h1 className="text-5xl md:text-6xl font-black text-white mb-6 tracking-tighter">
                {movie.title}
              </h1>
              <div className="flex flex-wrap gap-3 mb-8">
                {movie.genre.length > 0 ? movie.genre.map((g, i) => (
                  <span key={i} className="px-4 py-1.5 bg-gray-800/80 rounded-full text-sm text-gray-200 border border-white/5 font-bold">
                    {g}
                  </span>
                )) : <span className="text-gray-500 italic">No genres listed</span>}
              </div>
              <p className="text-xl text-gray-300 leading-relaxed max-w-4xl font-medium">
                {movie.description}
              </p>
            </div>
          </div>

          {/* Side Info */}
          <div className="lg:col-span-4">
            <div className="bg-[#181818] border border-white/5 p-8 rounded-2xl sticky top-28 shadow-2xl">
              <img 
                src={movie.thumbnailUrl} 
                alt={movie.title} 
                className="w-full aspect-[2/3] object-cover rounded-xl mb-8 shadow-2xl border border-white/5" 
              />
              <div className="space-y-4">
                {movie.sourceType === 'native' ? (
                  <button
                    onClick={handleDownload}
                    className="w-full flex items-center justify-center gap-3 bg-white text-black px-8 py-4 rounded font-bold hover:bg-white/90 transition shadow-lg"
                  >
                    <Download size={22} />
                    Download Free
                  </button>
                ) : (
                  <div className="bg-blue-600/10 border border-blue-500/20 p-5 rounded-xl text-blue-400 space-y-4">
                     <div className="flex items-start gap-3">
                        <RefreshCw size={20} className="flex-none mt-1" />
                        <p className="text-sm font-medium">Streaming failed? Try switching to **Server 2** or **Server 3** above.</p>
                     </div>
                     <button 
                       onClick={() => window.open(getEmbedUrl(), '_blank')}
                       className="w-full py-3 bg-blue-600/20 hover:bg-blue-600/30 text-blue-300 rounded-lg text-xs font-black uppercase tracking-widest transition flex items-center justify-center gap-2"
                     >
                       <ExternalLink size={14} /> Try Direct External Link
                     </button>
                  </div>
                )}
                
                <div className="p-4 bg-gray-900/50 rounded-xl border border-white/5">
                   <div className="flex items-center gap-2 text-gray-400 text-sm mb-2">
                     <Volume2 size={16} />
                     <span>Audio: Multi-language support</span>
                   </div>
                   <div className="flex items-center gap-2 text-gray-400 text-sm">
                     <Info size={16} />
                     <span>Subtitles: Available in player</span>
                   </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MovieDetails;
