
import React, { useState, useEffect, useMemo } from 'react';
import { 
  Menu, 
  Search, 
  Mic, 
  Video as VideoIcon, 
  Bell, 
  User as UserIcon,
  Play,
  Share2,
  ThumbsUp,
  ThumbsDown,
  MoreHorizontal,
  PlaySquare,
  RefreshCcw,
  Zap,
  Mic2,
  ChevronLeft,
  Music as MusicIcon,
  Edit2,
  Save,
  X as CloseIcon,
  ArrowRight
} from 'lucide-react';
import { ViewMode, Video, User, Singer, Comment } from './types';
import { NAV_ITEMS, LIBRARY_ITEMS, CATEGORIES_ITEMS, MOCK_VIDEOS, MOCK_SINGERS, MOCK_COMMENTS } from './constants';
import VideoCard from './components/VideoCard';
import ShortsFeed from './components/ShortsFeed';
import LoginScreen from './components/LoginScreen';
import CommentsSection from './components/CommentsSection';
import { geminiService } from './services/geminiService';

interface SidebarItemProps {
  icon: React.ReactNode;
  label: string;
  id: string;
  active: boolean;
}

const App: React.FC = () => {
  // Persistence: Initialize state directly from localStorage to skip login screen instantly
  const [user, setUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('yidtube_user');
    return saved ? JSON.parse(saved) : null;
  });

  const [viewMode, setViewMode] = useState<ViewMode>('home');
  const [searchQuery, setSearchQuery] = useState('');
  const [submittedSearch, setSubmittedSearch] = useState('');
  const [selectedVideo, setSelectedVideo] = useState<Video | null>(null);
  const [selectedSinger, setSelectedSinger] = useState<Singer | null>(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [recommendations, setRecommendations] = useState<string[]>([]);
  const [syncedVideos, setSyncedVideos] = useState<Video[]>([]);
  const [isSyncing, setIsSyncing] = useState(false);
  const [isMobileSearchOpen, setIsMobileSearchOpen] = useState(false);

  // Profile editing state
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [editName, setEditName] = useState(user?.name || '');
  const [editContact, setEditContact] = useState(user?.contact || '');

  const performSync = async () => {
    if (!user) return;
    setIsSyncing(true);
    const newItems = await geminiService.discoverNewJewishContent();
    if (newItems.length > 0) {
      setSyncedVideos(prev => [...newItems, ...prev].slice(0, 10));
    }
    setTimeout(() => setIsSyncing(false), 2000);
  };

  useEffect(() => {
    if (!user) return;
    performSync();
    const interval = setInterval(performSync, 120000); // Sync every 2 mins
    return () => clearInterval(interval);
  }, [user]);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 1024) setIsSidebarOpen(false);
      else setIsSidebarOpen(true);
    };
    window.addEventListener('resize', handleResize);
    handleResize();
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handleLogin = (newUser: User) => {
    setUser(newUser);
    setEditName(newUser.name);
    setEditContact(newUser.contact);
    localStorage.setItem('yidtube_user', JSON.stringify(newUser));
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('yidtube_user');
  };

  const handleSaveProfile = () => {
    if (!user) return;
    const updatedUser: User = { ...user, name: editName, contact: editContact };
    setUser(updatedUser);
    localStorage.setItem('yidtube_user', JSON.stringify(updatedUser));
    setIsEditingProfile(false);
  };

  const allVideos = useMemo(() => [...syncedVideos, ...MOCK_VIDEOS], [syncedVideos]);

  const handleSearch = async (e?: React.FormEvent, overrideQuery?: string) => {
    if (e) e.preventDefault();
    const query = overrideQuery ?? searchQuery;
    if (!query.trim()) return;

    setSubmittedSearch(query);
    setViewMode('search');
    setSelectedVideo(null);
    setSelectedSinger(null);
    setIsMobileSearchOpen(false);

    const recs = await geminiService.getSearchRecommendations(query);
    setRecommendations(recs);
  };

  const handleAddComment = (text: string) => {
    if (!selectedVideo) return;
    const newComment: Comment = {
      id: Date.now().toString(),
      userName: user?.name || 'אורח',
      text,
      date: 'כרגע',
      likes: 0
    };
    setSelectedVideo(prev => prev ? {
      ...prev,
      comments: [newComment, ...(prev.comments || [])]
    } : null);
  };

  const filteredResults = useMemo(() => {
    if (viewMode !== 'search' || !submittedSearch) return { videos: [], singers: [] };
    const q = submittedSearch.toLowerCase();
    return {
      videos: allVideos.filter(v => v.title.toLowerCase().includes(q) || v.author.toLowerCase().includes(q)),
      singers: MOCK_SINGERS.filter(s => s.name.toLowerCase().includes(q) || s.genre.toLowerCase().includes(q))
    };
  }, [viewMode, submittedSearch, allVideos]);

  if (!user) return <LoginScreen onLogin={handleLogin} />;

  const SidebarItem: React.FC<SidebarItemProps> = ({ icon, label, id, active }) => (
    <button 
      onClick={() => {
        setViewMode(id as ViewMode);
        setSelectedVideo(null);
        setSelectedSinger(null);
        setIsEditingProfile(false);
        if (window.innerWidth < 1024) setIsSidebarOpen(false);
      }}
      className={`w-full flex items-center gap-5 px-4 py-3 rounded-xl transition-colors ${
        active ? 'bg-blue-50 text-blue-700 font-bold' : 'hover:bg-gray-100 text-gray-700'
      }`}
    >
      <span className={active ? 'text-blue-600' : 'text-gray-500'}>{icon}</span>
      <span className="text-sm truncate">{label}</span>
    </button>
  );

  const renderContent = () => {
    if (viewMode === 'profile') {
      return (
        <div className="max-w-2xl mx-auto py-12 px-6 animate-in fade-in zoom-in-95 duration-300">
          <div className="bg-gray-50 rounded-3xl p-8 border border-gray-100 text-center shadow-xl">
            <div className="relative w-32 h-32 mx-auto mb-6">
              <div className="w-full h-full bg-blue-100 rounded-full flex items-center justify-center border-4 border-white shadow-md">
                <UserIcon className="w-16 h-16 text-blue-600" />
              </div>
              {!isEditingProfile && (
                <button 
                  onClick={() => setIsEditingProfile(true)}
                  className="absolute bottom-0 right-0 bg-blue-600 text-white p-2 rounded-full shadow-lg hover:bg-blue-700 transition-all border-2 border-white"
                >
                  <Edit2 size={16} />
                </button>
              )}
            </div>

            {isEditingProfile ? (
              <div className="space-y-4 animate-in slide-in-from-bottom-2">
                <div className="text-right">
                  <label className="block text-sm font-bold text-gray-700 mb-1">שם מלא</label>
                  <input 
                    type="text" 
                    value={editName}
                    onChange={(e) => setEditName(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 outline-none text-right"
                  />
                </div>
                <div className="text-right">
                  <label className="block text-sm font-bold text-gray-700 mb-1">פרטי התקשרות</label>
                  <input 
                    type="text" 
                    value={editContact}
                    onChange={(e) => setEditContact(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 outline-none text-right"
                  />
                </div>
                <div className="flex gap-3 pt-4">
                  <button 
                    onClick={handleSaveProfile}
                    className="flex-1 bg-blue-600 text-white font-bold py-3 rounded-xl flex items-center justify-center gap-2 hover:bg-blue-700 shadow-md transition-all"
                  >
                    <Save size={18} /> שמור שינויים
                  </button>
                  <button 
                    onClick={() => {
                      setIsEditingProfile(false);
                      setEditName(user.name);
                      setEditContact(user.contact);
                    }}
                    className="flex-1 bg-gray-200 text-gray-700 font-bold py-3 rounded-xl flex items-center justify-center gap-2 hover:bg-gray-300 transition-all"
                  >
                    <CloseIcon size={18} /> ביטול
                  </button>
                </div>
              </div>
            ) : (
              <>
                <h2 className="text-3xl font-black text-gray-900 mb-1">שלום, {user.name}</h2>
                <p className="text-gray-500 mb-8 font-medium">{user.contact}</p>
                
                <div className="grid grid-cols-2 gap-4 mb-8">
                  <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-50">
                    <span className="block text-3xl font-black text-blue-600">12</span>
                    <span className="text-xs text-gray-400 font-bold uppercase tracking-wider">סרטונים שנצפו</span>
                  </div>
                  <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-50">
                    <span className="block text-3xl font-black text-green-600">4</span>
                    <span className="text-xs text-gray-400 font-bold uppercase tracking-wider">מינויים פעילים</span>
                  </div>
                </div>

                <div className="space-y-3">
                  <button 
                    onClick={() => setIsEditingProfile(true)}
                    className="w-full bg-blue-50 text-blue-700 font-bold py-3 rounded-xl hover:bg-blue-100 transition-colors flex items-center justify-center gap-2"
                  >
                    <Edit2 size={18} /> ערוך פרופיל
                  </button>
                  <button 
                    onClick={handleLogout}
                    className="w-full bg-red-50 text-red-600 font-bold py-3 rounded-xl hover:bg-red-100 transition-colors"
                  >
                    התנתק מהחשבון
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      );
    }

    if (viewMode === 'search') {
      return (
        <div className="p-4 lg:p-8 animate-in fade-in slide-in-from-top-4">
          <div className="mb-8">
            <h1 className="text-2xl font-black text-gray-900">תוצאות עבור "{submittedSearch}"</h1>
            <p className="text-gray-500 font-medium">מצאנו {filteredResults.videos.length} סרטונים ו-{filteredResults.singers.length} אמנים</p>
          </div>

          {filteredResults.singers.length > 0 && (
            <div className="mb-12">
              <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
                <Mic2 className="text-blue-600" /> אמנים תואמים
              </h2>
              <div className="flex gap-6 overflow-x-auto pb-4 no-scrollbar">
                {filteredResults.singers.map(singer => (
                  <div 
                    key={singer.id} 
                    onClick={() => { setSelectedSinger(singer); setViewMode('singers'); }}
                    className="flex flex-col items-center gap-2 cursor-pointer group shrink-0"
                  >
                    <div className="w-24 h-24 rounded-full overflow-hidden border-2 border-transparent group-hover:border-blue-500 transition-all shadow-md">
                      <img src={singer.image} className="w-full h-full object-cover" />
                    </div>
                    <span className="font-bold text-sm text-center group-hover:text-blue-600">{singer.name}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {filteredResults.videos.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-4 gap-y-8">
              {filteredResults.videos.map(video => (
                <VideoCard key={video.id} video={video} onClick={setSelectedVideo} />
              ))}
            </div>
          ) : (
            <div className="text-center py-20 bg-gray-50 rounded-3xl border border-dashed border-gray-200">
              <Search size={48} className="mx-auto text-gray-300 mb-4" />
              <h3 className="text-xl font-bold text-gray-400">לא נמצאו סרטונים תואמים</h3>
              <p className="text-gray-400 mt-1">נסה מילת חיפוש אחרת או בחר באחת ההמלצות</p>
            </div>
          )}
        </div>
      );
    }

    if (viewMode === 'singers') {
      if (selectedSinger) {
        return (
          <div className="p-4 lg:p-8 animate-in fade-in slide-in-from-bottom-4">
             <button 
                onClick={() => setSelectedSinger(null)}
                className="flex items-center gap-2 text-blue-600 font-bold mb-6 hover:translate-x-1 transition-transform"
              >
                <ChevronLeft size={20} className="rotate-180" />
                חזרה לכל האמנים
             </button>
             <div className="flex flex-col lg:flex-row gap-8 items-center lg:items-start mb-12">
                <img src={selectedSinger.image} className="w-48 h-48 rounded-3xl object-cover shadow-2xl border-4 border-white" />
                <div className="text-center lg:text-right">
                  <h1 className="text-4xl font-black text-gray-900">{selectedSinger.name}</h1>
                  <p className="text-gray-500 font-medium mt-2">{selectedSinger.genre} • {selectedSinger.subscribers} מנויים</p>
                  <div className="flex gap-4 mt-6">
                    <button className="bg-blue-600 text-white px-8 py-3 rounded-full font-bold shadow-lg shadow-blue-200 hover:scale-105 transition-transform flex items-center gap-2">
                       <Play fill="white" size={16} /> נגן הכל
                    </button>
                    <button className="bg-gray-100 text-gray-700 px-8 py-3 rounded-full font-bold hover:bg-gray-200 transition-colors">עקוב</button>
                  </div>
                </div>
             </div>
             <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
                <MusicIcon className="text-blue-600" /> שירים פופולריים של {selectedSinger.name}
             </h2>
             <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {allVideos.filter(v => v.author === selectedSinger.name).map(v => (
                  <VideoCard key={v.id} video={v} onClick={setSelectedVideo} />
                ))}
             </div>
          </div>
        );
      }
      return (
        <div className="p-6 lg:p-12">
           <div className="mb-12 text-center lg:text-right">
              <h1 className="text-3xl font-black text-gray-900">מרכז המוזיקה החסידי</h1>
              <p className="text-gray-500 mt-2 font-medium">האמנים הגדולים ביותר במקום אחד, מסונן ונקי</p>
           </div>
           <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-8">
              {MOCK_SINGERS.map(singer => (
                <div 
                  key={singer.id} 
                  onClick={() => setSelectedSinger(singer)}
                  className="group cursor-pointer flex flex-col items-center"
                >
                  <div className="relative w-32 h-32 sm:w-40 sm:h-40 rounded-full overflow-hidden mb-4 border-4 border-transparent group-hover:border-blue-500 transition-all duration-300 shadow-lg">
                    <img src={singer.image} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors flex items-center justify-center">
                       <Mic2 className="text-white opacity-0 group-hover:opacity-100 scale-50 group-hover:scale-100 transition-all" size={32} />
                    </div>
                  </div>
                  <h3 className="font-bold text-lg group-hover:text-blue-600 transition-colors text-center">{singer.name}</h3>
                  <span className="text-xs text-gray-400 font-medium">{singer.subscribers} מנויים</span>
                </div>
              ))}
           </div>
        </div>
      );
    }

    if (selectedVideo) {
      return (
        <div className="p-0 lg:p-6 max-w-7xl mx-auto flex flex-col lg:flex-row gap-6">
          <div className="lg:w-2/3">
            <div className="aspect-video bg-black rounded-none lg:rounded-2xl overflow-hidden shadow-lg relative group">
              <img src={selectedVideo.thumbnail} className="w-full h-full object-cover opacity-60" />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-20 h-20 bg-blue-600 rounded-full flex items-center justify-center shadow-xl transform group-hover:scale-110 transition-transform cursor-pointer">
                  <Play className="w-10 h-10 text-white fill-white ml-1" />
                </div>
              </div>
            </div>
            <div className="mt-4 px-4 lg:px-0">
              <h1 className="text-xl font-bold leading-tight">{selectedVideo.title}</h1>
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mt-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center">
                    <span className="font-bold text-blue-700">{selectedVideo.author[0]}</span>
                  </div>
                  <div className="flex flex-col">
                    <span className="font-bold text-sm">{selectedVideo.author}</span>
                    <span className="text-xs text-gray-500">2.4M מנויים</span>
                  </div>
                  <button className="bg-blue-600 text-white px-5 py-2 rounded-full font-bold text-sm hover:bg-blue-700 mr-4">הירשם כמנוי</button>
                </div>
                <div className="flex items-center gap-2 overflow-x-auto pb-2 lg:pb-0 no-scrollbar">
                  <div className="flex bg-gray-100 rounded-full overflow-hidden shrink-0">
                    <button className="flex items-center gap-2 px-4 py-2 hover:bg-gray-200 border-l border-gray-200 transition-colors">
                      <ThumbsUp className="w-4 h-4" />
                      <span className="text-sm font-bold">12K</span>
                    </button>
                    <button className="px-4 py-2 hover:bg-gray-200 transition-colors">
                      <ThumbsDown className="w-4 h-4" />
                    </button>
                  </div>
                  <button className="flex items-center gap-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-full transition-colors shrink-0">
                    <Share2 className="w-4 h-4" />
                    <span className="text-sm font-bold">שתף</span>
                  </button>
                  <button className="p-2 bg-gray-100 hover:bg-gray-200 rounded-full transition-colors shrink-0">
                    <MoreHorizontal className="w-4 h-4" />
                  </button>
                </div>
              </div>
              <div className="mt-4 p-4 bg-gray-50 rounded-xl">
                <div className="flex gap-2 text-sm font-bold mb-1">
                  <span>{selectedVideo.views}</span>
                  <span>{selectedVideo.uploadedAt}</span>
                </div>
                <p className="text-sm leading-relaxed text-gray-800">{selectedVideo.description}</p>
              </div>

              {/* Comments Integration */}
              <CommentsSection 
                comments={selectedVideo.comments || MOCK_COMMENTS} 
                onAddComment={handleAddComment} 
              />
            </div>
          </div>
          <div className="lg:w-1/3 flex flex-col gap-4 px-4 lg:px-0 mt-8 lg:mt-0">
            <h3 className="font-bold text-gray-900">סרטונים הבאים</h3>
            {allVideos.filter(v => v.id !== selectedVideo.id).slice(0, 10).map(video => (
              <div 
                key={video.id} 
                className="flex gap-3 group cursor-pointer"
                onClick={() => { setSelectedVideo(video); window.scrollTo(0,0); }}
              >
                <div className="relative w-40 aspect-video rounded-lg overflow-hidden flex-shrink-0">
                  <img src={video.thumbnail} className="w-full h-full object-cover transition-transform group-hover:scale-105" />
                  <div className="absolute bottom-1 left-1 bg-black/80 text-[10px] px-1 rounded text-white font-bold">{video.duration}</div>
                </div>
                <div className="flex flex-col gap-1">
                  <h4 className="text-sm font-bold line-clamp-2 leading-tight group-hover:text-blue-600 transition-colors">{video.title}</h4>
                  <p className="text-xs text-gray-500 mt-1">{video.author}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      );
    }

    if (viewMode === 'shorts') return <div className="h-full pt-4"><ShortsFeed currentUser={user} /></div>;

    return (
      <>
        <div className="sticky top-0 z-30 bg-white/90 backdrop-blur-md px-4 py-3 flex gap-3 overflow-x-auto no-scrollbar border-b border-gray-100">
          {CATEGORIES_ITEMS.map(cat => (
            <button key={cat.id} className={`flex items-center gap-2 px-4 py-1.5 rounded-lg text-sm font-bold whitespace-nowrap transition-all border ${cat.id === 'all' ? 'bg-gray-900 text-white border-gray-900 shadow-sm' : 'bg-gray-100 text-gray-700 border-transparent hover:bg-gray-200'}`}>
              {cat.icon} {cat.label}
            </button>
          ))}
        </div>
        <div className="p-4 sm:p-6 lg:p-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-black flex items-center gap-2">
              <Zap className="text-blue-600" /> סרטונים אחרונים
            </h2>
            <button 
              onClick={performSync}
              className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold border transition-all ${isSyncing ? 'bg-gray-100 border-gray-200 animate-pulse' : 'bg-blue-50 border-blue-100 text-blue-700 hover:bg-blue-100'}`}
            >
              <RefreshCcw size={14} className={isSyncing ? 'animate-spin' : ''} />
              {isSyncing ? 'מסנכרן...' : 'סנכרן מיוטיוב'}
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-4 gap-y-8">
            {allVideos.map(video => (
              <VideoCard key={video.id} video={video} onClick={setSelectedVideo} />
            ))}
          </div>
        </div>
      </>
    );
  };

  return (
    <div className="flex flex-col min-h-screen bg-white text-gray-900">
      <header className="fixed top-0 left-0 right-0 h-16 bg-white/95 backdrop-blur-md flex items-center justify-between px-4 z-50 border-b border-gray-100 shadow-sm">
        <div className="flex items-center gap-4">
          <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="p-2 hover:bg-gray-100 rounded-full transition-colors"><Menu className="w-6 h-6" /></button>
          <div className="flex items-center gap-1 cursor-pointer group" onClick={() => { setViewMode('home'); setSelectedVideo(null); setSelectedSinger(null); setIsEditingProfile(false); setSubmittedSearch(''); }}>
            <div className="bg-blue-600 p-1.5 rounded-lg group-hover:scale-110 transition-transform"><VideoIcon className="w-5 h-5 text-white" /></div>
            <span className="text-xl font-black tracking-tight text-blue-700 hidden sm:inline">YidTube</span>
          </div>
        </div>

        <form onSubmit={handleSearch} className="flex-grow max-w-2xl mx-4 relative hidden sm:flex">
          <div className="flex w-full group">
            <input 
              type="text" 
              placeholder="חפש שיעורי תורה, ניגונים ועוד..." 
              value={searchQuery} 
              onChange={(e) => setSearchQuery(e.target.value)} 
              className="w-full bg-gray-50 border border-gray-200 border-l-0 rounded-r-full px-5 py-2.5 focus:outline-none focus:border-blue-500 transition-all text-sm" 
            />
            <button className="bg-gray-100 hover:bg-gray-200 border border-gray-200 rounded-l-full px-6 transition-colors">
              <Search className="w-5 h-5 text-gray-600" />
            </button>
          </div>
        </form>

        <div className="flex items-center gap-2 sm:gap-4">
          <button onClick={() => setIsMobileSearchOpen(true)} className="sm:hidden p-2 hover:bg-gray-100 rounded-full"><Search className="w-6 h-6 text-gray-600" /></button>
          <button className="p-2 hover:bg-gray-100 rounded-full relative"><Bell className="w-6 h-6" /><span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span></button>
          <button onClick={() => { setViewMode('profile'); setIsEditingProfile(false); }} className={`w-9 h-9 rounded-full flex items-center justify-center transition-all ${viewMode === 'profile' ? 'bg-blue-600' : 'bg-blue-100 hover:bg-blue-200'}`}><UserIcon className={`w-5 h-5 ${viewMode === 'profile' ? 'text-white' : 'text-blue-600'}`} /></button>
        </div>

        {isMobileSearchOpen && (
          <div className="fixed inset-0 bg-white z-[60] flex flex-col animate-in slide-in-from-top duration-200">
            <div className="h-16 border-b border-gray-100 flex items-center px-4 gap-4">
              <button onClick={() => setIsMobileSearchOpen(false)}><ArrowRight className="w-6 h-6 text-gray-600" /></button>
              <form onSubmit={handleSearch} className="flex-grow flex items-center bg-gray-100 rounded-full px-4 py-2">
                <input autoFocus type="text" placeholder="חיפוש..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="bg-transparent w-full outline-none text-right" />
                <button type="submit"><Search className="w-5 h-5 text-gray-400" /></button>
              </form>
            </div>
          </div>
        )}
      </header>

      <div className="flex flex-1 pt-16 h-[calc(100vh)] overflow-hidden">
        <aside className={`fixed lg:static inset-y-0 right-0 z-40 w-64 bg-white border-l border-gray-100 transition-transform duration-300 lg:translate-x-0 overflow-y-auto ${isSidebarOpen ? 'translate-x-0' : 'translate-x-full'}`}>
          <div className="flex flex-col gap-1 p-2">
            {NAV_ITEMS.map(item => (
              <SidebarItem key={item.id} icon={item.icon} label={item.label} id={item.id} active={viewMode === item.id} />
            ))}
            <div className="h-px bg-gray-100 my-2 mx-4" />
            {LIBRARY_ITEMS.map(item => (
              <SidebarItem key={item.id} icon={item.icon} label={item.label} id={item.id} active={viewMode === item.id} />
            ))}
          </div>
        </aside>

        <main className="flex-grow bg-white overflow-y-auto overflow-x-hidden relative scroll-smooth pb-20 lg:pb-0">
          {renderContent()}
        </main>
      </div>

      <nav className="lg:hidden fixed bottom-0 left-0 right-0 h-16 bg-white border-t border-gray-100 flex items-center justify-around z-50">
        {NAV_ITEMS.map(item => (
          <button key={item.id} onClick={() => { setViewMode(item.id as ViewMode); setSelectedVideo(null); setSelectedSinger(null); setIsEditingProfile(false); }} className={`flex flex-col items-center gap-1 ${viewMode === item.id ? 'text-blue-600' : 'text-gray-400'}`}>
            {item.icon} <span className="text-[10px] font-bold">{item.label}</span>
          </button>
        ))}
        <button onClick={() => { setViewMode('profile'); setSelectedVideo(null); setIsEditingProfile(false); }} className={`flex flex-col items-center gap-1 ${viewMode === 'profile' ? 'text-blue-600' : 'text-gray-400'}`}>
          <UserIcon className="w-5 h-5" /> <span className="text-[10px] font-bold">אזור אישי</span>
        </button>
      </nav>
    </div>
  );
};

export default App;
