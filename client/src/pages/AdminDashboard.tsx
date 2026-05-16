import React, { useState, useEffect } from 'react';
import api from '../services/api';
import { Trash2, Upload, Film, FileText, Calendar, Tag, PlusCircle, CheckCircle2, RefreshCw, AlertCircle } from 'lucide-react';

interface Movie {
  _id: string;
  title: string;
  releaseYear: number;
  thumbnailUrl: string;
  sourceType: string;
}

const AdminDashboard: React.FC = () => {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [genre, setGenre] = useState('');
  const [releaseYear, setReleaseYear] = useState('');
  const [videoFile, setVideoFile] = useState<File | null>(null);
  const [thumbFile, setThumbFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [syncing, setSyncing] = useState(false);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    fetchMovies();
  }, []);

  const fetchMovies = async () => {
    try {
      const { data } = await api.get('/movies');
      setMovies(data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!videoFile || !thumbFile) return alert('Select both files');

    setLoading(true);
    setSuccess(false);
    const formData = new FormData();
    formData.append('title', title);
    formData.append('description', description);
    formData.append('genre', genre);
    formData.append('releaseYear', releaseYear);
    formData.append('video', videoFile);
    formData.append('thumbnail', thumbFile);

    try {
      await api.post('/movies', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      setSuccess(true);
      fetchMovies();
      setTitle(''); setDescription(''); setGenre(''); setReleaseYear('');
      setVideoFile(null); setThumbFile(null);
    } catch (err) {
      console.error(err);
      alert('Upload failed.');
    } finally {
      setLoading(false);
    }
  };

  const handleTMDBWSync = async () => {
    setSyncing(true);
    try {
      const { data } = await api.post('/movies/sync-tmdb');
      alert(data.message);
      fetchMovies();
    } catch (err: any) {
      alert(err.response?.data?.message || 'Failed to sync. Make sure TMDB_API_KEY is set in backend .env');
    } finally {
      setSyncing(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (window.confirm('Are you sure you want to delete this movie?')) {
      try {
        await api.delete(`/movies/${id}`);
        fetchMovies();
      } catch (err) {
        console.error(err);
      }
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 pt-28 pb-20">
      <div className="container mx-auto px-4">
        <header className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <h1 className="text-4xl font-black text-white mb-2 tracking-tighter uppercase italic">Control Center</h1>
            <p className="text-slate-400 font-medium text-lg">Manage your global movie library.</p>
          </div>
          
          <button 
             onClick={handleTMDBWSync}
             disabled={syncing}
             className="flex items-center gap-3 bg-red-600 hover:bg-red-700 text-white px-8 py-3 rounded-xl font-black uppercase tracking-widest transition shadow-lg shadow-red-600/20 disabled:bg-slate-800 disabled:text-slate-500"
          >
            {syncing ? <RefreshCw size={20} className="animate-spin" /> : <RefreshCw size={20} />}
            {syncing ? 'Syncing Library...' : 'Sync Trending from TMDB'}
          </button>
        </header>

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-12">
          {/* Upload Form */}
          <div className="xl:col-span-1">
            <div className="bg-slate-900/50 backdrop-blur-xl border border-white/5 p-8 rounded-3xl shadow-2xl">
              <div className="flex items-center gap-3 mb-8">
                <PlusCircle className="text-blue-500" />
                <h2 className="text-xl font-bold text-white">Manual Upload (Local Storage)</h2>
              </div>

              {success && (
                <div className="mb-6 flex items-center gap-2 bg-green-500/10 border border-green-500/20 p-4 rounded-xl text-green-500">
                  <CheckCircle2 size={18} />
                  <span>Movie uploaded successfully!</span>
                </div>
              )}

              <form onSubmit={handleUpload} className="space-y-6">
                <div>
                  <label className="flex items-center gap-2 text-sm font-medium text-slate-400 mb-2">
                    <Film size={14} /> Title
                  </label>
                  <input type="text" className="w-full bg-slate-800 border border-white/5 rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition" value={title} onChange={e => setTitle(e.target.value)} required />
                </div>
                <div>
                  <label className="flex items-center gap-2 text-sm font-medium text-slate-400 mb-2">
                    <FileText size={14} /> Description
                  </label>
                  <textarea className="w-full bg-slate-800 border border-white/5 rounded-xl px-4 py-3 text-white h-32 focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition resize-none" value={description} onChange={e => setDescription(e.target.value)} required />
                </div>
                <div className="grid grid-cols-1 gap-4">
                  <div className="bg-slate-800/50 border border-dashed border-white/10 rounded-2xl p-6 text-center">
                    <label className="block text-slate-400 text-sm mb-2 cursor-pointer">
                      <Upload className="mx-auto mb-2 text-blue-500" size={24} />
                      <span className="font-bold text-slate-200">Video File</span>
                      <input type="file" accept="video/*" onChange={e => setVideoFile(e.target.files?.[0] || null)} className="hidden" />
                      <p className="text-xs mt-1">{videoFile ? videoFile.name : 'Select mp4'}</p>
                    </label>
                  </div>
                  <div className="bg-slate-800/50 border border-dashed border-white/10 rounded-2xl p-6 text-center">
                    <label className="block text-slate-400 text-sm mb-2 cursor-pointer">
                      <Upload className="mx-auto mb-2 text-blue-500" size={24} />
                      <span className="font-bold text-slate-200">Thumbnail</span>
                      <input type="file" accept="image/*" onChange={e => setThumbFile(e.target.files?.[0] || null)} className="hidden" />
                      <p className="text-xs mt-1">{thumbFile ? thumbFile.name : 'Select poster'}</p>
                    </label>
                  </div>
                </div>
                <button type="submit" disabled={loading} className="w-full py-4 rounded-2xl font-bold bg-blue-600 hover:bg-blue-700 text-white shadow-xl transition disabled:bg-slate-800">
                  {loading ? 'Uploading...' : 'Publish to Native Storage'}
                </button>
              </form>
            </div>
          </div>

          {/* List Section */}
          <div className="xl:col-span-2">
            <div className="bg-slate-900/50 backdrop-blur-xl border border-white/5 rounded-3xl overflow-hidden shadow-2xl">
              <div className="p-8 border-b border-white/5 flex justify-between items-center">
                <h2 className="text-xl font-bold text-white">Movie Inventory ({movies.length})</h2>
              </div>
              <div className="divide-y divide-white/5 max-h-[800px] overflow-y-auto custom-scrollbar">
                {movies.map(movie => (
                  <div key={movie._id} className="p-6 flex items-center justify-between hover:bg-white/5 transition group">
                    <div className="flex items-center gap-6">
                      <img src={movie.thumbnailUrl} alt={movie.title} className="w-16 h-24 object-cover rounded-lg shadow-lg border border-white/5" />
                      <div>
                        <h3 className="text-lg font-bold text-white group-hover:text-blue-400 transition">{movie.title}</h3>
                        <div className="flex items-center gap-3 mt-1 text-sm">
                          <span className="text-slate-500 font-bold">{movie.releaseYear}</span>
                          <span className="w-1 h-1 bg-slate-700 rounded-full" />
                          <span className={`uppercase text-[10px] font-black tracking-widest ${movie.sourceType === 'embed' ? 'text-red-500' : 'text-blue-500'}`}>
                            {movie.sourceType === 'embed' ? 'TMDB External' : 'Native Storage'}
                          </span>
                        </div>
                      </div>
                    </div>
                    <button onClick={() => handleDelete(movie._id)} className="p-3 text-slate-500 hover:text-red-500 hover:bg-red-500/10 rounded-xl transition">
                      <Trash2 size={20} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
