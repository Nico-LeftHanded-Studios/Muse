import React, { useState, useEffect } from 'react';
import { Music, User, Home, BookOpen, Volume2, Upload, Edit3, Layers, Settings, LogOut, Search, Target, Mic, PlayCircle, PlusCircle, Clock, TrendingUp, X, Trash2 } from 'lucide-react';

const colors = {
  mint: '#B8E6D5',
  charcoal: '#36454F',
  cream: '#FAF9F6',
  black: '#000000',
  gold: '#FFD700'
};

const MuseApp = () => {
  const [currentPage, setCurrentPage] = useState('home');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [authMode, setAuthMode] = useState('login');
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [hoveredNav, setHoveredNav] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [aiChatOpen, setAiChatOpen] = useState(false);
  const [aiMessage, setAiMessage] = useState('');
  const [chatHistory, setChatHistory] = useState([]);
  const [aiName, setAiName] = useState('Harmony');
  const [isAiTyping, setIsAiTyping] = useState(false);
  const [userSettings, setUserSettings] = useState({
    name: 'Music Enthusiast',
    username: 'user123',
    email: 'user@example.com'
  });
  const [aiSuggestions, setAiSuggestions] = useState([
    { title: 'Try Flashcard Practice', description: 'Improve your note recognition' },
    { title: 'Explore Song Compilation', description: 'Create layered music' },
    { title: 'Check Out How-Tos', description: 'Learn new techniques' }
  ]);
  const [userActivities] = useState([
    { activity: 'Practiced Scales', time: '2 hours ago' },
    { activity: 'Composed New Piece', time: 'Yesterday' },
    { activity: 'Tuner Practice', time: '3 days ago' }
  ]);

  const navItems = [
    { id: 'dashboard', icon: Home, label: 'Dashboard' },
    { id: 'flashcards', icon: Music, label: 'Flashcards' },
    { id: 'tuner', icon: Target, label: 'Tuner' },
    { id: 'practice', icon: Upload, label: 'Upload Practice' },
    { id: 'repeat', icon: PlayCircle, label: 'Repeat After Me' },
    { id: 'dictionary', icon: BookOpen, label: 'Dictionary' },
    { id: 'howto', icon: Edit3, label: 'How-Tos' },
    { id: 'scorewriter', icon: Music, label: 'Score Writer' },
    { id: 'compilation', icon: Layers, label: 'Song Compilation' }
  ];

  const sendAIMessage = async (message = aiMessage) => {
    if (!message.trim()) return;
    setChatHistory(prev => [...prev, { sender: 'user', text: message }]);
    setAiMessage('');
    setIsAiTyping(true);

    try {
      const response = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          model: 'claude-sonnet-4-20250514',
          max_tokens: 1000,
          messages: [
            ...chatHistory.map(msg => ({
              role: msg.sender === 'user' ? 'user' : 'assistant',
              content: msg.text
            })),
            {
              role: 'user',
              content: `You are ${aiName}, a helpful music learning assistant. Never mention Claude or Anthropic. You are ${aiName}, an independent AI created for Muse. Help with music theory, practice tips, and app features. Always respond as ${aiName}. User: ${message}`
            }
          ]
        })
      });
      const data = await response.json();
      const aiResponse = data.content.find(c => c.type === 'text')?.text || 'Sorry, I had trouble responding.';
      setChatHistory(prev => [...prev, { sender: 'ai', text: aiResponse }]);
    } catch (error) {
      setChatHistory(prev => [...prev, { sender: 'ai', text: 'I apologize, but I encountered an error.' }]);
    }
    setIsAiTyping(false);
  };

  const AuthModal = () => (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-8 max-w-md w-full" style={{ backgroundColor: colors.cream }}>
        <h2 className="text-3xl font-bold mb-6" style={{ color: colors.charcoal }}>
          {authMode === 'login' ? 'Log In' : 'Sign Up'}
        </h2>
        <input type="email" placeholder="Email" className="w-full p-3 border-2 rounded-lg mb-4" style={{ borderColor: colors.mint }} />
        <input type="password" placeholder="Password" className="w-full p-3 border-2 rounded-lg mb-4" style={{ borderColor: colors.mint }} />
        <button
          onClick={() => {
            setIsLoggedIn(true);
            setShowAuthModal(false);
            setCurrentPage('dashboard');
          }}
          className="w-full p-3 rounded-lg font-bold"
          style={{ backgroundColor: colors.mint, color: colors.black }}
        >
          {authMode === 'login' ? 'Log In' : 'Sign Up'}
        </button>
        <button onClick={() => setShowAuthModal(false)} className="mt-4">Close</button>
      </div>
    </div>
  );

  const HomePage = () => (
    <div className="min-h-screen" style={{ backgroundColor: colors.cream }}>
      <nav className="p-6 flex justify-between items-center">
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 rounded-full flex items-center justify-center" style={{ backgroundColor: colors.mint }}>
            <Music size={24} style={{ color: colors.charcoal }} />
          </div>
          <h1 className="text-2xl font-bold" style={{ color: colors.charcoal }}>Muse</h1>
        </div>
        <div className="space-x-4">
          <button onClick={() => setCurrentPage('about')} className="px-6 py-2 rounded-lg font-semibold" style={{ color: colors.charcoal }}>About</button>
          <button onClick={() => { setAuthMode('login'); setShowAuthModal(true); }} className="px-6 py-2 rounded-lg font-semibold" style={{ backgroundColor: colors.mint, color: colors.black }}>Log In</button>
          <button onClick={() => { setAuthMode('signup'); setShowAuthModal(true); }} className="px-6 py-2 rounded-lg font-semibold" style={{ backgroundColor: colors.gold, color: colors.black }}>Sign Up</button>
        </div>
      </nav>
      <div className="container mx-auto px-6 py-20 text-center">
        <h1 className="text-6xl font-bold mb-6" style={{ color: colors.charcoal }}>Where AI Meets Music, Science, and Endless Creativity</h1>
        <p className="text-xl mb-8" style={{ color: colors.charcoal }}>By Nico</p>
        <button onClick={() => { setAuthMode('signup'); setShowAuthModal(true); }} className="px-12 py-4 rounded-lg text-xl font-bold" style={{ backgroundColor: colors.gold, color: colors.black }}>Get Started</button>
      </div>
    </div>
  );

  const AboutPage = () => (
    <div className="min-h-screen p-8" style={{ backgroundColor: colors.cream }}>
      <button onClick={() => setCurrentPage('home')} className="mb-6 px-4 py-2 rounded" style={{ backgroundColor: colors.mint }}>← Home</button>
      <h1 className="text-5xl font-bold mb-8" style={{ color: colors.charcoal }}>About Nico</h1>
      <p className="text-lg" style={{ color: colors.black }}>Creator of Muse, combining music and technology.</p>
    </div>
  );

  const Dashboard = () => (
    <div className="flex h-screen" style={{ backgroundColor: colors.cream }}>
      <div className="flex-1 overflow-y-auto">
        <div className="p-6 flex justify-between items-center border-b" style={{ borderColor: colors.mint }}>
          <div className="flex items-center space-x-3">
            <Music size={24} style={{ color: colors.charcoal }} />
            <h1 className="text-2xl font-bold" style={{ color: colors.charcoal }}>Muse</h1>
          </div>
          <div className="flex-1 max-w-2xl mx-6">
            <div className="relative">
              <Search className="absolute left-3 top-3 pointer-events-none" size={20} />
              <input type="text" placeholder="Search..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="w-full pl-10 pr-4 py-3 rounded-lg border-2" style={{ borderColor: colors.mint }} />
            </div>
          </div>
          <div className="relative">
            <button onClick={() => setShowProfileMenu(!showProfileMenu)} className="w-12 h-12 rounded-full flex items-center justify-center" style={{ backgroundColor: colors.mint }}>
              <User size={24} />
            </button>
            {showProfileMenu && (
              <div className="absolute right-0 mt-2 w-48 rounded-lg shadow-lg py-2 z-20" style={{ backgroundColor: colors.cream }}>
                <button onClick={() => { setCurrentPage('usersettings'); setShowProfileMenu(false); }} className="w-full px-4 py-2 text-left">User Settings</button>
                <button onClick={() => { setCurrentPage('aisettings'); setShowProfileMenu(false); }} className="w-full px-4 py-2 text-left">AI Settings</button>
                <button onClick={() => { setIsLoggedIn(false); setCurrentPage('home'); }} className="w-full px-4 py-2 text-left">Log Out</button>
              </div>
            )}
          </div>
        </div>
        <div className="p-8">
          <h1 className="text-4xl font-bold mb-8" style={{ color: colors.charcoal }}>Welcome back, {userSettings.name}!</h1>
          <div className="grid md:grid-cols-2 gap-6 mb-8">
            <div className="p-6 rounded-lg" style={{ backgroundColor: colors.mint }}>
              <h3 className="text-2xl font-bold mb-4" style={{ color: colors.charcoal }}>Recent Activities</h3>
              {userActivities.map((activity, idx) => (
                <div key={idx} className="p-3 rounded mb-2" style={{ backgroundColor: colors.cream }}>
                  <p className="font-semibold">{activity.activity}</p>
                  <p className="text-sm">{activity.time}</p>
                </div>
              ))}
            </div>
            <div className="p-6 rounded-lg" style={{ backgroundColor: colors.mint }}>
              <h3 className="text-2xl font-bold mb-4" style={{ color: colors.charcoal }}>AI Suggestions</h3>
              {aiSuggestions.map((suggestion, idx) => (
                <div key={idx} className="p-3 rounded mb-2" style={{ backgroundColor: colors.cream }}>
                  <p className="font-semibold">{suggestion.title}</p>
                  <p className="text-sm">{suggestion.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <div className="w-20 flex flex-col items-center py-6 space-y-6" style={{ backgroundColor: colors.charcoal }}>
        <div className="w-12 h-12 rounded-full flex items-center justify-center mb-8" style={{ backgroundColor: colors.mint }}>
          <Music size={24} style={{ color: colors.charcoal }} />
        </div>
        {navItems.map((item) => (
          <div key={item.id} className="relative" onMouseEnter={() => setHoveredNav(item.id)} onMouseLeave={() => setHoveredNav(null)}>
            <button onClick={() => setCurrentPage(item.id)} className="w-12 h-12 rounded-lg flex items-center justify-center" style={{ backgroundColor: currentPage === item.id ? colors.mint : 'transparent', color: currentPage === item.id ? colors.charcoal : colors.cream }}>
              <item.icon size={24} />
            </button>
            {hoveredNav === item.id && (
              <div className="absolute right-16 top-0 px-4 py-2 rounded-lg whitespace-nowrap z-10" style={{ backgroundColor: colors.mint }}>
                {item.label}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );

  const FlashcardsPage = () => {
    const [isFlashcardListening, setIsFlashcardListening] = useState(false);
    const [flashcardAccuracy, setFlashcardAccuracy] = useState(null);

    const startFlashcardListening = async () => {
      if (isFlashcardListening) {
        setIsFlashcardListening(false);
        return;
      }
      try {
        await navigator.mediaDevices.getUserMedia({ audio: true });
        setIsFlashcardListening(true);
        setTimeout(() => {
          setFlashcardAccuracy(75 + Math.floor(Math.random() * 25));
          setIsFlashcardListening(false);
        }, 2000);
      } catch (error) {
        alert('Please allow microphone access.');
      }
    };

    return (
      <div className="flex h-screen" style={{ backgroundColor: colors.cream }}>
        <div className="flex-1 p-8">
          <h1 className="text-4xl font-bold mb-8" style={{ color: colors.charcoal }}>Flashcard Practice</h1>
          <div className="p-12 rounded-lg text-center" style={{ border: `3px solid ${colors.mint}` }}>
            <svg width="400" height="200" className="mx-auto mb-8">
              {[0, 1, 2, 3, 4].map((i) => (
                <line key={i} x1="50" y1={40 + i * 30} x2="350" y2={40 + i * 30} stroke={colors.black} strokeWidth="2" />
              ))}
              <text x="60" y="110" fontSize="80" fill={colors.charcoal}>𝄞</text>
              <circle cx="200" cy="70" r="12" fill={colors.black} />
            </svg>
            <p className="text-xl mb-4">Play this note on your instrument</p>
            <button onClick={startFlashcardListening} className="px-8 py-3 rounded-lg font-bold" style={{ backgroundColor: isFlashcardListening ? colors.charcoal : colors.gold, color: isFlashcardListening ? colors.cream : colors.black }}>
              {isFlashcardListening ? 'Listening...' : 'Start Listening'}
            </button>
            {flashcardAccuracy !== null && <p className="mt-4 text-lg">Accuracy: {flashcardAccuracy}%</p>}
          </div>
        </div>
        <div className="w-20 flex flex-col items-center py-6 space-y-6" style={{ backgroundColor: colors.charcoal }}>
          <Music size={24} style={{ color: colors.mint }} />
          {navItems.map((item) => (
            <button key={item.id} onClick={() => setCurrentPage(item.id)} className="w-12 h-12 rounded-lg flex items-center justify-center" style={{ backgroundColor: item.id === 'flashcards' ? colors.mint : 'transparent', color: item.id === 'flashcards' ? colors.charcoal : colors.cream }}>
              <item.icon size={24} />
            </button>
          ))}
        </div>
      </div>
    );
  };

  const TunerPage = () => {
    const [isTunerListening, setIsTunerListening] = useState(false);
    const [tunerNote, setTunerNote] = useState('A');
    const [tunerFreq, setTunerFreq] = useState(440);

    const startTuner = async () => {
      if (isTunerListening) {
        setIsTunerListening(false);
        return;
      }
      try {
        await navigator.mediaDevices.getUserMedia({ audio: true });
        setIsTunerListening(true);
      } catch (error) {
        alert('Please allow microphone access.');
      }
    };

    return (
      <div className="flex h-screen" style={{ backgroundColor: colors.cream }}>
        <div className="flex-1 p-8">
          <h1 className="text-4xl font-bold mb-8" style={{ color: colors.charcoal }}>Advanced Tuner</h1>
          <div className="p-12 rounded-lg text-center" style={{ backgroundColor: colors.mint }}>
            <h2 className="text-6xl font-bold mb-2">{tunerNote}</h2>
            <p className="text-2xl mb-8">{tunerFreq} Hz</p>
            <button onClick={startTuner} className="px-12 py-4 rounded-lg font-bold text-xl" style={{ backgroundColor: isTunerListening ? colors.charcoal : colors.gold, color: isTunerListening ? colors.cream : colors.black }}>
              {isTunerListening ? 'Stop Listening' : 'Start Tuner'}
            </button>
          </div>
        </div>
        <div className="w-20 flex flex-col items-center py-6 space-y-6" style={{ backgroundColor: colors.charcoal }}>
          <Music size={24} style={{ color: colors.mint }} />
          {navItems.map((item) => (
            <button key={item.id} onClick={() => setCurrentPage(item.id)} className="w-12 h-12 rounded-lg flex items-center justify-center" style={{ backgroundColor: item.id === 'tuner' ? colors.mint : 'transparent', color: item.id === 'tuner' ? colors.charcoal : colors.cream }}>
              <item.icon size={24} />
            </button>
          ))}
        </div>
      </div>
    );
  };

  const DictionaryPage = () => (
    <div className="flex h-screen" style={{ backgroundColor: colors.cream }}>
      <div className="flex-1 p-8">
        <h1 className="text-4xl font-bold mb-8" style={{ color: colors.charcoal }}>Music Dictionary</h1>
        <div className="grid gap-4">
          {[
            { term: 'Adagietto', definition: 'Rather slow', category: 'Tempo' },
            { term: 'Allegro', definition: 'Fast and bright', category: 'Tempo' }
          ].map((item, idx) => (
            <div key={idx} className="p-6 rounded-lg" style={{ backgroundColor: colors.mint }}>
              <h3 className="text-2xl font-bold">{item.term}</h3>
              <p>{item.definition}</p>
            </div>
          ))}
        </div>
      </div>
      <div className="w-20 flex flex-col items-center py-6 space-y-6" style={{ backgroundColor: colors.charcoal }}>
        <Music size={24} style={{ color: colors.mint }} />
        {navItems.map((item) => (
          <button key={item.id} onClick={() => setCurrentPage(item.id)} className="w-12 h-12 rounded-lg flex items-center justify-center" style={{ backgroundColor: item.id === 'dictionary' ? colors.mint : 'transparent', color: item.id === 'dictionary' ? colors.charcoal : colors.cream }}>
            <item.icon size={24} />
          </button>
        ))}
      </div>
    </div>
  );

  const UploadPracticePage = () => {
    const [uploadedFile, setUploadedFile] = useState(null);
    const [practiceProgress, setPracticeProgress] = useState(0);
    const [isPracticePlaying, setIsPracticePlaying] = useState(false);

    const handleFileUpload = (e) => {
      const file = e.target.files[0];
      if (file) {
        setUploadedFile(file);
        setPracticeProgress(0);
      }
    };

    const startPractice = () => {
      setIsPracticePlaying(true);
      let progress = 0;
      const interval = setInterval(() => {
        progress += 1;
        setPracticeProgress(progress);
        if (progress >= 100) {
          clearInterval(interval);
          setIsPracticePlaying(false);
        }
      }, 100);
    };

    return (
      <div className="flex h-screen" style={{ backgroundColor: colors.cream }}>
        <div className="flex-1 p-8">
          <h1 className="text-4xl font-bold mb-8" style={{ color: colors.charcoal }}>Upload Practice</h1>
          <div className="p-8 rounded-lg mb-6" style={{ backgroundColor: colors.mint }}>
            <h3 className="text-2xl font-bold mb-4">Upload Your Music</h3>
            <p className="mb-4">Upload sheet music and practice with real-time feedback.</p>
            <input type="file" onChange={handleFileUpload} accept=".pdf,.xml,.mid,.midi" className="mb-3" />
            {uploadedFile && <p className="mt-3">Selected: {uploadedFile.name}</p>}
          </div>
          {uploadedFile && (
            <>
              <div className="p-8 rounded-lg mb-6" style={{ border: `2px solid ${colors.mint}` }}>
                <svg width="100%" height="200">
                  {[0, 1, 2, 3, 4].map((i) => (
                    <line key={i} x1="50" y1={40 + i * 30} x2="700" y2={40 + i * 30} stroke={colors.black} strokeWidth="2" />
                  ))}
                  <line x1={150 + (practiceProgress * 5)} y1="20" x2={150 + (practiceProgress * 5)} y2="180" stroke={colors.gold} strokeWidth="3" />
                  <circle cx="200" cy="70" r="10" fill={practiceProgress > 10 ? colors.mint : colors.black} />
                  <circle cx="300" cy="90" r="10" fill={practiceProgress > 30 ? colors.mint : colors.black} />
                  <circle cx="400" cy="110" r="10" fill={practiceProgress > 50 ? colors.mint : colors.black} />
                </svg>
                <div className="mt-4">
                  <div className="w-full h-3 rounded-full" style={{ backgroundColor: colors.mint }}>
                    <div className="h-full rounded-full" style={{ backgroundColor: colors.gold, width: `${practiceProgress}%` }} />
                  </div>
                  <p className="mt-2">Progress: {practiceProgress}%</p>
                </div>
              </div>
              <button onClick={startPractice} disabled={isPracticePlaying} className="px-8 py-3 rounded-lg font-bold mr-4" style={{ backgroundColor: colors.gold, color: colors.black }}>
                {isPracticePlaying ? 'Playing...' : 'Start Practice'}
              </button>
            </>
          )}
        </div>
        <div className="w-20 flex flex-col items-center py-6 space-y-6" style={{ backgroundColor: colors.charcoal }}>
          <Music size={24} style={{ color: colors.mint }} />
          {navItems.map((item) => (
            <button key={item.id} onClick={() => setCurrentPage(item.id)} className="w-12 h-12 rounded-lg flex items-center justify-center" style={{ backgroundColor: item.id === 'practice' ? colors.mint : 'transparent', color: item.id === 'practice' ? colors.charcoal : colors.cream }}>
              <item.icon size={24} />
            </button>
          ))}
        </div>
      </div>
    );
  };

  const RepeatAfterMePage = () => {
    const [isPlaying, setIsPlaying] = useState(false);
    const [isRecording, setIsRecording] = useState(false);
    const [repeatAccuracy, setRepeatAccuracy] = useState(null);

    const playChunk = () => {
      setIsPlaying(true);
      setTimeout(() => {
        setIsPlaying(false);
        setIsRecording(true);
        setTimeout(() => {
          setIsRecording(false);
          setRepeatAccuracy(Math.floor(70 + Math.random() * 30));
        }, 2000);
      }, 2000);
    };

    return (
      <div className="flex h-screen" style={{ backgroundColor: colors.cream }}>
        <div className="flex-1 p-8">
          <h1 className="text-4xl font-bold mb-8" style={{ color: colors.charcoal }}>Repeat After Me</h1>
          <div className="p-8 rounded-lg mb-6" style={{ backgroundColor: colors.mint }}>
            <h3 className="text-2xl font-bold mb-4">Settings</h3>
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block mb-2 font-semibold">Chunk Size</label>
                <select className="w-full p-3 rounded-lg border-2">
                  <option>Short (2-4 notes)</option>
                  <option>Medium (4-8 notes)</option>
                  <option>Long (8-16 notes)</option>
                </select>
              </div>
              <div>
                <label className="block mb-2 font-semibold">Display Mode</label>
                <select className="w-full p-3 rounded-lg border-2">
                  <option>With Score</option>
                  <option>Without Score (Ear Training)</option>
                </select>
              </div>
            </div>
          </div>
          <div className="p-12 rounded-lg text-center" style={{ border: `3px solid ${colors.mint}` }}>
            <svg width="400" height="200" className="mx-auto mb-8">
              {[0, 1, 2, 3, 4].map((i) => (
                <line key={i} x1="50" y1={40 + i * 30} x2="350" y2={40 + i * 30} stroke={colors.black} strokeWidth="2" />
              ))}
              <text x="60" y="110" fontSize="60" fill={colors.charcoal}>𝄞</text>
              <circle cx="180" cy="70" r="10" fill={colors.black} />
              <circle cx="230" cy="90" r="10" fill={colors.black} />
              <circle cx="280" cy="110" r="10" fill={colors.black} />
            </svg>
            {isPlaying && <div className="text-2xl font-bold mb-4" style={{ color: colors.gold }}>🔊 Listen carefully...</div>}
            {isRecording && <div className="text-2xl font-bold mb-4" style={{ color: colors.charcoal }}>🎤 Now you play!</div>}
            {repeatAccuracy !== null && <div className="text-2xl font-bold mb-4" style={{ color: colors.gold }}>Accuracy: {repeatAccuracy}%</div>}
            <button onClick={playChunk} disabled={isPlaying || isRecording} className="px-8 py-3 rounded-lg font-bold text-lg" style={{ backgroundColor: colors.gold, color: colors.black }}>
              {isPlaying ? 'Playing...' : isRecording ? 'Recording...' : 'Start Exercise'}
            </button>
          </div>
        </div>
        <div className="w-20 flex flex-col items-center py-6 space-y-6" style={{ backgroundColor: colors.charcoal }}>
          <Music size={24} style={{ color: colors.mint }} />
          {navItems.map((item) => (
            <button key={item.id} onClick={() => setCurrentPage(item.id)} className="w-12 h-12 rounded-lg flex items-center justify-center" style={{ backgroundColor: item.id === 'repeat' ? colors.mint : 'transparent', color: item.id === 'repeat' ? colors.charcoal : colors.cream }}>
              <item.icon size={24} />
            </button>
          ))}
        </div>
      </div>
    );
  };

  const SongCompilationPage = () => {
    const [tracks, setTracks] = useState([
      { id: 1, name: 'Piano Track', clips: [{ start: 0, duration: 4 }] },
      { id: 2, name: 'Drums', clips: [{ start: 2, duration: 3 }] }
    ]);
    const [selectedTrack, setSelectedTrack] = useState(null);

    const addTrack = () => {
      setTracks([...tracks, { id: tracks.length + 1, name: `Track ${tracks.length + 1}`, clips: [] }]);
    };

    return (
      <div className="flex h-screen" style={{ backgroundColor: colors.cream }}>
        <div className="flex-1 flex flex-col">
          <div className="p-4 border-b flex items-center justify-between" style={{ borderColor: colors.mint }}>
            <button onClick={addTrack} className="px-4 py-2 rounded font-semibold" style={{ backgroundColor: colors.mint, color: colors.black }}>
              + Add Track
            </button>
            <button className="px-6 py-2 rounded font-bold" style={{ backgroundColor: colors.gold, color: colors.black }}>Export Song</button>
          </div>
          <div className="flex-1 overflow-auto p-4">
            <div className="space-y-2">
              {tracks.map((track) => (
                <div key={track.id} className="flex items-center">
                  <div className="w-48 p-3 rounded-l" style={{ backgroundColor: colors.mint }}>
                    <input type="text" value={track.name} className="bg-transparent font-semibold w-full" />
                  </div>
                  <div className="flex-1 h-16 relative border" style={{ borderColor: colors.mint, backgroundColor: colors.cream }}>
                    {track.clips.map((clip, idx) => (
                      <div key={idx} className="absolute h-12 top-2 rounded" style={{ left: `${clip.start * 12.5}%`, width: `${clip.duration * 12.5}%`, backgroundColor: colors.mint, border: `2px solid ${colors.charcoal}` }}>
                        <span className="text-xs p-2">Clip</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="w-20 flex flex-col items-center py-6 space-y-6" style={{ backgroundColor: colors.charcoal }}>
          <Music size={24} style={{ color: colors.mint }} />
          {navItems.map((item) => (
            <button key={item.id} onClick={() => setCurrentPage(item.id)} className="w-12 h-12 rounded-lg flex items-center justify-center" style={{ backgroundColor: item.id === 'compilation' ? colors.mint : 'transparent', color: item.id === 'compilation' ? colors.charcoal : colors.cream }}>
              <item.icon size={24} />
            </button>
          ))}
        </div>
      </div>
    );
  };

  const HowToPage = () => {
    const [selectedGuide, setSelectedGuide] = useState(null);
    const guides = [
      { id: 'vibrato', title: 'Vibrato', content: 'Vibrato is a musical effect consisting of a regular, pulsating change of pitch. Practice with jaw movements and steady air support.' },
      { id: 'circular', title: 'Circular Breathing', content: 'Circular breathing allows continuous tone. Fill cheeks with air while breathing through your nose. Takes months to master!' },
      { id: 'trills', title: 'Trills', content: 'A trill is rapid alternation between two adjacent notes. Practice slowly, then increase speed with metronome.' }
    ];

    return (
      <div className="flex h-screen" style={{ backgroundColor: colors.cream }}>
        <div className="flex-1 p-8 overflow-y-auto">
          {!selectedGuide ? (
            <>
              <h1 className="text-4xl font-bold mb-8" style={{ color: colors.charcoal }}>How-To Guides</h1>
              <div className="grid md:grid-cols-2 gap-6">
                {guides.map((guide) => (
                  <div key={guide.id} className="p-6 rounded-lg" style={{ backgroundColor: colors.mint }}>
                    <h3 className="text-2xl font-bold mb-3">{guide.title}</h3>
                    <p className="mb-4">Learn techniques for {guide.title.toLowerCase()}.</p>
                    <button onClick={() => setSelectedGuide(guide)} className="px-4 py-2 rounded font-semibold" style={{ backgroundColor: colors.gold, color: colors.black }}>
                      Read Guide
                    </button>
                  </div>
                ))}
              </div>
            </>
          ) : (
            <>
              <button onClick={() => setSelectedGuide(null)} className="mb-6 px-4 py-2 rounded" style={{ backgroundColor: colors.mint }}>
                ← Back
              </button>
              <div className="p-8 rounded-lg" style={{ backgroundColor: colors.mint }}>
                <h1 className="text-4xl font-bold mb-6">{selectedGuide.title}</h1>
                <p className="text-lg leading-relaxed">{selectedGuide.content}</p>
              </div>
            </>
          )}
        </div>
        <div className="w-20 flex flex-col items-center py-6 space-y-6" style={{ backgroundColor: colors.charcoal }}>
          <Music size={24} style={{ color: colors.mint }} />
          {navItems.map((item) => (
            <button key={item.id} onClick={() => setCurrentPage(item.id)} className="w-12 h-12 rounded-lg flex items-center justify-center" style={{ backgroundColor: item.id === 'howto' ? colors.mint : 'transparent', color: item.id === 'howto' ? colors.charcoal : colors.cream }}>
              <item.icon size={24} />
            </button>
          ))}
        </div>
      </div>
    );
  };

  const ScoreWriterPage = () => {
    const [scoreNotes, setScoreNotes] = useState([
      { note: 'E', octave: 4 },
      { note: 'D', octave: 4 },
      { note: 'C', octave: 4 }
    ]);
    const [selectedNoteIndex, setSelectedNoteIndex] = useState(null);

    return (
      <div className="flex h-screen" style={{ backgroundColor: colors.cream }}>
        <div className="flex-1 p-8">
          <h1 className="text-4xl font-bold mb-8" style={{ color: colors.charcoal }}>Score Writer</h1>
          <div className="p-8 rounded-lg bg-white">
            <svg width="100%" height="300">
              {[0, 1, 2, 3, 4].map((i) => (
                <line key={i} x1="80" y1={50 + i * 30} x2="800" y2={50 + i * 30} stroke={colors.black} strokeWidth="2" />
              ))}
              <text x="90" y="120" fontSize="80" fill={colors.charcoal}>𝄞</text>
              {scoreNotes.map((noteData, idx) => {
                const x = 200 + idx * 80;
                const y = 110;
                return (
                  <circle key={idx} cx={x} cy={y} r="12" fill={selectedNoteIndex === idx ? colors.gold : colors.black} onClick={() => setSelectedNoteIndex(idx)} style={{ cursor: 'pointer' }} />
                );
              })}
            </svg>
          </div>
          <button onClick={() => setScoreNotes([...scoreNotes, { note: 'C', octave: 4 }])} className="mt-4 px-6 py-3 rounded-lg font-bold" style={{ backgroundColor: colors.gold, color: colors.black }}>
            Add Note
          </button>
        </div>
        <div className="w-20 flex flex-col items-center py-6 space-y-6" style={{ backgroundColor: colors.charcoal }}>
          <Music size={24} style={{ color: colors.mint }} />
          {navItems.map((item) => (
            <button key={item.id} onClick={() => setCurrentPage(item.id)} className="w-12 h-12 rounded-lg flex items-center justify-center" style={{ backgroundColor: item.id === 'scorewriter' ? colors.mint : 'transparent', color: item.id === 'scorewriter' ? colors.charcoal : colors.cream }}>
              <item.icon size={24} />
            </button>
          ))}
        </div>
      </div>
    );
  };

  const AIChatbot = () => (
    <div className={`fixed ${aiChatOpen ? 'inset-0' : 'bottom-6 right-6'} transition-all z-30`} style={{ backgroundColor: aiChatOpen ? 'rgba(0,0,0,0.5)' : 'transparent' }} onClick={(e) => { if (aiChatOpen && e.target === e.currentTarget) setAiChatOpen(false); }}>
      <div className={`${aiChatOpen ? 'w-full max-w-4xl mx-auto my-8 h-[calc(100vh-4rem)]' : 'w-80 ml-auto'} rounded-lg shadow-2xl flex flex-col`} style={{ backgroundColor: colors.cream }} onClick={(e) => e.stopPropagation()}>
        <div className="p-4 border-b flex justify-between items-center" style={{ backgroundColor: colors.mint }}>
          <span className="font-bold">{aiName}</span>
          <button onClick={() => setAiChatOpen(!aiChatOpen)}>{aiChatOpen ? '−' : '+'}</button>
        </div>
        {aiChatOpen && (
          <>
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {chatHistory.map((msg, idx) => (
                <div key={idx} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className="max-w-2xl p-4 rounded-lg" style={{ backgroundColor: msg.sender === 'user' ? colors.mint : colors.charcoal, color: msg.sender === 'user' ? colors.black : colors.cream }}>
                    {msg.text}
                  </div>
                </div>
              ))}
              {isAiTyping && <div className="p-4 rounded-lg" style={{ backgroundColor: colors.charcoal, color: colors.cream }}>Typing...</div>}
              {chatHistory.length === 0 && (
                <div className="text-center py-12">
                  <p className="text-xl font-bold">Hi! I'm {aiName}</p>
                  <p>Your AI music assistant</p>
                </div>
              )}
            </div>
            <div className="p-4 border-t">
              <div className="flex space-x-2">
                <input type="text" value={aiMessage} onChange={(e) => setAiMessage(e.target.value)} onKeyPress={(e) => { if (e.key === 'Enter') sendAIMessage(); }} placeholder="Ask me anything..." className="flex-1 p-3 rounded border-2" style={{ borderColor: colors.mint }} />
                <button onClick={() => sendAIMessage()} disabled={isAiTyping} className="px-6 py-3 rounded font-bold" style={{ backgroundColor: colors.gold, color: colors.black }}>Send</button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );

  const renderPage = () => {
    if (!isLoggedIn) {
      if (currentPage === 'about') return <AboutPage />;
      return <HomePage />;
    }
    switch (currentPage) {
      case 'dashboard': return <Dashboard />;
      case 'flashcards': return <FlashcardsPage />;
      case 'tuner': return <TunerPage />;
      case 'dictionary': return <DictionaryPage />;
      case 'scorewriter': return <ScoreWriterPage />;
      default: return <Dashboard />;
    }
  };

  return (
    <div>
      {renderPage()}
      {showAuthModal && <AuthModal />}
      {isLoggedIn && <AIChatbot />}
    </div>
  );
};

export default MuseApp;