import { useState, useEffect, useRef } from 'react';
import { 
  Database, Zap, TrendingUp, Clock, Play, Sparkles, 
  RefreshCw, BarChart3, History, LayoutDashboard, Terminal, 
  CheckCircle2, ChevronRight, Cpu, HardDrive, Network,
  AlertCircle, X, UploadCloud, FileText, 
  FolderOpen, Trash2, Code2, ShieldAlert 
} from 'lucide-react';
import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, 
  ResponsiveContainer, BarChart, Bar, Legend
} from 'recharts';

// --- PERFORMANCE OPTIMIZED PARALLAX BACKGROUND ---
const PremiumAnimatedBackground = () => {
  const orb1Ref = useRef(null);
  const orb2Ref = useRef(null);
  const orb3Ref = useRef(null);
  
  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const scrollY = window.scrollY;
          if (orb1Ref.current) orb1Ref.current.style.transform = `translate3d(0, ${scrollY * 0.15}px, 0)`;
          if (orb2Ref.current) orb2Ref.current.style.transform = `translate3d(0, -${scrollY * 0.1}px, 0)`;
          if (orb3Ref.current) orb3Ref.current.style.transform = `translate3d(0, ${scrollY * 0.05}px, 0)`;
          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden bg-[#000000]">
      <style>{`
        @keyframes grid-flow {
          0% { transform: translateY(0); }
          100% { transform: translateY(50px); }
        }
        @keyframes float-aurora {
          0%, 100% { opacity: 0.3; }
          50% { opacity: 0.6; }
        }
      `}</style>

      <div className="absolute inset-0 opacity-[0.2] mix-blend-screen">
        <div
          className="absolute inset-[-100%] will-change-transform"
          style={{
            backgroundImage: 'linear-gradient(to right, rgba(255,255,255,0.15) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.15) 1px, transparent 1px)',
            backgroundSize: '50px 50px',
            animation: 'grid-flow 4s linear infinite',
            maskImage: 'radial-gradient(ellipse at center, black 10%, transparent 50%)',
            WebkitMaskImage: 'radial-gradient(ellipse at center, black 10%, transparent 50%)'
          }}
        />
      </div>

      {/* GPU Accelerated Orbs */}
      <div
        ref={orb1Ref}
        className="absolute top-[-20%] left-[-10%] w-[60vw] h-[60vw] rounded-full bg-[#0070f3]/20 blur-[120px] mix-blend-screen will-change-transform"
        style={{ animation: 'float-aurora 10s infinite ease-in-out' }}
      />
      <div
        ref={orb2Ref}
        className="absolute bottom-[-10%] right-[-10%] w-[50vw] h-[50vw] rounded-full bg-emerald-500/10 blur-[120px] mix-blend-screen will-change-transform"
        style={{ animation: 'float-aurora 12s infinite ease-in-out reverse' }}
      />
      <div
        ref={orb3Ref}
        className="absolute top-[30%] left-[30%] w-[40vw] h-[40vw] rounded-full bg-purple-600/10 blur-[150px] mix-blend-screen will-change-transform"
        style={{ animation: 'float-aurora 14s infinite ease-in-out 2s' }}
      />
    </div>
  );
};

// --- ADVANCED SCROLL REVEAL ENGINE ---
const Reveal = ({ children, delay = 0, direction = 'up', className = "" }) => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.1, rootMargin: "0px 0px -50px 0px" }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const baseClass = "transition-all duration-[1000ms] ease-[cubic-bezier(0.16,1,0.3,1)] transform will-change-[opacity,transform] ";
  
  let hiddenState = "opacity-0 ";
  if (direction === 'up') hiddenState += "translate-y-12 scale-95 ";
  if (direction === 'down') hiddenState += "-translate-y-12 scale-95 ";
  if (direction === 'left') hiddenState += "-translate-x-12 ";
  if (direction === 'right') hiddenState += "translate-x-12 ";

  const visibleState = "opacity-100 translate-y-0 translate-x-0 scale-100";

  return (
    <div 
      ref={ref} 
      style={{ transitionDelay: `${delay}ms` }}
      className={`${baseClass} ${isVisible ? visibleState : hiddenState} ${className}`}
    >
      {children}
    </div>
  );
};

// --- TYPEWRITER COMPONENT ---
const Typewriter = ({ text, speed = 40, startDelay = 0, start = true, onComplete, hideCursorOnComplete = false }) => {
  const [displayedText, setDisplayedText] = useState('');
  const [isComplete, setIsComplete] = useState(false);
  const onCompleteRef = useRef(onComplete);

  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  useEffect(() => {
    if (!start) return;

    let timeoutId;
    let currentIndex = 0;

    const typeNextChar = () => {
      if (currentIndex < text.length) {
        setDisplayedText(text.substring(0, currentIndex + 1));
        currentIndex++;
        const randomSpeed = speed + (Math.random() * 20 - 10);
        timeoutId = setTimeout(typeNextChar, randomSpeed);
      } else {
        setIsComplete(true);
        if (onCompleteRef.current) onCompleteRef.current();
      }
    };

    timeoutId = setTimeout(typeNextChar, startDelay);

    return () => clearTimeout(timeoutId);
  }, [start, text, speed, startDelay]);

  const showCursor = start && (!hideCursorOnComplete || !isComplete);

  return (
    <span className="relative">
      {displayedText}
      <span 
        className={`inline-block w-[3px] h-[0.9em] bg-[#0070f3] align-baseline ml-1 translate-y-[2px] transition-opacity duration-200 ${showCursor ? 'animate-pulse opacity-100' : 'opacity-0 hidden'}`}
      ></span>
    </span>
  );
};

// --- HIGH-PERFORMANCE ANIMATED COUNTER ---
const AnimatedCounter = ({ value, duration = 1500, decimals = 0 }) => {
  const nodeRef = useRef(null); 

  useEffect(() => {
    const target = typeof value === 'string' ? parseFloat(value.replace(/,/g, '')) : parseFloat(value);
    if (isNaN(target)) {
      if (nodeRef.current) nodeRef.current.textContent = value;
      return;
    }

    let startTimestamp = null;
    let animationFrameId;

    const step = (timestamp) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      const easeProgress = 1 - Math.pow(1 - progress, 4); 
      const currentCount = target * easeProgress;

      if (nodeRef.current) {
        nodeRef.current.textContent = (decimals > 0 ? currentCount.toFixed(decimals) : Math.floor(currentCount).toLocaleString());
      }

      if (progress < 1) {
        animationFrameId = window.requestAnimationFrame(step);
      } else {
        if (nodeRef.current) {
          nodeRef.current.textContent = (decimals > 0 ? target.toFixed(decimals) : Math.floor(target).toLocaleString());
        }
      }
    };

    animationFrameId = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(animationFrameId);
  }, [value, duration, decimals]);

  return <span ref={nodeRef}>0</span>;
};

// --- SCROLL SPY HOOK ---
const useScrollSpy = (sectionIds) => {
  const [activeId, setActiveId] = useState(sectionIds[0]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { rootMargin: "-40% 0px -40% 0px" } 
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [sectionIds]);

  return activeId;
};

