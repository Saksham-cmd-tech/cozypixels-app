import { useState, useEffect, useRef, useMemo } from 'react';
import { 
  Heart, 
  Download, 
  Copy, 
  ExternalLink, 
  FolderPlus, 
  Search, 
  Palette, 
  X, 
  Plus, 
  Check, 
  Grid,
  Info,
  SlidersHorizontal,
  ChevronDown,
  Cat,
  Snowflake,
  Moon,
  Coffee,
  ArrowLeft
} from 'lucide-react';
import wallpapersData from './wallpapers.json';
import mascotImage from './assets/SleepyCatHey.png';

const GITHUB_RAW_BASE = 'https://raw.githubusercontent.com/SleepyCatHey/CozyPixels/main/';

const THEME_PALETTES = {
  Catppuccin: [
    { name: 'Rosewater', hex: '#f5e0dc' },
    { name: 'Flamingo', hex: '#f2cdcd' },
    { name: 'Pink', hex: '#f5c2e7' },
    { name: 'Mauve', hex: '#cba6f7' },
    { name: 'Red', hex: '#f38ba8' },
    { name: 'Peach', hex: '#fab387' },
    { name: 'Yellow', hex: '#f9e2af' },
    { name: 'Green', hex: '#a6e3a1' },
    { name: 'Teal', hex: '#94e2d5' },
    { name: 'Blue', hex: '#89b4fa' },
    { name: 'Lavender', hex: '#b4befe' },
    { name: 'Base', hex: '#1e1e2e' }
  ],
  Nord: [
    { name: 'Nord Frost', hex: '#88c0d0' },
    { name: 'Nord Ice', hex: '#8fbcbb' },
    { name: 'Nord Blue', hex: '#81a1c1' },
    { name: 'Nord Aurora Red', hex: '#bf616a' },
    { name: 'Nord Aurora Orange', hex: '#d08770' },
    { name: 'Nord Aurora Yellow', hex: '#ebcb8b' },
    { name: 'Nord Aurora Green', hex: '#a3be8c' },
    { name: 'Nord Aurora Purple', hex: '#b48ead' },
    { name: 'Nord Night Black', hex: '#2e3440' },
    { name: 'Nord Night White', hex: '#d8dee9' }
  ],
  'One Dark': [
    { name: 'OD Blue', hex: '#61afef' },
    { name: 'OD Purple', hex: '#c678dd' },
    { name: 'OD Green', hex: '#98c379' },
    { name: 'OD Red', hex: '#e06c75' },
    { name: 'OD Yellow', hex: '#e5c07b' },
    { name: 'OD Cyan', hex: '#56b6c2' },
    { name: 'OD Gray', hex: '#abb2bf' },
    { name: 'OD Dark', hex: '#282c34' }
  ]
};