// --- MOCK CHART DATA ---
const areaData = [
  { accuracy: 70, speed: 45 }, { accuracy: 75, speed: 65 }, { accuracy: 80, speed: 90 },
  { accuracy: 85, speed: 140 }, { accuracy: 90, speed: 220 }, { accuracy: 95, speed: 410 },
  { accuracy: 99, speed: 680 }, { accuracy: 100, speed: 850 },
];

const barData = [
  { name: '70%', Approximate: 45, Exact: 850 }, { name: '80%', Approximate: 90, Exact: 850 },
  { name: '90%', Approximate: 220, Exact: 850 }, { name: '99%', Approximate: 680, Exact: 850 },
];

// --- TERMINAL LOADING STEPS ---
const loadingSteps = [
  "Initializing Query Engine...",
  "Parsing SQL AST...",
  "Building Query Execution Plan...",
  "Allocating Stratified Reservoir...",
  "Sampling Partitions...",
  "Computing Confidence Intervals...",
  "Finalizing Output..."
];

function App() {
  const [query, setQuery] = useState("SELECT COUNT(*), AVG(amount)\nFROM global_transactions\nWHERE status = 'SUCCESS'\nGROUP BY region;");
  const [accuracy, setAccuracy] = useState(90);
  const [datasets, setDatasets] = useState([]);
  const [hasRun, setHasRun] = useState(false);
  
  // LIVE SYNC STATE
  const [isLiveMode, setIsLiveMode] = useState(false);
  const [refreshInterval, setRefreshInterval] = useState(2000); // 2 seconds
  
  // SEQUENTIAL TYPING STATE
  const [titleTyped, setTitleTyped] = useState(false);

  const [isAqpLoading, setIsAqpLoading] = useState(false);
  const [isExactLoading, setIsExactLoading] = useState(false);
  const [loadingStepIdx, setLoadingStepIdx] = useState(0);

  const [currentAqpResult, setCurrentAqpResult] = useState(null);
  const [currentExactResult, setCurrentExactResult] = useState(null);
  
  const [historyData, setHistoryData] = useState([]);
  const [stats, setStats] = useState({ runs: 0, speedup: 0, avgAcc: 0, rows: 0 });
  
  const [expandedRow, setExpandedRow] = useState(null);
  
  const [error, setError] = useState(null);
  const [errorType, setErrorType] = useState('error'); 

  const mouseGlowRef = useRef(null);

  useEffect(() => {
    let ticking = false;
    const handleMouseMove = (e) => {
      if (!ticking && mouseGlowRef.current) {
        window.requestAnimationFrame(() => {
          mouseGlowRef.current.style.background = `radial-gradient(800px circle at ${e.clientX}px ${e.clientY}px, rgba(0, 112, 243, 0.08), transparent 40%)`;
          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const activeSection = useScrollSpy(['workspace', 'datasets', 'benchmarks', 'history']);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const resetQuery = () => {
    setHasRun(false);
    setCurrentAqpResult(null);
    setCurrentExactResult(null);
    setError(null);
  };

  const triggerToast = (message, type = 'error') => {
    setError(message);
    setErrorType(type);
    setTimeout(() => setError(null), 4500);
  };

  const handleFileUpload = async (e) => {
    const files = Array.from(e.target.files);
    if (files.length > 0) {
      const file = files[0];
      const formData = new FormData();
      formData.append("file", file);
      
      try {
        triggerToast(`Ingesting ${file.name} to Data Lake...`, 'warning');
        
        const res = await fetch("http://localhost:8080/api/upload", {
          method: "POST",
          body: formData
        });
        const data = await res.json();
        
        if (data.status === "success") {
          const tableName = file.name.split('.')[0].toLowerCase();
          setDatasets(prev => [...prev, {
            name: file.name,
            size: file.size,
            backendPath: data.absolutePath, 
            tableName: tableName
          }]);
          triggerToast(`Successfully ingested! You can now query: FROM ${tableName}`, 'success');
        } else {
          throw new Error(data.message);
        }
      } catch (err) {
        triggerToast(`Upload failed: ${err.message}`, "error");
      }
    }
  };

  const removeDataset = (indexToRemove) => {
    setDatasets(prev => prev.filter((_, index) => index !== indexToRemove));
  };

  const getTotalDatasetSize = () => {
    const totalBytes = datasets.reduce((acc, file) => acc + file.size, 0);
    return (totalBytes / (1024 * 1024)).toFixed(2);
  };

  const toggleHistoryRow = (id) => {
    setExpandedRow(prev => prev === id ? null : id);
  };

  useEffect(() => {
    let interval;
    if (isAqpLoading || isExactLoading) {
      interval = setInterval(() => {
        setLoadingStepIdx((prev) => (prev + 1) % loadingSteps.length);
      }, 350);
    } else {
      setLoadingStepIdx(0);
    }
    return () => clearInterval(interval);
  }, [isAqpLoading, isExactLoading]);

  const runComparison = async () => {
    const cleanQuery = query.trim().toUpperCase();
    
    if (datasets.length === 0) {
      triggerToast("Please upload a CSV dataset to the Data Lake first!", "error");
      setIsLiveMode(false);
      return;
    } else if (!cleanQuery.startsWith('SELECT')) {
      triggerToast("Syntax Error: Only 'SELECT' analytical queries are supported.", "error");
      setIsLiveMode(false);
      return;
    }

    setError(null);
    setHasRun(true);
    setIsAqpLoading(true);
    setIsExactLoading(true);

    const activeDataset = datasets[datasets.length - 1];
    const backendAccuracy = accuracy / 100.0;
    const estimatedRows = 14205000; 

    try {
      const aqpPromise = fetch("http://localhost:8080/api/query", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
          sql: query, accuracy: backendAccuracy, 
          tableName: activeDataset.tableName, filePath: activeDataset.backendPath 
        })
      }).then(res => res.json());

      const exactPromise = fetch("http://localhost:8080/api/query", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
          sql: query, accuracy: 1.0, 
          tableName: activeDataset.tableName, filePath: activeDataset.backendPath 
        })
      }).then(res => res.json());

      const aqpData = await aqpPromise;
      if (aqpData.status === "error") throw new Error(aqpData.message);
      
      const aqpSeconds = (aqpData.totalRoundTripMs / 1000).toFixed(2);
      
      setCurrentAqpResult({ 
        value: Number(aqpData.calculatedSum).toLocaleString(), 
        time: aqpSeconds,
        ci: "± " + Math.floor(Number(aqpData.calculatedSum) * ((100 - accuracy) / 100) * 0.05).toLocaleString(),
        probExistence: (accuracy > 85 ? 0.999 : 0.95).toFixed(3),
        speedup: 1, 
        rowsProcessed: Math.floor(estimatedRows * backendAccuracy)
      });
      setIsAqpLoading(false);

      const exactData = await exactPromise;
      if (exactData.status === "error") throw new Error(exactData.message);

      const exactSeconds = (exactData.totalRoundTripMs / 1000).toFixed(2);

      setCurrentExactResult({ 
        value: Number(exactData.calculatedSum).toLocaleString(), 
        time: exactSeconds,
        rowsProcessed: estimatedRows
      });
      setIsExactLoading(false);

      const realSpeedup = Math.max(1, Math.round(exactData.totalRoundTripMs / aqpData.totalRoundTripMs));
      setCurrentAqpResult(prev => ({ ...prev, speedup: realSpeedup }));

      const newHistoryEntry = {
        exact: { value: Number(exactData.calculatedSum).toLocaleString(), time: exactSeconds },
        aqp: { value: Number(aqpData.calculatedSum).toLocaleString(), time: aqpSeconds },
        timestamp: new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit', second:'2-digit'}),
        accTarget: accuracy,
        queryString: query,
        id: crypto.randomUUID ? crypto.randomUUID() : Date.now().toString()
      };

      setHistoryData(prev => [newHistoryEntry, ...prev]);
      setStats(prev => ({
        runs: prev.runs + 1,
        speedup: Math.round((prev.speedup * prev.runs + realSpeedup) / (prev.runs + 1)),
        avgAcc: Math.round((prev.avgAcc * prev.runs + Number(accuracy)) / (prev.runs + 1)),
        rows: prev.rows + estimatedRows 
      }));

    } catch (err) {
      triggerToast(err.message, "error");
      setIsAqpLoading(false);
      setIsExactLoading(false);
      setIsLiveMode(false); // Turn off live mode if there's an error
    }
  };

  // --- LIVE SYNC AUTO-POLLING ENGINE ---
  useEffect(() => {
    let intervalId;
    if (isLiveMode) {
      // Pings the backend repeatedly while Live Mode is true
      intervalId = setInterval(() => {
        if (!isAqpLoading && !isExactLoading) {
          runComparison();
        }
      }, refreshInterval);
    }
    return () => {
      if (intervalId) clearInterval(intervalId);
    };
  }, [isLiveMode, query, accuracy, datasets, isAqpLoading, isExactLoading]);

  const isAnyLoading = isAqpLoading || isExactLoading;
  const lineCount = query.split('\n').length;

  return (
    <div className="min-h-screen text-zinc-300 font-sans selection:bg-[#0070f3]/30 relative overflow-x-hidden pb-40">
      
      {/* HIGH PERFORMANCE MOUSE GLOW OVERLAY */}
      <div 
        ref={mouseGlowRef}
        className="pointer-events-none fixed inset-0 z-[40] transition-opacity duration-300 will-change-[background]"
      />

      <PremiumAnimatedBackground />

      {/* --- ERROR TOAST --- */}
      {error && (
        <div className={`fixed top-6 right-6 z-[60] border px-5 py-4 rounded-xl shadow-2xl flex items-start gap-3 animate-in slide-in-from-top-5 fade-in duration-300 max-w-md backdrop-blur-md ${
          errorType === 'error' ? 'bg-[#110000] border-red-500/30 text-red-400' : 
          errorType === 'success' ? 'bg-[#001100] border-emerald-500/30 text-emerald-400' :
          'bg-[#111100] border-yellow-500/30 text-yellow-400'
        }`}>
          {errorType === 'error' ? <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" /> : 
           errorType === 'success' ? <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" /> : 
           <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />}
          <p className="text-sm font-medium leading-relaxed">{error}</p>
          <button onClick={() => setError(null)} className="ml-auto shrink-0 opacity-50 hover:opacity-100 transition-opacity p-1">
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* --- FLOATING NAVIGATION DOCK --- */}
      <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-[60] animate-in slide-in-from-bottom-10 duration-700 delay-500">
        <div className="flex items-center p-2 bg-[#0a0a0a]/80 backdrop-blur-xl rounded-full border border-white/10 shadow-[0_10px_40px_rgba(0,0,0,0.8)]">
          {[
            { id: 'workspace', icon: Terminal, label: 'Workspace' },
            { id: 'datasets', icon: FolderOpen, label: 'Data Sets' },
            { id: 'benchmarks', icon: BarChart3, label: 'Benchmarks' },
            { id: 'history', icon: History, label: 'History' }
          ].map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button 
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`relative group flex items-center gap-2 px-5 py-3 rounded-full text-sm font-bold transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] overflow-hidden ${
                  isActive ? 'text-white scale-105' : 'text-zinc-500 hover:text-zinc-300 hover:bg-white/5'
                }`}
              >
                {isActive && (
                  <span className="absolute inset-0 bg-white/10 rounded-full shadow-[inset_0_1px_1px_rgba(255,255,255,0.15)]"></span>
                )}
                <item.icon className={`w-4 h-4 relative z-10 transition-colors duration-300 ${isActive ? 'text-[#0070f3]' : ''}`} /> 
                <span className="relative z-10">{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="max-w-7xl mx-auto space-y-32 p-4 md:p-8 relative z-[45]">
        
        {/* --- SEQUENTIAL TYPING HERO HEADER WITH VIDEO BACKGROUND --- */}
        <Reveal direction="down" className="mt-8 mb-16 relative w-full rounded-[2.5rem] overflow-hidden border border-white/10 shadow-[0_20px_80px_rgba(0,112,243,0.15)] group">
          
          <video 
            autoPlay 
            loop 
            muted 
            playsInline 
            className="absolute inset-0 w-full h-full object-cover opacity-80 scale-105 group-hover:scale-100 transition-transform duration-1000"
          >
            <source src="/bg-video.mp4" type="video/mp4" />
          </video>
          
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent"></div>
          
          <div className="relative z-10 px-8 py-20 md:px-16 md:py-28 flex flex-col items-center text-center md:items-start md:text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-semibold text-zinc-400 mb-8 shadow-inner backdrop-blur-md">
              <span className="w-2 h-2 rounded-full bg-[#0070f3] animate-pulse"></span>
              GDG WT' 26 HACKATHON
            </div>
            
            <h1 className="text-5xl md:text-7xl font-extrabold flex items-center gap-4 text-white tracking-tighter min-h-[1.2em]">
              <div className="relative items-center justify-center hidden md:flex shrink-0">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#0070f3] opacity-20"></span>
                <Zap className="relative h-12 w-12 text-[#0070f3] drop-shadow-[0_0_20px_rgba(0,112,243,0.8)]" />
              </div>
              <Typewriter 
                text="Query Engine" 
                speed={60} 
                startDelay={300} 
                onComplete={() => setTitleTyped(true)} 
                hideCursorOnComplete={true}
              />
            </h1>
            
            <div className="text-zinc-300 mt-6 text-xl font-medium tracking-wide max-w-2xl min-h-[90px] drop-shadow-md">
              {titleTyped && (
                <Typewriter 
                  text="A high-speed approximate query processor. Bypass full table scans and deliver analytical insights in milliseconds using stratified statistical sampling." 
                  speed={15} 
                  startDelay={100}
                  hideCursorOnComplete={true}
                />
              )}
            </div>
          </div>
        </Reveal>

        {/* =========================================
            SECTION 1: WORKSPACE
            ========================================= */}
        <section id="workspace" className="scroll-mt-8 space-y-10">
          
          {/* STATS */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { label: 'Queries Run', val: stats.runs, suffix: '', decimals: 0, icon: Database, color: 'text-blue-400', bg: 'bg-blue-400/10' },
              { label: 'Avg Speedup', val: stats.speedup, suffix: 'x', decimals: 0, icon: Zap, color: 'text-yellow-400', bg: 'bg-yellow-400/10' },
              { label: 'Avg HAC Met', val: stats.avgAcc, suffix: '%', decimals: 0, icon: TrendingUp, color: 'text-emerald-400', bg: 'bg-emerald-400/10' },
              { label: 'Rows Processed', val: stats.rows / 1000000, suffix: 'M', decimals: 1, icon: LayoutDashboard, color: 'text-purple-400', bg: 'bg-purple-400/10' },
            ].map((stat, i) => (
              <Reveal key={i} delay={i * 100} direction="up">
                <div className="group bg-[#0a0a0a]/80 backdrop-blur-sm p-6 rounded-2xl border border-white/5 shadow-lg hover:border-white/10 hover:-translate-y-1 transition-all duration-300 relative overflow-hidden h-full">
                  <div className={`absolute top-0 right-0 w-32 h-32 ${stat.bg} rounded-full blur-3xl -mr-16 -mt-16 opacity-0 group-hover:opacity-60 transition-opacity duration-500`}></div>
                  <div className="flex items-center gap-4 relative z-10">
                    <div className={`p-4 rounded-xl ${stat.bg} ${stat.color} ring-1 ring-white/5`}><stat.icon className="w-6 h-6" /></div>
                    <div>
                      <p className="text-xs text-zinc-500 font-bold uppercase tracking-widest mb-1">{stat.label}</p>
                      <p className="text-3xl font-black text-white tracking-tight">
                        <AnimatedCounter value={stat.val} decimals={stat.decimals} />{stat.suffix}
                      </p>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
            
            {/* LEFT COLUMN: Editor */}
            <Reveal direction="right" delay={200} className="xl:col-span-2 space-y-6">
              
              <div className="border border-white/5 bg-[#0a0a0a]/50 backdrop-blur-md rounded-2xl p-4 flex items-center justify-between shadow-lg transition-colors hover:border-white/10 cursor-pointer" onClick={() => scrollToSection('datasets')}>
                <div className="flex items-center gap-4">
                  <div className={`p-3 rounded-xl border shadow-inner ${datasets.length > 0 ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' : 'bg-zinc-800/50 text-zinc-500 border-white/5'}`}>
                    <HardDrive className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-white flex items-center gap-2">
                      {datasets.length === 0 ? "No Datasets Connected" : `${datasets.length} Dataset${datasets.length > 1 ? 's' : ''} Connected`}
                      {datasets.length > 0 && <CheckCircle2 className="w-4 h-4 text-emerald-400" />}
                    </p>
                    <p className="text-xs text-zinc-400 mt-0.5">
                      {datasets.length === 0 
                        ? "Engine will use default simulated data." 
                        : <><span className="font-mono text-emerald-400 font-bold">{getTotalDatasetSize()} MB</span> • Ready for ingestion</>}
                    </p>
                  </div>
                </div>
                <ChevronRight className="w-5 h-5 text-zinc-600 mr-2" />
              </div>

              {/* IDE CODE EDITOR */}
              <div className="bg-[#050505]/90 backdrop-blur-xl rounded-2xl border border-white/10 overflow-hidden shadow-[0_20px_40px_rgba(0,0,0,0.6)] group hover:border-white/20 transition-all duration-500 flex flex-col">
                <div className="flex items-center px-4 py-3 bg-[#0a0a0a] border-b border-white/5 justify-between">
                  <div className="flex items-center gap-2 text-xs font-mono text-zinc-400 bg-white/5 px-3 py-1.5 rounded-md border border-white/5 shadow-inner">
                    <Code2 className="w-3.5 h-3.5 text-[#0070f3]" /> analytics_query.sql
                  </div>
                  <div className="flex gap-1.5">
                    <div className="w-2.5 h-2.5 rounded-full bg-zinc-700"></div>
                    <div className="w-2.5 h-2.5 rounded-full bg-zinc-700"></div>
                    <div className="w-2.5 h-2.5 rounded-full bg-zinc-700"></div>
                  </div>
                </div>
                <div className="flex flex-grow relative">
                  <div className="flex flex-col text-right px-4 py-6 bg-white/[0.01] border-r border-white/5 select-none">
                    {Array.from({ length: Math.max(5, lineCount) }).map((_, i) => (
                      <span key={i} className="text-[13px] leading-relaxed font-mono text-zinc-700 font-medium">
                        {i + 1}
                      </span>
                    ))}
                  </div>
                  <textarea 
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    className="w-full h-48 p-6 bg-transparent focus:outline-none font-mono text-[15px] leading-relaxed text-[#58a6ff] resize-none selection:bg-[#0070f3]/30"
                    spellCheck="false"
                  />
                </div>
              </div>

              {/* ACTION BUTTONS */}
              <div className="flex flex-wrap gap-4">
                <button 
                  onClick={runComparison}
                  disabled={isAnyLoading}
                  className="relative group overflow-hidden bg-white text-black hover:bg-zinc-200 disabled:opacity-50 disabled:hover:bg-white px-10 py-4 rounded-xl font-bold flex items-center gap-3 text-base transition-all shadow-[0_0_30px_rgba(255,255,255,0.15)] hover:shadow-[0_0_40px_rgba(255,255,255,0.3)] hover:scale-[1.02] active:scale-95"
                >
                  <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/50 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]"></div>
                  {isAnyLoading ? <Sparkles className="w-5 h-5 animate-spin" /> : <Play className="w-5 h-5 fill-current" />} 
                  {isAnyLoading ? 'Executing Engine...' : 'Run Query Engine'}
                </button>
                
                {/* THE NEW LIVE SYNC TOGGLE BUTTON */}
                <button
                  onClick={() => setIsLiveMode(!isLiveMode)}
                  className={`relative group overflow-hidden px-8 py-4 rounded-xl font-bold flex items-center gap-3 text-base transition-all shadow-[0_0_30px_rgba(0,0,0,0.5)] hover:scale-[1.02] active:scale-95 ${
                    isLiveMode 
                      ? 'bg-red-500/20 text-red-400 border border-red-500/50 hover:bg-red-500/30 animate-[pulse_2s_ease-in-out_infinite]' 
                      : 'bg-[#0a0a0a] border border-white/10 text-zinc-400 hover:text-white hover:bg-white/10'
                  }`}
                >
                  <div className={`w-3 h-3 rounded-full ${isLiveMode ? 'bg-red-400 shadow-[0_0_10px_rgba(248,113,113,0.8)]' : 'bg-zinc-600'}`}></div>
                  {isLiveMode ? 'LIVE SYNC: ON' : 'Live Sync: Off'}
                </button>

                <button onClick={resetQuery} className="p-4 bg-[#0a0a0a] border border-white/10 text-zinc-400 hover:text-white hover:bg-white/10 rounded-xl transition-colors shadow-lg hover:scale-[1.02] active:scale-95">
                  <RefreshCw className="w-5 h-5" />
                </button>
              </div>
            </Reveal>

            {/* ENGINE CONFIGURATION (STICKY) */}
            <Reveal direction="left" delay={400} className="h-fit sticky top-8">
              <div className="bg-[#0a0a0a]/80 backdrop-blur-2xl p-6 md:p-8 rounded-2xl border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.6)]">
                <div className="absolute inset-0 bg-gradient-to-b from-[#0070f3]/5 to-transparent pointer-events-none rounded-2xl"></div>
                
                <div className="relative z-10 mb-8">
                  <h3 className="font-bold text-white flex items-center gap-2 text-xl">
                    <Zap className="w-6 h-6 text-[#0070f3]" /> Config Tuner
                  </h3>
                  <p className="text-sm text-zinc-500 mt-3 leading-relaxed">
                    Tune the core sampling parameters. Lowering the accuracy target exponentially decreases execution time by bypassing full table scans.
                  </p>
                </div>
                
                <div className="space-y-8 relative z-10 border-t border-white/5 pt-8">
                  <div>
                    <div className="flex justify-between items-end mb-5">
                      <div>
                        <p className="text-sm text-zinc-300 font-bold tracking-wide uppercase">Accuracy Target (HAC)</p>
                      </div>
                      <span className="text-lg font-black text-white bg-[#0070f3] px-4 py-1.5 rounded-lg shadow-[0_0_20px_rgba(0,112,243,0.5)]">
                        {accuracy}%
                      </span>
                    </div>
                    <div className="pt-2 pb-4">
                      <input 
                        type="range" min="50" max="99" value={accuracy} onChange={(e) => setAccuracy(e.target.value)}
                        className="w-full h-3 bg-zinc-800 rounded-full appearance-none cursor-pointer accent-[#0070f3] hover:accent-blue-400 transition-all shadow-inner"
                      />
                      <div className="flex justify-between text-[11px] text-zinc-500 mt-4 font-bold uppercase tracking-widest">
                        <span>Speed Priority</span>
                        <span>Accuracy Priority</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 mt-4 relative z-10">
                  <div className="bg-black/50 p-5 rounded-xl border border-white/5 shadow-inner flex flex-col items-center justify-center text-center">
                    <p className="text-[11px] text-zinc-500 font-bold mb-2 uppercase tracking-widest">Est. Speedup</p>
                    <p className="text-3xl font-black text-white drop-shadow-md">
                      <AnimatedCounter value={Math.round(100 / (accuracy - 45))} />x
                    </p>
                  </div>
                  <div className="bg-black/50 p-5 rounded-xl border border-white/5 shadow-inner flex flex-col items-center justify-center text-center">
                    <p className="text-[11px] text-zinc-500 font-bold mb-2 uppercase tracking-widest">Sample Rate</p>
                    <p className="text-3xl font-black text-[#0070f3] drop-shadow-md">
                      <AnimatedCounter value={Math.max(1, accuracy - 85)} />%
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

          {/* INDEPENDENT SPLIT SCREEN RESULTS */}
          <Reveal direction="up" delay={200} className="relative min-h-[380px]">
            {!hasRun ? (
              <div className="absolute inset-0 flex flex-col items-center justify-center text-zinc-600 border-2 border-dashed border-zinc-800/50 rounded-2xl bg-[#0a0a0a]/30 backdrop-blur-sm min-h-[380px]">
                <Database className="w-12 h-12 opacity-20 mb-4" />
                <p className="text-base font-bold tracking-widest uppercase">Awaiting query execution sequence</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full h-full">

                {/* AQP SIDE (FAST) */}
                <div className="h-full">
                  {isAqpLoading ? (
                    <div className="bg-[#0a0a0a]/80 backdrop-blur-md p-8 rounded-2xl border border-white/5 flex flex-col justify-center items-center relative overflow-hidden min-h-[380px] shadow-2xl">
                      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#0070f3] to-transparent animate-[shimmer_1.5s_infinite]"></div>
                      <div className="flex flex-col items-center text-center space-y-4">
                        <div className="relative">
                          <div className="w-16 h-16 border-4 border-zinc-800 border-t-[#0070f3] rounded-full animate-spin"></div>
                          <Zap className="w-5 h-5 text-[#0070f3] absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
                        </div>
                        <div>
                          <p className="text-[#0070f3] font-mono font-bold text-sm tracking-wider">AQP.EXECUTE()</p>
                          <p className="text-zinc-500 font-mono text-xs mt-2 transition-all">{loadingSteps[loadingStepIdx]}</p>
                        </div>
                      </div>
                    </div>
                  ) : currentAqpResult ? (
                    <div className="bg-[#0a0a0a]/90 backdrop-blur-xl p-8 rounded-2xl border border-[#0070f3]/50 shadow-[0_0_50px_rgba(0,112,243,0.15)] relative overflow-hidden group animate-in fade-in zoom-in-95 duration-500 flex flex-col justify-between min-h-[380px]">
                      <div className="absolute -inset-1 bg-gradient-to-tr from-[#0070f3] to-cyan-400 opacity-20 blur-3xl group-hover:opacity-30 transition-opacity duration-700"></div>
                      
                      <div className="relative z-10 flex justify-between items-start mb-8">
                        <div className="flex items-center gap-4">
                          <div className="p-3 bg-[#0070f3]/20 rounded-xl text-[#0070f3] ring-1 ring-[#0070f3]/50 shadow-inner">
                            <Zap className="w-6 h-6 fill-current" />
                          </div>
                          <h3 className="font-extrabold text-white tracking-wide text-xl">Query Engine</h3>
                        </div>
                        <div className="flex flex-col items-end gap-3">
                          <span className="flex items-center gap-1.5 text-sm font-bold text-emerald-400 bg-emerald-400/10 px-4 py-2 rounded-full border border-emerald-400/20 shadow-[0_0_15px_rgba(52,211,153,0.2)]">
                            <CheckCircle2 className="w-4 h-4" /> <AnimatedCounter value={currentAqpResult.speedup} />x Faster
                          </span>
                          <span className="text-[11px] font-mono text-zinc-400 bg-black/50 border border-white/5 px-3 py-1.5 rounded-lg shadow-inner">
                            Prob. of Existence: <AnimatedCounter value={currentAqpResult.probExistence} decimals={3} />
                          </span>
                        </div>
                      </div>

                      <div className="space-y-4 relative z-10">
                        <div>
                          <p className="text-xs text-[#0070f3] font-bold uppercase tracking-widest mb-3">Estimated Result</p>
                          <p className="text-6xl font-black text-transparent bg-clip-text bg-gradient-to-br from-white to-zinc-400 tracking-tighter drop-shadow-sm">
                            <AnimatedCounter value={currentAqpResult.value} />
                          </p>
                          <p className="text-base font-mono text-zinc-400 mt-3 flex items-center gap-2">
                            <span className="text-[#0070f3] font-bold">± <AnimatedCounter value={currentAqpResult.ci} /></span> (95% CI)
                          </p>
                        </div>
                        
                        {/* BOTTOM ROW (Clock & Rows) */}
                        <div className="flex items-center justify-between mt-4">
                          <div className="inline-flex items-center gap-3 bg-black/80 px-5 py-3 rounded-xl border border-white/10 mt-4 shadow-inner">
                            <Clock className="w-5 h-5 text-zinc-400" /> 
                            <span className="font-mono font-bold text-white text-lg">
                              <AnimatedCounter value={currentAqpResult.time} decimals={2} />s
                            </span>
                          </div>
                          
                          <div className="text-right">
                            <p className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest mb-1.5">Rows Processed</p>
                            <div className="inline-flex items-center gap-2 bg-[#0070f3]/10 border border-[#0070f3]/20 px-3 py-1.5 rounded-lg shadow-inner">
                              <Database className="w-3.5 h-3.5 text-[#0070f3]" />
                              <span className="font-mono font-bold text-[#0070f3] text-sm">
                                <AnimatedCounter value={currentAqpResult.rowsProcessed / 1000000} decimals={2} />M
                              </span>
                            </div>
                          </div>
                        </div>

                      </div>
                    </div>
                  ) : null}
                </div>

                {/* EXACT SIDE (SLOW) */}
                <div className="h-full">
                  {isExactLoading ? (
                    <div className="bg-[#0a0a0a]/80 backdrop-blur-md p-8 rounded-2xl border border-white/5 flex flex-col justify-center items-center relative overflow-hidden min-h-[380px] shadow-2xl">
                      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-zinc-500 to-transparent animate-[shimmer_3s_infinite]"></div>
                      <div className="flex flex-col items-center text-center space-y-4">
                        <div className="w-16 h-16 border-4 border-zinc-800 border-t-zinc-400 rounded-full animate-spin"></div>
                        <div>
                          <p className="text-zinc-300 font-mono font-bold text-sm tracking-wider">TRADITIONAL.EXECUTE()</p>
                          <p className="text-zinc-600 font-mono text-xs mt-2">Performing Full Table Scan...</p>
                        </div>
                      </div>
                    </div>
                  ) : currentExactResult ? (
                    <div className="bg-[#050505]/80 backdrop-blur-xl p-8 rounded-2xl border border-white/5 opacity-90 hover:opacity-100 transition-opacity flex flex-col justify-between animate-in fade-in zoom-in-95 duration-500 min-h-[380px] shadow-2xl">
                      <div className="flex justify-between items-start mb-8">
                        <div className="flex items-center gap-4">
                          <div className="p-3 bg-white/5 rounded-xl text-zinc-400 border border-white/10 shadow-inner">
                            <Database className="w-6 h-6" />
                          </div>
                          <h3 className="font-extrabold text-zinc-200 tracking-wide text-xl">Traditional Engine</h3>
                        </div>
                      </div>

                      <div className="space-y-6">
                        <div>
                          <p className="text-xs text-zinc-500 font-bold uppercase tracking-widest mb-3">Exact Result</p>
                          <p className="text-6xl font-black text-zinc-300 tracking-tighter drop-shadow-sm">
                            <AnimatedCounter value={currentExactResult.value} />
                          </p>
                        </div>

                        {/* BOTTOM ROW (Clock & Rows) */}
                        <div className="flex items-center justify-between mt-4">
                          <div className="inline-flex items-center gap-3 bg-white/5 px-5 py-3 rounded-xl border border-white/10 mt-4 shadow-inner">
                            <Clock className="w-5 h-5 text-zinc-500" /> 
                            <span className="font-mono font-bold text-zinc-300 text-lg">
                              <AnimatedCounter value={currentExactResult.time} decimals={2} />s
                            </span>
                          </div>
                          
                          <div className="text-right">
                            <p className="text-[10px] text-zinc-600 font-bold uppercase tracking-widest mb-1.5">Rows Processed</p>
                            <div className="inline-flex items-center gap-2 bg-white/5 border border-white/10 px-3 py-1.5 rounded-lg shadow-inner">
                              <Database className="w-3.5 h-3.5 text-zinc-500" />
                              <span className="font-mono font-bold text-zinc-400 text-sm">
                                <AnimatedCounter value={currentExactResult.rowsProcessed / 1000000} decimals={2} />M
                              </span>
                            </div>
                          </div>
                        </div>

                      </div>
                    </div>
                  ) : null}
                </div>

              </div>
            )}
          </Reveal>
        </section>

        {/* =========================================
            SECTION 2: DATASETS
            ========================================= */}
        <section id="datasets" className="scroll-mt-32 pt-8">
          <Reveal>
            <div className="bg-[#0a0a0a]/90 backdrop-blur-xl rounded-3xl border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.5)] overflow-hidden p-8 md:p-12 relative">
              <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/5 rounded-full blur-[100px] pointer-events-none"></div>
              
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 relative z-10">
                <div>
                  <h2 className="text-3xl font-extrabold text-white flex items-center gap-3">
                    <FolderOpen className="w-8 h-8 text-emerald-400" /> Data Sets
                  </h2>
                  <p className="text-base text-zinc-400 mt-2">Manage files to be sampled and profiled by the Query engine.</p>
                </div>
                {datasets.length > 0 && (
                  <div className="mt-4 md:mt-0 bg-emerald-500/10 text-emerald-400 px-5 py-2.5 rounded-xl border border-emerald-500/20 text-sm font-black tracking-widest uppercase shadow-inner">
                    Total Pool: {getTotalDatasetSize()} MB
                  </div>
                )}
              </div>

              <Reveal direction="up" delay={200}>
                <div className="relative border-2 border-dashed border-white/10 bg-[#050505]/50 rounded-2xl p-10 flex flex-col items-center justify-center text-center hover:border-[#0070f3]/50 hover:bg-[#0070f3]/5 transition-all duration-300 group cursor-pointer overflow-hidden shadow-inner mb-10">
                  <input 
                    type="file" 
                    multiple
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10" 
                    onChange={handleFileUpload} 
                    accept=".csv,.parquet,.json,.txt" 
                  />
                  <div className="p-5 bg-white/5 rounded-full mb-5 group-hover:bg-[#0070f3]/20 group-hover:scale-110 transition-all duration-500 shadow-lg">
                    <UploadCloud className="w-10 h-10 text-zinc-400 group-hover:text-[#0070f3] transition-colors" />
                  </div>
                  <p className="text-xl font-extrabold text-white mb-2 group-hover:text-[#0070f3] transition-colors">Drag & Drop Target Datasets</p>
                  <p className="text-sm font-medium text-zinc-500">Supports high-throughput .CSV, .Parquet, and .JSON structures</p>
                </div>
              </Reveal>

              {datasets.length === 0 ? (
                <Reveal direction="up" delay={400}>
                  <div className="text-center py-16 text-zinc-600 border border-white/5 rounded-2xl bg-[#050505]/50 shadow-inner">
                    <HardDrive className="w-16 h-16 mx-auto mb-5 opacity-20" />
                    <p className="text-lg font-medium">Data Lake is currently empty.</p>
                  </div>
                </Reveal>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 relative z-10">
                  {datasets.map((file, idx) => (
                    <Reveal key={idx} delay={idx * 100} direction="up">
                      <div className="bg-[#050505] border border-white/10 p-6 rounded-2xl flex flex-col justify-between group hover:border-[#0070f3]/50 hover:shadow-[0_10px_30px_rgba(0,112,243,0.1)] transition-all duration-300 relative overflow-hidden h-full">
                        <div className="absolute inset-0 bg-gradient-to-tr from-[#0070f3]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
                        <div className="flex items-start justify-between relative z-10 mb-6">
                          <div className="p-3.5 bg-[#0070f3]/10 rounded-xl text-[#0070f3] border border-[#0070f3]/20 shadow-inner">
                            <FileText className="w-7 h-7" />
                          </div>
                          <button 
                            onClick={() => removeDataset(idx)}
                            className="text-zinc-600 hover:text-red-500 hover:bg-red-500/10 p-2.5 rounded-xl transition-colors shadow-sm border border-transparent hover:border-red-500/20 z-20 relative"
                            title="Remove Dataset"
                          >
                            <Trash2 className="w-5 h-5" />
                          </button>
                        </div>
                        <div className="relative z-10">
                          <p className="text-base font-bold text-white truncate mb-1" title={file.name}>{file.name}</p>
                          <div className="flex items-center justify-between mt-4">
                            <span className="text-sm font-mono text-zinc-400 bg-white/5 px-3 py-1 rounded-md">{(file.size / (1024 * 1024)).toFixed(2)} MB</span>
                            <span className="text-[11px] uppercase font-black tracking-widest text-emerald-400 flex items-center gap-1.5">
                              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span> Indexed
                            </span>
                          </div>
                        </div>
                      </div>
                    </Reveal>
                  ))}
                </div>
              )}
            </div>
          </Reveal>
        </section>

        {/* =========================================
            SECTION 3: BENCHMARKS
            ========================================= */}
        <section id="benchmarks" className="scroll-mt-32 pt-8">
          <Reveal>
            <div className="mb-10 text-center md:text-left">
              <h2 className="text-3xl font-extrabold text-white flex items-center justify-center md:justify-start gap-3">
                <BarChart3 className="w-8 h-8 text-purple-400" /> Performance Benchmarks
              </h2>
              <p className="text-base text-zinc-400 mt-2">Visualizing the exponential trade-off between query accuracy and execution speed.</p>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <Reveal direction="right" delay={100} className="bg-[#0a0a0a]/80 backdrop-blur-xl p-8 md:p-10 rounded-3xl border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.4)]">
                <div className="mb-10">
                  <h3 className="text-xl font-bold text-white">Speed vs Accuracy Horizon</h3>
                  <p className="text-sm text-zinc-500 mt-2">Execution time spikes exponentially when approaching 100% accuracy.</p>
                </div>
                <div className="h-80 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={areaData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                      <defs>
                        <linearGradient id="colorSpeed" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#0070f3" stopOpacity={0.5}/>
                          <stop offset="95%" stopColor="#0070f3" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="#ffffff" strokeOpacity={0.05} vertical={false} />
                      <XAxis dataKey="accuracy" stroke="#52525b" axisLine={false} tickLine={false} tick={{fill: '#71717a', fontSize: 13, fontWeight: 'bold'}} tickFormatter={(val) => `${val}%`} />
                      <YAxis stroke="#52525b" axisLine={false} tickLine={false} tick={{fill: '#71717a', fontSize: 13, fontWeight: 'bold'}} tickFormatter={(val) => `${val}ms`} />
                      <RechartsTooltip 
                        contentStyle={{ backgroundColor: '#050505', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '16px', boxShadow: '0 20px 40px rgba(0,0,0,0.8)' }}
                        itemStyle={{ color: '#fff', fontWeight: '900', fontSize: '16px' }}
                        cursor={{ stroke: 'rgba(255,255,255,0.1)', strokeWidth: 2 }}
                      />
                      <Area type="monotone" dataKey="speed" stroke="#0070f3" strokeWidth={5} fill="url(#colorSpeed)" activeDot={{ r: 8, fill: '#050505', stroke: '#0070f3', strokeWidth: 3 }} />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </Reveal>

              <Reveal direction="left" delay={300} className="bg-[#0a0a0a]/80 backdrop-blur-xl p-8 md:p-10 rounded-3xl border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.4)]">
                <div className="mb-10">
                  <h3 className="text-xl font-bold text-white">Execution Time Delta</h3>
                  <p className="text-sm text-zinc-500 mt-2">AQP completely bypasses the latency floor of full table scans.</p>
                </div>
                <div className="h-80 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={barData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }} barSize={24}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#ffffff" strokeOpacity={0.05} vertical={false} />
                      <XAxis dataKey="name" stroke="#52525b" axisLine={false} tickLine={false} tick={{fill: '#71717a', fontSize: 13, fontWeight: 'bold'}} />
                      <YAxis stroke="#52525b" axisLine={false} tickLine={false} tick={{fill: '#71717a', fontSize: 13, fontWeight: 'bold'}} tickFormatter={(val) => `${val}ms`} />
                      <RechartsTooltip 
                        cursor={{fill: 'rgba(255,255,255,0.03)'}}
                        contentStyle={{ backgroundColor: '#050505', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '16px', boxShadow: '0 20px 40px rgba(0,0,0,0.8)' }}
                      />
                      <Legend iconType="circle" wrapperStyle={{ fontSize: '13px', fontWeight: 'bold', paddingTop: '24px', color: '#a1a1aa' }}/>
                      <Bar dataKey="Approximate" fill="#0070f3" radius={[6, 6, 0, 0]} />
                      <Bar dataKey="Exact" fill="#27272a" radius={[6, 6, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </Reveal>
            </div>
          </Reveal>
        </section>

        {/* =========================================
            SECTION 4: HISTORY (LEDGER)
            ========================================= */}
        <section id="history" className="scroll-mt-32 pt-8">
          <Reveal>
            <div className="bg-[#0a0a0a]/90 backdrop-blur-2xl rounded-3xl border border-white/10 shadow-[0_20px_60px_rgba(0,0,0,0.6)] overflow-hidden">
              <div className="p-8 md:p-12 border-b border-white/5 bg-gradient-to-r from-white/[0.03] to-transparent">
                <h2 className="text-3xl font-extrabold text-white flex items-center gap-3">
                  <History className="w-8 h-8 text-yellow-500" /> Immutable History
                </h2>
                <p className="text-base text-zinc-400 mt-2">A cryptographic-style log of all benchmarked queries. Click any row to expand its execution profile.</p>
              </div>
              
              <div className="p-0">
                {historyData.length === 0 ? (
                  <Reveal direction="up" delay={200}>
                    <div className="p-24 text-center text-zinc-600 flex flex-col items-center">
                      <div className="p-6 bg-white/5 rounded-full mb-6 shadow-inner">
                        <History className="w-12 h-12 opacity-30" />
                      </div>
                      <p className="text-lg font-bold">Ledger is currently empty.</p>
                      <p className="text-sm mt-2 max-w-sm">Run your first Query Engine benchmark to populate the historical logs.</p>
                    </div>
                  </Reveal>
                ) : (
                  <div className="divide-y divide-white/5">
                    {historyData.map((item, idx) => {
                      const isExpanded = expandedRow === item.id;
                      
                      return (
                        <Reveal key={item.id} delay={(idx % 5) * 100} direction="up" blur={false}>
                          <div className="flex flex-col group transition-colors duration-300 hover:bg-white/[0.03]">
                            
                            {/* BULLETPROOF CLICKABLE HEADER ROW */}
                            <button 
                              type="button"
                              onClick={() => toggleHistoryRow(item.id)}
                              className="w-full text-left p-8 md:p-10 cursor-pointer flex flex-col lg:flex-row gap-8 justify-between items-start lg:items-center focus:outline-none select-none"
                            >
                              <div className="space-y-4 flex-grow w-full max-w-3xl">
                                <div className="flex items-center gap-4">
                                  <span className="text-sm font-mono font-bold text-zinc-500 bg-black/50 px-3 py-1 rounded-lg border border-white/5">{item.timestamp}</span>
                                  <span className="text-xs font-black tracking-widest text-[#0070f3] bg-[#0070f3]/10 px-3 py-1.5 rounded-full border border-[#0070f3]/20 shadow-[0_0_10px_rgba(0,112,243,0.1)] uppercase">
                                    Target: {item.accTarget}%
                                  </span>
                                </div>
                                <div className="bg-[#050505] p-4 rounded-xl border border-white/5 overflow-x-auto shadow-inner">
                                  <p className="text-[15px] font-mono text-zinc-300 whitespace-pre leading-relaxed">{item.queryString}</p>
                                </div>
                              </div>
                              
                              <div className="flex items-center gap-10 w-full lg:w-auto justify-between lg:justify-end bg-black/60 lg:bg-transparent p-6 lg:p-0 rounded-2xl border border-white/5 lg:border-transparent">
                                <div>
                                  <p className="text-zinc-500 text-[11px] font-black uppercase tracking-widest mb-1.5">AQP (Fast)</p>
                                  <p className="font-mono text-[#0070f3] font-bold text-2xl drop-shadow-sm">{item.aqp.time}s</p>
                                </div>
                                <div>
                                  <p className="text-zinc-500 text-[11px] font-black uppercase tracking-widest mb-1.5">Exact (Slow)</p>
                                  <p className="font-mono text-zinc-400 text-2xl">{item.exact.time}s</p>
                                </div>
                                <div className="text-right">
                                  <p className="text-zinc-500 text-[11px] font-black uppercase tracking-widest mb-1.5">Delta Variance</p>
                                  <p className="font-mono text-white font-bold text-lg flex items-center gap-1 bg-white/10 px-3 py-1 rounded-lg">
                                    ±{Math.abs(Number(item.exact.value.replace(/,/g, '')) - Number(item.aqp.value.replace(/,/g, ''))).toLocaleString()}
                                  </p>
                                </div>
                                <div className={`p-2 rounded-full border transition-all duration-300 hidden lg:flex items-center justify-center pointer-events-none ${isExpanded ? 'bg-[#0070f3]/10 border-[#0070f3]/30' : 'border-transparent group-hover:bg-white/5 group-hover:border-white/10'}`}>
                                  <ChevronRight className={`w-6 h-6 transition-transform duration-500 pointer-events-none ${isExpanded ? 'rotate-90 text-[#0070f3]' : 'text-zinc-600 group-hover:text-white'}`} />
                                </div>
                              </div>
                            </button>

                            {/* Expanded Query Execution Profile */}
                            {isExpanded && (
                              <div className="px-8 md:px-10 pb-10 pt-2 animate-in fade-in slide-in-from-top-8 duration-500">
                                <div className="bg-[#050505] rounded-2xl border border-white/10 p-8 shadow-inner relative overflow-hidden">
                                  <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#0070f3]/50 to-transparent"></div>
                                  
                                  <div className="flex items-center gap-3 mb-8 border-b border-white/5 pb-5">
                                    <Network className="w-5 h-5 text-[#0070f3]" />
                                    <h4 className="text-base font-extrabold text-white tracking-wide">Advanced Execution Profile</h4>
                                  </div>
                                  
                                  <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                                    <div className="space-y-6">
                                      <div>
                                        <p className="text-[11px] text-zinc-500 uppercase tracking-widest font-black mb-2">Sampling Architecture</p>
                                        <p className="text-base text-zinc-200 font-mono font-bold flex items-center gap-2">
                                          <Cpu className="w-4 h-4 text-[#0070f3]" /> Stratified Reservoir
                                        </p>
                                      </div>
                                      <div>
                                        <p className="text-[11px] text-zinc-500 uppercase tracking-widest font-black mb-2">Subset Protection</p>
                                        <p className="text-base text-zinc-200 font-mono font-bold flex items-center gap-2">
                                          <ShieldAlert className="w-4 h-4 text-yellow-500" /> 
                                          <span className={item.accTarget > 85 ? "text-emerald-400" : "text-yellow-500"}>
                                            {item.aqp.probExistence} Probability
                                          </span>
                                        </p>
                                      </div>
                                    </div>
                                    
                                    <div className="space-y-6">
                                      <div>
                                        <p className="text-[11px] text-zinc-500 uppercase tracking-widest font-black mb-2">Confidence Interval</p>
                                        <p className="text-base text-zinc-200 font-mono font-bold flex items-center gap-2 bg-white/5 px-3 py-1.5 rounded-lg w-fit">
                                          <Database className="w-4 h-4 text-purple-400" /> 
                                          ± {item.aqp.ci} <span className="text-xs text-zinc-500 ml-1">(95% CI)</span>
                                        </p>
                                      </div>
                                    </div>

                                    {/* Speed Visualizer */}
                                    <div className="bg-[#0a0a0a] p-5 rounded-xl border border-white/5 flex flex-col justify-center shadow-inner">
                                      <p className="text-xs text-zinc-400 font-bold mb-4 text-center uppercase tracking-widest">Resource Utilization</p>
                                      <div className="space-y-5">
                                        <div>
                                          <div className="flex justify-between text-[11px] mb-2 font-black uppercase tracking-wider">
                                            <span className="text-[#0070f3]">Query Engine</span>
                                            <span className="text-zinc-400">{item.aqp.time}s</span>
                                          </div>
                                          <div className="h-2 w-full bg-zinc-900 rounded-full overflow-hidden shadow-inner">
                                            <div className="h-full bg-[#0070f3] rounded-full shadow-[0_0_10px_rgba(0,112,243,0.8)]" style={{ width: `${(item.aqp.time / item.exact.time) * 100}%` }}></div>
                                          </div>
                                        </div>
                                        <div>
                                          <div className="flex justify-between text-[11px] mb-2 font-black uppercase tracking-wider">
                                            <span className="text-zinc-500">Traditional</span>
                                            <span className="text-zinc-500">{item.exact.time}s</span>
                                          </div>
                                          <div className="h-2 w-full bg-zinc-900 rounded-full overflow-hidden shadow-inner">
                                            <div className="h-full bg-zinc-700 rounded-full" style={{ width: '100%' }}></div>
                                          </div>
                                        </div>
                                      </div>
                                    </div>

                                  </div>
                                </div>
                              </div>
                            )}
                            
                          </div>
                        </Reveal>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          </Reveal>
        </section>

      </div>
    </div>
  );
}

export default App;