function PinCard({ 
  wp, 
  onSelect, 
  isSaved, 
  showBoardSelect, 
  onShowBoardSelectToggle, 
  boards, 
  onTogglePinSave, 
  GITHUB_RAW_BASE, 
  handleCopy,
  onDownload,
  isSavedPage = false,
  activeBoardName = ''
}) {
  const [imageLoaded, setImageLoaded] = useState(false);

  const heightClass = useMemo(() => {
    let hash = 0;
    const path = wp.path;
    for (let i = 0; i < path.length; i++) {
      hash = path.charCodeAt(i) + ((hash << 5) - hash);
    }
    const heights = ['h-48', 'h-64', 'h-72', 'h-80', 'h-56', 'h-60'];
    const idx = Math.abs(hash) % heights.length;
    return heights[idx];
  }, [wp.path]);

  return (
    <div 
      onClick={() => onSelect(wp)}
      className="pins-masonry-item mb-4 group relative overflow-hidden rounded-2xl bg-bg-card border border-border-custom cursor-pointer pin-card-transition"
    >
      {}
      <div className="relative overflow-hidden w-full bg-bg-hover/50">
        {}
        {!imageLoaded && (
          <div className={`w-full ${heightClass} animate-pulse bg-bg-hover flex flex-col justify-between p-3`}>
            {}
            <div className="flex justify-end">
              <div className="w-12 h-6 rounded-full bg-border-custom/60" />
            </div>
            {}
            <div className="flex justify-between items-center mt-auto">
              <div className="w-8 h-8 rounded-full bg-border-custom/60" />
              <div className="w-8 h-8 rounded-full bg-border-custom/60" />
            </div>
          </div>
        )}
        
        <img 
          src={`${GITHUB_RAW_BASE}${wp.path}`} 
          alt={wp.title}
          loading="lazy"
          onLoad={() => setImageLoaded(true)}
          className={`w-full h-auto object-cover block transition-all duration-500 ease-out group-hover:scale-105 ${imageLoaded ? 'opacity-100' : 'opacity-0 h-0 absolute'}`}
        />
        
        {}
        {imageLoaded && (
          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex flex-col justify-between p-3 z-10">
            {}
            <div className="flex justify-end relative" onClick={e => e.stopPropagation()}>
              {isSavedPage ? (
                <button 
                  onClick={() => onTogglePinSave(wp.path, activeBoardName)}
                  className="px-3 py-1.5 bg-accent-red hover:bg-accent-red-hover text-white rounded-full text-xs font-bold flex items-center gap-1 shadow-lg shadow-black/20 transition-all active:scale-95"
                >
                  Remove
                </button>
              ) : (
                <>
                  <button
                    onClick={() => onShowBoardSelectToggle(wp.path)}
                    className="px-3 py-2 bg-accent-red hover:bg-accent-red-hover text-white rounded-full text-xs font-bold flex items-center gap-1.5 shadow-lg shadow-black/20 transition-all active:scale-95"
                  >
                    <Heart className={`w-3.5 h-3.5 ${isSaved ? 'fill-current' : ''}`} />
                    Save
                  </button>

                  {}
                  {showBoardSelect === wp.path && (
                    <div className="absolute top-9 right-0 w-48 bg-bg-card border border-border-custom rounded-xl shadow-2xl p-2 z-20 animate-in fade-in slide-in-from-top-2 duration-100 text-text-main text-left">
                      <p className="text-[10px] font-bold text-text-muted px-2.5 py-1.5 uppercase tracking-wider">Select Board</p>
                      <div className="max-h-36 overflow-y-auto">
                        {Object.keys(boards).map(boardName => {
                          const inThisBoard = boards[boardName].includes(wp.path);
                          return (
                            <button
                              key={boardName}
                              onClick={() => onTogglePinSave(wp.path, boardName)}
                              className="w-full text-left px-2.5 py-2 hover:bg-bg-hover rounded-lg text-xs font-semibold flex items-center justify-between transition-colors"
                            >
                              <span className="truncate">{boardName}</span>
                              {inThisBoard && <Check className="w-3.5 h-3.5 text-accent" />}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </>
              )}
            </div>

            {}
            <div className="flex justify-between items-center gap-2" onClick={e => e.stopPropagation()}>
              <button 
                onClick={() => handleCopy(`${GITHUB_RAW_BASE}${wp.path}`, 'image link')}
                title="Copy image URL"
                className="w-8 h-8 rounded-full bg-white/90 hover:bg-white text-gray-800 flex items-center justify-center transition-all hover:scale-105 active:scale-95 shadow-md"
              >
                <Copy className="w-4 h-4" />
              </button>
              
              <button 
                onClick={() => onDownload(`${GITHUB_RAW_BASE}${wp.path}`, wp.filename)}
                title="Download image"
                className="w-8 h-8 rounded-full bg-white/90 hover:bg-white text-gray-800 flex items-center justify-center transition-all hover:scale-105 active:scale-95 shadow-md"
              >
                <Download className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </div>

      {}
      <div className="p-3">
        <h3 className="text-xs font-bold truncate tracking-tight">{wp.title}</h3>
        <div className="flex items-center justify-between mt-1 text-[10px] text-text-muted font-semibold">
          <span>{wp.category}</span>
          <span className="px-1.5 py-0.5 rounded bg-bg-hover/80 text-[9px] uppercase border border-border-custom/50">{wp.theme}</span>
        </div>
      </div>
    </div>
  );
}

function App() {
  
  const [uiTheme, setUiTheme] = useState(() => {
    return localStorage.getItem('cozypixels-ui-theme') || 'catppuccin';
  });
  const [activeTab, setActiveTab] = useState('browse'); 
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTheme, setSelectedTheme] = useState('All'); 
  const [selectedCategory, setSelectedCategory] = useState('All'); 
  const [renderedCount, setRenderedCount] = useState(30);

  const [boards, setBoards] = useState(() => {
    const saved = localStorage.getItem('cozypixels-boards');
    return saved ? JSON.parse(saved) : { 'Quick Saves': [] };
  });
  const [activeBoardName, setActiveBoardName] = useState(null); 
  const [newBoardName, setNewBoardName] = useState('');
  const [isCreatingBoard, setIsCreatingBoard] = useState(false);
  const [showBoardSelectForPin, setShowBoardSelectForPin] = useState(null); 

  const [selectedPin, setSelectedPin] = useState(null); 
  const [modalImageLoaded, setModalImageLoaded] = useState(false);

  useEffect(() => {
    setModalImageLoaded(false);
  }, [selectedPin]);

  const [copiedText, setCopiedText] = useState(null); 
  
  const [isCreatorOpen, setIsCreatorOpen] = useState(false);
  const creatorWidgetRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(event) {
      if (creatorWidgetRef.current && !creatorWidgetRef.current.contains(event.target)) {
        setIsCreatorOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("touchstart", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("touchstart", handleClickOutside);
    };
  }, []);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const themeParam = params.get('theme');
    const tabParam = params.get('tab');
    const pinParam = params.get('pin');
    const creatorParam = params.get('creator');

    if (themeParam && ['catppuccin', 'nord', 'onedark', 'latte'].includes(themeParam.toLowerCase())) {
      setUiTheme(themeParam.toLowerCase());
    }
    if (tabParam && ['browse', 'saved', 'about'].includes(tabParam.toLowerCase())) {
      setActiveTab(tabParam.toLowerCase());
    }
    if (pinParam) {
      const found = wallpapersData.find(
        w => w.title.toLowerCase() === pinParam.toLowerCase() ||
             w.filename.toLowerCase() === pinParam.toLowerCase() ||
             w.path.toLowerCase().includes(pinParam.toLowerCase())
      );
      if (found) {
        setSelectedPin(found);
      }
    }
    if (creatorParam === 'true') {
      setIsCreatorOpen(true);
    }
  }, []);

  const observerRef = useRef(null);

  useEffect(() => {
    document.documentElement.className = `theme-${uiTheme}`;
    localStorage.setItem('cozypixels-ui-theme', uiTheme);
  }, [uiTheme]);

  useEffect(() => {
    localStorage.setItem('cozypixels-boards', JSON.stringify(boards));
  }, [boards]);

  const categoriesList = useMemo(() => {
    const list = new Set();
    wallpapersData.forEach(wp => {
      if (wp.category) list.add(wp.category);
    });
    return ['All', ...Array.from(list).sort()];
  }, []);

  const filteredWallpapers = useMemo(() => {
    let result = wallpapersData;

    if (selectedTheme !== 'All') {
      result = result.filter(wp => wp.theme === selectedTheme);
    }

    if (selectedCategory !== 'All') {
      result = result.filter(wp => wp.category === selectedCategory);
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(wp => 
        wp.title.toLowerCase().includes(q) || 
        wp.category.toLowerCase().includes(q) || 
        wp.theme.toLowerCase().includes(q) ||
        wp.filename.toLowerCase().includes(q)
      );
    }

    return result;
  }, [selectedTheme, selectedCategory, searchQuery]);

  useEffect(() => {
    setRenderedCount(30);
  }, [selectedTheme, selectedCategory, searchQuery]);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      const first = entries[0];
      if (first.isIntersecting) {
        setRenderedCount((prev) => Math.min(prev + 30, filteredWallpapers.length));
      }
    }, { threshold: 0.1 });

    if (observerRef.current) {
      observer.observe(observerRef.current);
    }

    return () => {
      if (observerRef.current) {
        observer.unobserve(observerRef.current);
      }
    };
  }, [filteredWallpapers.length, renderedCount]);

  const handleCopy = (text, label) => {
    navigator.clipboard.writeText(text);
    setCopiedText(label);
    setTimeout(() => setCopiedText(null), 2000);
  };

  const handleDownload = async (url, filename) => {
    try {
      setCopiedText('download starting...');
      const response = await fetch(url);
      const blob = await response.blob();
      const blobUrl = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = blobUrl;
      link.download = filename;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(blobUrl);
      setCopiedText('wallpaper downloaded');
      setTimeout(() => setCopiedText(null), 2000);
    } catch (error) {
      console.error('Download failed, opening in new tab:', error);
      window.open(url, '_blank');
    }
  };

  const handleCreateBoard = (e) => {
    e.preventDefault();
    if (!newBoardName.trim()) return;
    const name = newBoardName.trim();
    if (!boards[name]) {
      setBoards(prev => ({
        ...prev,
        [name]: []
      }));
    }
    setNewBoardName('');
    setIsCreatingBoard(false);
  };

  const togglePinSave = (pinPath, boardName = 'Quick Saves') => {
    setBoards(prev => {
      const isSaved = prev[boardName]?.includes(pinPath);
      const updatedBoard = isSaved 
        ? prev[boardName].filter(path => path !== pinPath)
        : [...(prev[boardName] || []), pinPath];

      return {
        ...prev,
        [boardName]: updatedBoard
      };
    });
    setShowBoardSelectForPin(null);
  };

  const isSavedInAnyBoard = (pinPath) => {
    return Object.values(boards).some(boardList => boardList.includes(pinPath));
  };

  const getBoardsForPin = (pinPath) => {
    return Object.keys(boards).filter(boardName => boards[boardName].includes(pinPath));
  };

  const recommendedWallpapers = useMemo(() => {
    if (!selectedPin) return [];
    
    return wallpapersData
      .filter(wp => wp.path !== selectedPin.path && (wp.category === selectedPin.category || wp.theme === selectedPin.theme))
      .sort(() => 0.5 - Math.random()) 
      .slice(0, 6);
  }, [selectedPin]);

  return (
    <div className="min-h-screen bg-bg-main text-text-main flex flex-col antialiased">
      {}
      {copiedText && (
        <div className="fixed bottom-6 right-6 glass border border-border-custom px-4 py-3 rounded-xl shadow-2xl flex items-center gap-2 z-50 animate-bounce">
          <Check className="w-5 h-5 text-accent" />
          <span className="text-sm font-semibold">Copied {copiedText}!</span>
        </div>
      )}

      {}
      <header className="sticky top-0 z-40 glass border-b border-border-custom px-4 md:px-8 py-3.5 flex flex-col xl:flex-row items-center justify-between gap-4">
        {}
        <div className="flex flex-col md:flex-row items-center gap-4.5 w-full xl:w-auto">
          {}
          <div className="flex items-center gap-3 cursor-pointer shrink-0 w-full md:w-auto justify-center md:justify-start" onClick={() => { setActiveTab('browse'); setActiveBoardName(null); }}>
            <div className="w-10 h-10 rounded-xl bg-accent flex items-center justify-center text-white shadow-lg shadow-accent/20">
              <Palette className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-xl font-extrabold tracking-tight m-0 leading-none">CozyPixels</h1>
              <p className="text-[10px] text-text-muted mt-0.5 font-medium tracking-wider uppercase">Wallpaper Hub</p>
            </div>
          </div>

          {}
          <div className="flex items-center bg-bg-hover/60 border border-border-custom p-1 rounded-full shrink-0 w-full md:w-auto justify-between md:justify-start">
            <button 
              onClick={() => { setActiveTab('browse'); setActiveBoardName(null); }}
              className={`flex-1 md:flex-initial px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all flex items-center justify-center gap-1.5 whitespace-nowrap ${activeTab === 'browse' ? 'bg-accent text-white shadow-md' : 'text-text-muted hover:text-text-main'}`}
            >
              <Grid className="w-4 h-4 shrink-0" />
              <span>Browse</span>
            </button>
            <button 
              onClick={() => { setActiveTab('boards'); }}
              className={`flex-1 md:flex-initial px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all flex items-center justify-center gap-1.5 whitespace-nowrap ${activeTab === 'boards' ? 'bg-accent text-white shadow-md' : 'text-text-muted hover:text-text-main'}`}
            >
              <Heart className="w-4 h-4 shrink-0" />
              <span>Saved Boards</span>
            </button>
            <button 
              onClick={() => { setActiveTab('about'); }}
              className={`flex-1 md:flex-initial px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all flex items-center justify-center gap-1.5 whitespace-nowrap ${activeTab === 'about' ? 'bg-accent text-white shadow-md' : 'text-text-muted hover:text-text-main'}`}
            >
              <Info className="w-4 h-4 shrink-0" />
              <span>About</span>
            </button>
          </div>
        </div>

        {}
        <div className="flex flex-col md:flex-row items-center gap-4 w-full xl:w-auto xl:justify-end">
          {}
          <div className="relative w-full md:w-64 lg:w-72 xl:w-80 shrink-0">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-text-muted" />
            <input 
              type="text" 
              placeholder="Search wallpapers, tags..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-bg-card border border-border-custom rounded-full pl-10 pr-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-accent/40 focus:border-accent transition-all"
            />
            {searchQuery && (
              <button 
                onClick={() => setSearchQuery('')}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-text-muted hover:text-text-main"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {}
          <div className="flex items-center gap-2.5 w-full md:w-auto justify-center md:justify-start">
            <span className="text-xs font-semibold text-text-muted uppercase tracking-wider hidden lg:inline shrink-0">UI:</span>
            <div className="flex items-center bg-bg-hover/80 border border-border-custom p-1 rounded-full w-full md:w-auto justify-between md:justify-start">
              <button 
                onClick={() => setUiTheme('catppuccin')} 
                className={`flex-1 md:flex-initial px-3 py-1.5 rounded-full text-xs font-bold transition-all flex items-center justify-center gap-1.5 whitespace-nowrap ${uiTheme === 'catppuccin' ? 'bg-[#cba6f7] text-[#11111b] shadow-sm' : 'text-text-muted hover:text-text-main'}`}
                title="Catppuccin Mocha"
              >
                <Cat className="w-3.5 h-3.5 shrink-0" />
                <span className="hidden sm:inline md:hidden lg:inline">Mocha</span>
              </button>
              <button 
                onClick={() => setUiTheme('nord')} 
                className={`flex-1 md:flex-initial px-3 py-1.5 rounded-full text-xs font-bold transition-all flex items-center justify-center gap-1.5 whitespace-nowrap ${uiTheme === 'nord' ? 'bg-[#88c0d0] text-[#2e3440] shadow-sm' : 'text-text-muted hover:text-text-main'}`}
                title="Nord Arctic"
              >
                <Snowflake className="w-3.5 h-3.5 shrink-0" />
                <span className="hidden sm:inline md:hidden lg:inline">Nord</span>
              </button>
              <button 
                onClick={() => setUiTheme('onedark')} 
                className={`flex-1 md:flex-initial px-3 py-1.5 rounded-full text-xs font-bold transition-all flex items-center justify-center gap-1.5 whitespace-nowrap ${uiTheme === 'onedark' ? 'bg-[#61afef] text-[#282c34] shadow-sm' : 'text-text-muted hover:text-text-main'}`}
                title="One Dark"
              >
                <Moon className="w-3.5 h-3.5 shrink-0" />
                <span className="hidden sm:inline md:hidden lg:inline">One Dark</span>
              </button>
              <button 
                onClick={() => setUiTheme('latte')} 
                className={`flex-1 md:flex-initial px-3 py-1.5 rounded-full text-xs font-bold transition-all flex items-center justify-center gap-1.5 whitespace-nowrap ${uiTheme === 'latte' ? 'bg-[#d48c70] text-white shadow-sm' : 'text-text-muted hover:text-text-main'}`}
                title="Cozy Latte"
              >
                <Coffee className="w-3.5 h-3.5 shrink-0" />
                <span className="hidden sm:inline md:hidden lg:inline">Latte</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {}
      <main className="flex-1 max-w-[1600px] w-full mx-auto px-4 md:px-8 py-6 flex flex-col gap-6">
        
        {}
        {activeTab === 'browse' && (
          <>
            {}
            <div className="flex flex-col gap-4 border-b border-border-custom/50 pb-5 animate-in fade-in slide-in-from-top-1 duration-200">
              {}
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none flex-1">
                  <span className="text-xs font-bold text-text-muted uppercase tracking-wider flex items-center gap-1.5 whitespace-nowrap mr-2">
                    <SlidersHorizontal className="w-4 h-4" />
                    Themes:
                  </span>
                  <div className="flex items-center bg-bg-hover/60 border border-border-custom p-0.5 rounded-full">
                    {['All', 'Catppuccin', 'Nord', 'One Dark'].map(theme => (
                      <button
                        key={theme}
                        onClick={() => setSelectedTheme(theme)}
                        className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all ${
                          selectedTheme === theme 
                            ? 'bg-accent text-white shadow-sm' 
                            : 'text-text-muted hover:text-text-main'
                        }`}
                      >
                        {theme}
                      </button>
                    ))}
                  </div>
                </div>

                {}
                {(selectedTheme !== 'All' || selectedCategory !== 'All' || searchQuery.trim()) && (
                  <button
                    onClick={() => {
                      setSelectedTheme('All');
                      setSelectedCategory('All');
                      setSearchQuery('');
                    }}
                    className="text-xs font-extrabold text-accent-red hover:text-accent-red-hover transition-colors px-3.5 py-2 bg-bg-hover/80 hover:bg-border-custom border border-border-custom rounded-full whitespace-nowrap self-start sm:self-auto active:scale-95"
                  >
                    Clear Filters
                  </button>
                )}
              </div>

              {}
              <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
                <span className="text-xs font-bold text-text-muted uppercase tracking-wider flex items-center gap-1.5 whitespace-nowrap mr-2">
                  <Grid className="w-4 h-4 text-text-muted" />
                  Categories:
                </span>
                <div className="flex items-center gap-2">
                  {categoriesList.map(cat => (
                    <button
                      key={cat}
                      onClick={() => setSelectedCategory(cat)}
                      className={`px-4 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all border ${
                        selectedCategory === cat 
                          ? 'bg-accent text-white border-accent shadow-sm' 
                          : 'bg-bg-card text-text-main border-border-custom hover:bg-bg-hover'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {}
            {filteredWallpapers.length > 0 ? (
              <div className="pins-masonry columns-1 sm:columns-2 md:columns-3 lg:columns-4 xl:columns-5 gap-4">
                {filteredWallpapers.slice(0, renderedCount).map((wp, index) => (
                  <PinCard
                    key={wp.path + index}
                    wp={wp}
                    onSelect={setSelectedPin}
                    isSaved={isSavedInAnyBoard(wp.path)}
                    showBoardSelect={showBoardSelectForPin}
                    onShowBoardSelectToggle={(path) => setShowBoardSelectForPin(prev => prev === path ? null : path)}
                    boards={boards}
                    onTogglePinSave={togglePinSave}
                    GITHUB_RAW_BASE={GITHUB_RAW_BASE}
                    handleCopy={handleCopy}
                    onDownload={handleDownload}
                  />
                ))}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center py-20 text-center">
                <Info className="w-12 h-12 text-text-muted mb-4" />
                <h3 className="text-lg font-bold">No wallpapers match your filters</h3>
                <p className="text-sm text-text-muted mt-1 max-w-sm">Try tweaking your search terms, changing the category, or switching palette filters.</p>
                <button 
                  onClick={() => { setSelectedTheme('All'); setSelectedCategory('All'); setSearchQuery(''); }}
                  className="mt-6 px-5 py-2.5 bg-accent hover:bg-accent-hover text-white text-sm font-semibold rounded-full shadow-lg transition-all"
                >
                  Reset All Filters
                </button>
              </div>
            )}

            {}
            {filteredWallpapers.length > renderedCount && (
              <div ref={observerRef} className="h-10 flex items-center justify-center my-6">
                <div className="w-6 h-6 border-2 border-accent border-t-transparent rounded-full animate-spin"></div>
              </div>
            )}
          </>
        )}

        {}
        {activeTab === 'boards' && (
          <div className="flex flex-col gap-6">
            
            {}
            {activeBoardName ? (
              <div className="flex flex-col gap-6">
                <div className="flex items-center gap-3">
                  <button 
                    onClick={() => setActiveBoardName(null)}
                    className="px-4 py-2 rounded-full border border-border-custom bg-bg-card hover:bg-bg-hover text-xs font-bold transition-all flex items-center gap-1.5"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    Back to Boards
                  </button>
                  <div>
                    <h2 className="text-2xl font-black m-0">{activeBoardName}</h2>
                    <p className="text-xs text-text-muted">{boards[activeBoardName].length} saved items</p>
                  </div>
                </div>

                {boards[activeBoardName].length > 0 ? (
                  <div className="pins-masonry columns-1 sm:columns-2 md:columns-3 lg:columns-4 xl:columns-5 gap-4">
                    {wallpapersData
                      .filter(wp => boards[activeBoardName].includes(wp.path))
                      .map((wp, index) => (
                        <PinCard
                          key={wp.path + index}
                          wp={wp}
                          onSelect={setSelectedPin}
                          isSaved={true}
                          showBoardSelect={null}
                          onShowBoardSelectToggle={() => {}}
                          boards={boards}
                          onTogglePinSave={togglePinSave}
                          GITHUB_RAW_BASE={GITHUB_RAW_BASE}
                          handleCopy={handleCopy}
                          onDownload={handleDownload}
                          isSavedPage={true}
                          activeBoardName={activeBoardName}
                        />
                      ))}
                  </div>
                ) : (
                  <div className="text-center py-20">
                    <Info className="w-12 h-12 text-text-muted mx-auto mb-4" />
                    <h3 className="text-lg font-bold">This board is empty</h3>
                    <p className="text-sm text-text-muted mt-1">Go back to Browse and start pinning wallpapers to this board.</p>
                  </div>
                )}
              </div>
            ) : (
              
              <div className="flex flex-col gap-6">
                
                {}
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-2xl font-black m-0">My Custom Boards</h2>
                    <p className="text-xs text-text-muted">Organize wallpapers into custom boards</p>
                  </div>
                  
                  {}
                  {!isCreatingBoard ? (
                    <button 
                      onClick={() => setIsCreatingBoard(true)}
                      className="px-4.5 py-2.5 bg-accent hover:bg-accent-hover text-white rounded-full text-xs font-bold flex items-center gap-1.5 shadow-lg shadow-accent/20 transition-all active:scale-95"
                    >
                      <Plus className="w-4 h-4" />
                      Create Board
                    </button>
                  ) : (
                    <form onSubmit={handleCreateBoard} className="flex items-center gap-2 animate-in fade-in slide-in-from-right-4 duration-150">
                      <input 
                        type="text" 
                        placeholder="Board name..." 
                        value={newBoardName}
                        onChange={(e) => setNewBoardName(e.target.value)}
                        required
                        className="bg-bg-card border border-border-custom rounded-full px-4 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-accent/40"
                      />
                      <button 
                        type="submit" 
                        className="px-4 py-2 bg-accent hover:bg-accent-hover text-white rounded-full text-xs font-bold transition-all"
                      >
                        Add
                      </button>
                      <button 
                        type="button" 
                        onClick={() => setIsCreatingBoard(false)}
                        className="p-2 bg-bg-hover hover:bg-border-custom rounded-full text-text-main transition-colors"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </form>
                  )}
                </div>

                {}
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                  {Object.keys(boards).map((boardName) => {
                    const boardItems = boards[boardName];
                    const firstThree = boardItems.slice(0, 3);
                    
                    return (
                      <div 
                        key={boardName}
                        onClick={() => setActiveBoardName(boardName)}
                        className="bg-bg-card border border-border-custom rounded-2xl overflow-hidden shadow-sm hover:shadow-xl hover:border-accent/30 transition-all duration-300 cursor-pointer flex flex-col h-64 group"
                      >
                        {}
                        <div className="flex-1 bg-bg-hover flex gap-1 p-2">
                          {boardItems.length > 0 ? (
                            <>
                              {}
                              <div className="flex-1 rounded-l-xl overflow-hidden bg-black/5">
                                <img src={boardItems[0]} alt="Board preview" className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-500" />
                              </div>
                              {}
                              {boardItems.length > 1 && (
                                <div className="w-1/3 flex flex-col gap-1">
                                  <div className="flex-1 rounded-tr-xl overflow-hidden bg-black/5">
                                    <img src={boardItems[1]} alt="Board preview" className="w-full h-full object-cover" />
                                  </div>
                                  {boardItems.length > 2 ? (
                                    <div className="flex-1 rounded-br-xl overflow-hidden bg-black/5">
                                      <img src={boardItems[2]} alt="Board preview" className="w-full h-full object-cover" />
                                    </div>
                                  ) : (
                                    <div className="flex-1 rounded-br-xl bg-border-custom/50 flex items-center justify-center">
                                      <Grid className="w-4 h-4 text-text-muted" />
                                    </div>
                                  )}
                                </div>
                              )}
                            </>
                          ) : (
                            
                            <div className="flex-1 flex flex-col items-center justify-center text-text-muted">
                              <Grid className="w-10 h-10 stroke-1 mb-2 opacity-50" />
                              <span className="text-xs font-semibold">No wallpapers saved yet</span>
                            </div>
                          )}
                        </div>

                        {}
                        <div className="p-4 border-t border-border-custom flex items-center justify-between">
                          <div>
                            <h3 className="font-extrabold text-sm truncate group-hover:text-accent transition-colors">{boardName}</h3>
                            <p className="text-[10px] text-text-muted font-bold uppercase mt-0.5 tracking-wider">{boardItems.length} wallpapers</p>
                          </div>
                          <ChevronDown className="w-4 h-4 text-text-muted -rotate-90 group-hover:translate-x-1 transition-transform" />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        )}

        {}
        {activeTab === 'about' && (
          <div className="max-w-4xl mx-auto w-full flex flex-col gap-10 py-6 animate-in fade-in slide-in-from-bottom-3 duration-300">
            {}
            <div className="text-center flex flex-col items-center gap-4">
              <div className="w-16 h-16 rounded-2xl bg-accent flex items-center justify-center text-white shadow-xl shadow-accent/20 mb-2">
                <Palette className="w-9 h-9" />
              </div>
              <h2 className="text-3xl md:text-4xl font-black tracking-tight m-0 text-text-main">About CozyPixels</h2>
              <p className="text-sm md:text-base text-text-muted max-w-xl leading-relaxed m-0 font-medium">
                Welcome to CozyPixels, your ultimate aesthetic portal to browse and discover high-quality pixel art wallpapers curated for cozy workspace setups.
              </p>
            </div>

            {}
            <div className="bg-bg-card border border-border-custom rounded-3xl p-6 md:p-8 flex flex-col md:flex-row gap-6 items-center shadow-sm hover:shadow-md transition-shadow">
              <div className="w-28 h-28 rounded-2xl overflow-hidden border-2 border-accent/30 bg-bg-hover shrink-0 flex items-center justify-center relative group">
                <img 
                  src={mascotImage} 
                  alt="SleepyCatHey Mascot" 
                  className="w-24 h-24 object-contain transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              
              <div className="flex-1 flex flex-col gap-3 text-center md:text-left">
                <div>
                  <h3 className="text-xl font-extrabold m-0 text-text-main">SleepyCatHey</h3>
                  <p className="text-xs text-accent font-bold uppercase tracking-widest mt-1">Creator & YouTuber</p>
                </div>
                <p className="text-xs md:text-sm text-text-muted leading-relaxed m-0 font-medium">
                  SleepyCatHey is a YouTuber and content creator dedicated to faceless tech, keyboard customization, desktop vlogs, and coding tutorials. All the 930+ gorgeous pixel art wallpapers in Catppuccin, Nord, and One Dark themes are sourced directly from his official repositories.
                </p>
                <div className="flex flex-wrap items-center justify-center md:justify-start gap-2.5 mt-1">
                  <a 
                    href="https://youtube.com/@SleepyCatHey" 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="px-4 py-2 bg-[#ff0000] hover:bg-[#cc0000] text-white rounded-xl text-xs font-bold flex items-center gap-1.5 transition-colors shadow-md shadow-red-500/10 active:scale-95"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    Subscribe on YouTube
                  </a>
                  <a 
                    href="https://github.com/SleepyCatHey/CozyPixels" 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="px-4 py-2 bg-bg-hover hover:bg-border-custom border border-border-custom text-text-main rounded-xl text-xs font-bold flex items-center gap-1.5 transition-colors active:scale-95"
                  >
                    <ExternalLink className="w-3.5 h-3.5 text-text-muted" />
                    GitHub Repository
                  </a>
                </div>
              </div>
            </div>

            {}
            <div className="flex flex-col gap-5">
              <h3 className="text-lg font-bold text-text-main m-0 border-b border-border-custom/50 pb-2">Key Features</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="bg-bg-card border border-border-custom rounded-2xl p-5 flex flex-col gap-2 hover:border-accent/40 transition-colors">
                  <span className="text-accent font-bold text-sm">01. Dynamic Theme Shifting</span>
                  <p className="text-xs text-text-muted leading-relaxed m-0 font-medium">
                    The entire web interface changes color matching the wallpaper palettes. Seamlessly swap between Mocha, Nord, One Dark, and Latte mode.
                  </p>
                </div>
                <div className="bg-bg-card border border-border-custom rounded-2xl p-5 flex flex-col gap-2 hover:border-accent/40 transition-colors">
                  <span className="text-accent font-bold text-sm">02. CSS Columns Masonry</span>
                  <p className="text-xs text-text-muted leading-relaxed m-0 font-medium">
                    Enjoy high-performance CSS column layouts with random placeholder skeletons to completely prevent visual page layout shifts.
                  </p>
                </div>
                <div className="bg-bg-card border border-border-custom rounded-2xl p-5 flex flex-col gap-2 hover:border-accent/40 transition-colors">
                  <span className="text-accent font-bold text-sm">03. Custom Collections</span>
                  <p className="text-xs text-text-muted leading-relaxed m-0 font-medium">
                    Create boards and curate your own setup vlogs folders. Your personal custom boards are saved securely inside LocalStorage.
                  </p>
                </div>
                <div className="bg-bg-card border border-border-custom rounded-2xl p-5 flex flex-col gap-2 hover:border-accent/40 transition-colors">
                  <span className="text-accent font-bold text-sm">04. Programmatic Downloads</span>
                  <p className="text-xs text-text-muted leading-relaxed m-0 font-medium">
                    Supports instant image downloads. Resolves cross-origin blocks by fetching wallpapers as blobs and generating link clicks locally.
                  </p>
                </div>
              </div>
            </div>

            {}
            <div className="bg-bg-hover/30 border border-border-custom rounded-3xl p-6 text-center flex flex-col items-center gap-3">
              <h3 className="text-sm font-extrabold uppercase tracking-wider text-text-muted m-0">System Tech Stack</h3>
              <div className="flex flex-wrap items-center justify-center gap-2">
                {['React 19', 'Vite', 'Tailwind CSS v4', 'Lucide React', 'GitHub Pages'].map(tech => (
                  <span key={tech} className="px-3 py-1 bg-bg-card border border-border-custom rounded-full text-xs font-semibold text-text-main shadow-sm">{tech}</span>
                ))}
              </div>
              <a 
                href="https://github.com/Saksham-cmd-tech/cozypixels-app" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="mt-1.5 text-xs font-bold text-accent hover:text-accent-hover transition-colors flex items-center justify-center gap-1.5"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                View Web App Source Code on GitHub
              </a>
            </div>
          </div>
        )}
      </main>

      {}
      {selectedPin && (
        <div 
          className="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-4 backdrop-blur-sm animate-in fade-in duration-200"
          onClick={() => setSelectedPin(null)}
        >
          <div 
            className="bg-bg-card border border-border-custom rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-y-auto flex flex-col md:flex-row shadow-2xl relative animate-in zoom-in-95 duration-200"
            onClick={e => e.stopPropagation()}
          >
            {}
            <div className="flex-1 bg-black/5 flex items-center justify-center p-4 md:p-6 md:border-r border-border-custom/50 min-h-[300px] relative">
              {}
              <button 
                onClick={() => setSelectedPin(null)}
                className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-black/40 hover:bg-black/60 text-white flex items-center justify-center transition-all hover:scale-105"
                title="Close modal"
              >
                <X className="w-5 h-5" />
              </button>
              <a 
                href={`${GITHUB_RAW_BASE}${selectedPin.path}`} 
                target="_blank" 
                rel="noreferrer"
                title="View full resolution in new tab"
                className="relative group block overflow-hidden rounded-2xl shadow-lg w-full"
              >
                {!modalImageLoaded && (
                  <div className="w-full h-80 md:h-[60vh] animate-pulse bg-bg-hover flex items-center justify-center rounded-2xl">
                    <Palette className="w-8 h-8 text-accent animate-spin" />
                  </div>
                )}
                <img 
                  src={`${GITHUB_RAW_BASE}${selectedPin.path}`} 
                  alt={selectedPin.title} 
                  onLoad={() => setModalImageLoaded(true)}
                  className={`max-h-[50vh] md:max-h-[75vh] w-auto h-auto object-contain mx-auto rounded-2xl group-hover:scale-101 transition-all duration-300 ${modalImageLoaded ? 'opacity-100 block' : 'opacity-0 h-0 absolute'}`}
                />
                <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
                  <span className="bg-black/60 text-white text-xs font-bold px-3.5 py-2 rounded-full flex items-center gap-1.5 shadow-lg">
                    <ExternalLink className="w-3.5 h-3.5" />
                    Open Original
                  </span>
                </div>
              </a>
            </div>

            {}
            <div className="w-full md:w-[400px] flex flex-col p-6 md:p-8">
              
              {}
              <div className="flex items-center justify-between gap-4 pb-5 border-b border-border-custom/50">
                <div className="flex items-center gap-1.5">
                  <span className="px-2.5 py-1 rounded-full bg-bg-hover text-[10px] font-bold uppercase tracking-wider border border-border-custom/50">{selectedPin.theme}</span>
                  <span className="px-2.5 py-1 rounded-full bg-bg-hover text-[10px] font-bold text-text-muted">{selectedPin.category}</span>
                </div>
                
                {}
                <div className="relative">
                  <button
                    onClick={() => setShowBoardSelectForPin(prev => prev === selectedPin.path ? null : selectedPin.path)}
                    className="px-4 py-2 bg-accent-red hover:bg-accent-red-hover text-white rounded-full text-xs font-extrabold flex items-center gap-1.5 shadow-lg shadow-black/10 transition-all active:scale-95"
                  >
                    <Heart className={`w-3.5 h-3.5 ${isSavedInAnyBoard(selectedPin.path) ? 'fill-current' : ''}`} />
                    {isSavedInAnyBoard(selectedPin.path) ? 'Saved' : 'Save'}
                  </button>

                  {showBoardSelectForPin === selectedPin.path && (
                    <div className="absolute top-9 right-0 w-48 bg-bg-card border border-border-custom rounded-xl shadow-2xl p-2 z-20 text-text-main">
                      <p className="text-[10px] font-bold text-text-muted px-2.5 py-1.5 uppercase tracking-wider">Select Board</p>
                      <div className="max-h-36 overflow-y-auto">
                        {Object.keys(boards).map(boardName => {
                          const inThisBoard = boards[boardName].includes(selectedPin.path);
                          return (
                            <button
                              key={boardName}
                              onClick={() => togglePinSave(selectedPin.path, boardName)}
                              className="w-full text-left px-2.5 py-2 hover:bg-bg-hover rounded-lg text-xs font-semibold flex items-center justify-between transition-colors"
                            >
                              <span className="truncate">{boardName}</span>
                              {inThisBoard && <Check className="w-3.5 h-3.5 text-accent" />}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {}
              <div className="py-5">
                <h2 className="text-2xl font-black tracking-tight leading-tight m-0">{selectedPin.title}</h2>
                <p className="text-xs text-text-muted font-mono mt-1.5 truncate" title={selectedPin.filename}>{selectedPin.filename}</p>
              </div>

              {}
              <div className="grid grid-cols-3 gap-2 pb-6 border-b border-border-custom/50">
                <button
                  onClick={() => handleCopy(`${GITHUB_RAW_BASE}${selectedPin.path}`, 'image link')}
                  className="flex flex-col items-center justify-center gap-1.5 py-2.5 bg-bg-hover hover:bg-border-custom/50 border border-border-custom rounded-xl text-[10px] font-bold transition-all active:scale-98"
                  title="Copy direct image URL"
                >
                  <Copy className="w-4 h-4 text-accent" />
                  Copy Link
                </button>

                <button
                  onClick={() => handleCopy(selectedPin.path, 'relative path')}
                  className="flex flex-col items-center justify-center gap-1.5 py-2.5 bg-bg-hover hover:bg-border-custom/50 border border-border-custom rounded-xl text-[10px] font-bold transition-all active:scale-98"
                  title="Copy relative file path for scripts"
                >
                  <Copy className="w-4 h-4 text-text-muted" />
                  Copy Path
                </button>

                <button
                  onClick={() => handleDownload(`${GITHUB_RAW_BASE}${selectedPin.path}`, selectedPin.filename)}
                  className="flex flex-col items-center justify-center gap-1.5 py-2.5 bg-accent hover:bg-accent-hover text-white rounded-xl text-[10px] font-bold shadow-md shadow-accent/10 transition-all active:scale-98 text-center"
                  title="Download wallpaper directly"
                >
                  <Download className="w-4 h-4" />
                  Download
                </button>
              </div>

              {}
              <div className="py-5">
                <h3 className="text-xs font-bold text-text-muted uppercase tracking-wider flex items-center gap-1.5 mb-3">
                  <Palette className="w-4 h-4" />
                  Color Swatches ({selectedPin.theme})
                </h3>
                <div className="grid grid-cols-6 gap-2">
                  {THEME_PALETTES[selectedPin.theme]?.map((color) => (
                    <button
                      key={color.name}
                      onClick={() => handleCopy(color.hex, `${color.name} hex code`)}
                      className="w-full h-8 rounded-lg shadow-sm border border-black/10 transition-transform hover:scale-110 relative group"
                      style={{ backgroundColor: color.hex }}
                      title={`Click to copy: ${color.name} (${color.hex})`}
                    >
                      <span className="absolute bottom-full left-1/2 -translate-x-1/2 bg-black text-white text-[9px] font-bold rounded px-1.5 py-0.5 opacity-0 group-hover:opacity-100 pointer-events-none transition-opacity duration-150 whitespace-nowrap mb-1.5 z-30">
                        {color.name}
                      </span>
                    </button>
                  ))}
                </div>
                <p className="text-[10px] text-text-muted mt-2 font-medium">Click on any color to copy its Hex color value!</p>
              </div>

              {}
              <div className="pt-2 flex-1 flex flex-col min-h-0">
                <h3 className="text-xs font-bold text-text-muted uppercase tracking-wider mb-3">More like this</h3>
                <div className="grid grid-cols-3 gap-2 overflow-y-auto pr-1">
                  {recommendedWallpapers.map((wp, index) => (
                    <div 
                      key={wp.path + index}
                      onClick={() => setSelectedPin(wp)}
                      className="aspect-square rounded-xl overflow-hidden cursor-pointer bg-bg-hover relative group border border-border-custom"
                    >
                      <img src={`${GITHUB_RAW_BASE}${wp.path}`} alt={wp.title} className="w-full h-full object-cover transition-transform group-hover:scale-105 duration-300" />
                      <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>
                  ))}
                </div>
              </div>

            </div>

          </div>
        </div>
      )}

      {}
      <footer className="mt-auto py-8 text-center text-xs text-text-muted border-t border-border-custom glass flex flex-col gap-2">
        <p className="font-semibold text-text-main">CozyPixels Wallpaper Browser</p>
        <p className="font-medium text-[10px] flex items-center justify-center gap-1.5 flex-wrap px-4">
          <span>Wallpapers created & curated by</span>
          <a 
            href="https://github.com/SleepyCatHey" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="text-accent hover:text-accent-hover font-bold hover:underline transition-all flex items-center gap-1"
          >
            SleepyCatHey
            <ExternalLink className="w-3 h-3 inline" />
          </a>
          <span className="text-text-muted">— show some love and subscribe to them on YouTube!</span>
        </p>
        <p className="font-medium text-[10px] flex items-center justify-center gap-1.5 mt-1 flex-wrap px-4">
          <span>Made with</span>
          <Heart className="w-3.5 h-3.5 text-accent fill-current" /> 
          <span>for cozy aesthetic lovers — view project source on</span>
          <a 
            href="https://github.com/Saksham-cmd-tech/cozypixels-app" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="text-accent hover:text-accent-hover font-bold hover:underline transition-all flex items-center gap-1"
          >
            GitHub
            <ExternalLink className="w-3 h-3 inline" />
          </a>
        </p>
      </footer>

      {}
      <div ref={creatorWidgetRef} className="fixed right-0 top-[35%] z-45 flex items-center group select-none">
        {}
        <div 
          onClick={(e) => { e.stopPropagation(); setIsCreatorOpen(!isCreatorOpen); }}
          className={`w-14 h-14 rounded-l-2xl border-l border-y border-border-custom bg-bg-card flex items-center justify-center shadow-2xl transition-all duration-300 cursor-pointer relative z-50 overflow-hidden hover:scale-105 active:scale-95 animate-glow badge-shimmer ${
            isCreatorOpen ? 'translate-x-[-240px]' : 'translate-x-8 md:group-hover:translate-x-[-240px]'
          }`}
        >
          <img 
            src={mascotImage} 
            alt="SleepyCatHey Mascot" 
            className="w-16 h-16 max-w-none absolute -left-1 object-contain transition-transform duration-300 group-hover:scale-110"
          />
        </div>

        {}
        <div 
          className={`absolute right-0 w-[240px] bg-bg-card border-l border-y border-border-custom rounded-l-2xl p-4 shadow-2xl transition-all duration-300 ease-out flex flex-col gap-3 z-40 text-left ${
            isCreatorOpen ? 'translate-x-0' : 'translate-x-[250px] md:group-hover:translate-x-0'
          }`}
        >
          {}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full overflow-hidden border border-border-custom bg-white">
              <img src={mascotImage} alt="SleepyCatHey Avatar" className="w-full h-full object-cover" />
            </div>
            <div>
              <h4 className="font-extrabold text-sm text-text-main m-0 leading-none">SleepyCatHey</h4>
              <p className="text-[10px] text-text-muted mt-1 font-bold uppercase tracking-wider">YouTuber & Artist</p>
            </div>
          </div>

          {}
          <p className="text-[11px] leading-relaxed text-text-muted m-0 font-medium">
            SleepyCatHey is a faceless tech creator sharing desktop customization, AI, coding, and cozy digital aesthetics. Creator of CozyPixels!
          </p>

          {}
          <div className="flex flex-col gap-1.5 pt-1" onClick={(e) => e.stopPropagation()}>
            <a 
              href="https://youtube.com/@SleepyCatHey" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="w-full py-1.5 px-3 bg-[#ff0000] hover:bg-[#cc0000] text-white rounded-lg text-[10px] font-bold flex items-center justify-center gap-1.5 shadow-md shadow-red-500/10 transition-colors"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              Subscribe on YouTube
            </a>
            <a 
              href="https://github.com/SleepyCatHey" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="w-full py-1.5 px-3 bg-bg-hover hover:bg-border-custom border border-border-custom text-text-main rounded-lg text-[10px] font-bold flex items-center justify-center gap-1.5 transition-colors"
            >
              <ExternalLink className="w-3.5 h-3.5 text-text-muted" />
              Follow on GitHub
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
