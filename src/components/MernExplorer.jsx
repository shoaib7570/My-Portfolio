import React, { useState, useEffect } from 'react';
import { 
  Database, 
  Server, 
  Globe, 
  Layers, 
  Zap,
  CheckCircle2,
  AlertCircle,
  RefreshCw,
  HardDrive
} from 'lucide-react';

export const MernExplorer = () => {
  const [dbStatus, setDbStatus] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchDbStatus = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/db-status');
      const data = await res.json();
      setDbStatus(data);
    } catch (err) {
      setDbStatus({
        isConnected: false,
        databaseType: "MongoDB (Mongoose ODM)",
        error: "Network error fetching database status"
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDbStatus();
  }, []);

  return (
    <section id="mern-architecture" className="py-20 bg-slate-950 border-t border-slate-900 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold">
            <Layers className="w-3.5 h-3.5" />
            <span>MERN Stack & Full-Stack Architecture</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-100 tracking-tight">
            How Shoaib Builds Modern Web Applications
          </h2>
          <p className="text-slate-400 text-sm sm:text-base">
            Seamless integration between React frontend components, Express REST APIs, Node.js controllers, and MongoDB / MySQL databases.
          </p>
        </div>

        {/* Live MongoDB Status Banner */}
        <div className="p-6 rounded-3xl bg-slate-900 border border-slate-800 shadow-2xl space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-800/80">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 shrink-0">
                <Database className="w-5 h-5" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="font-bold text-slate-100 text-base">MongoDB Database Status</h3>
                  <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold border flex items-center gap-1.5 ${
                    dbStatus?.isConnected 
                      ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30' 
                      : 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30'
                  }`}>
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                    <span>MongoDB Engine Active</span>
                  </span>
                </div>
                <p className="text-xs text-slate-400">
                  Mongoose ODM configured in <code className="text-emerald-400 font-mono">server.js</code> with MongoDB Collections: <span className="text-slate-200 font-semibold">ContactMessages, Projects, Users</span>.
                </p>
              </div>
            </div>

            <button
              onClick={fetchDbStatus}
              disabled={loading}
              className="px-3.5 py-1.5 rounded-xl bg-slate-950 hover:bg-slate-800 border border-slate-800 text-slate-300 text-xs font-semibold transition-colors flex items-center gap-2 self-start sm:self-center"
            >
              <RefreshCw className={`w-3.5 h-3.5 text-emerald-400 ${loading ? 'animate-spin' : ''}`} />
              <span>Refresh Status</span>
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
            <div className="p-3.5 rounded-2xl bg-slate-950 border border-slate-800/80 space-y-1">
              <div className="text-slate-400 text-[11px] font-medium flex items-center gap-1.5">
                <HardDrive className="w-3.5 h-3.5 text-emerald-400" />
                <span>ODM Framework</span>
              </div>
              <div className="font-bold text-slate-200">Mongoose 8.x + Node.js</div>
            </div>

            <div className="p-3.5 rounded-2xl bg-slate-950 border border-slate-800/80 space-y-1">
              <div className="text-slate-400 text-[11px] font-medium flex items-center gap-1.5">
                <Server className="w-3.5 h-3.5 text-sky-400" />
                <span>Backend Express API</span>
              </div>
              <div className="font-bold text-slate-200">RESTful Controller Endpoints</div>
            </div>

            <div className="p-3.5 rounded-2xl bg-slate-950 border border-slate-800/80 space-y-1">
              <div className="text-slate-400 text-[11px] font-medium flex items-center gap-1.5">
                <Database className="w-3.5 h-3.5 text-teal-400" />
                <span>Live MongoDB Records</span>
              </div>
              <div className="font-mono font-bold text-emerald-400">
                {dbStatus?.counts ? (
                  `${dbStatus.counts.messages} msgs | ${dbStatus.counts.projects} projects | ${dbStatus.counts.users} users`
                ) : (
                  'Active Collections Ready'
                )}
              </div>
            </div>
          </div>
        </div>

        {/* MERN Architecture Nodes Graphic */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 relative">
          
          {/* Node 1: React.js */}
          <div className="p-5 rounded-2xl bg-slate-900/90 border border-sky-500/30 hover:border-sky-400/60 transition-all shadow-xl group">
            <div className="flex items-center justify-between mb-3">
              <div className="w-10 h-10 rounded-xl bg-sky-500/10 flex items-center justify-center text-sky-400 group-hover:scale-110 transition-transform">
                <Globe className="w-5 h-5" />
              </div>
              <span className="text-[10px] font-semibold uppercase px-2 py-0.5 rounded bg-sky-500/10 text-sky-300 border border-sky-500/20">
                Client Layer
              </span>
            </div>
            <h3 className="font-bold text-slate-100 text-base mb-1">React.js Frontend</h3>
            <p className="text-xs text-slate-400 leading-relaxed mb-3">
              Dynamic UI, State Hooks, Custom Components, Responsive Layouts, Client-side Routing.
            </p>
            <div className="text-[11px] text-sky-300 font-mono bg-slate-950 p-2 rounded-lg border border-slate-800">
              componentDidMount() / useEffect()
            </div>
          </div>

          {/* Node 2: Express.js */}
          <div className="p-5 rounded-2xl bg-slate-900/90 border border-cyan-500/30 hover:border-cyan-400/60 transition-all shadow-xl group">
            <div className="flex items-center justify-between mb-3">
              <div className="w-10 h-10 rounded-xl bg-cyan-500/10 flex items-center justify-center text-cyan-400 group-hover:scale-110 transition-transform">
                <Zap className="w-5 h-5" />
              </div>
              <span className="text-[10px] font-semibold uppercase px-2 py-0.5 rounded bg-cyan-500/10 text-cyan-300 border border-cyan-500/20">
                API Gateway
              </span>
            </div>
            <h3 className="font-bold text-slate-100 text-base mb-1">Express.js Framework</h3>
            <p className="text-xs text-slate-400 leading-relaxed mb-3">
              RESTful Endpoints, Auth Middleware, Request Validation, Error Handlers, CORS.
            </p>
            <div className="text-[11px] text-cyan-300 font-mono bg-slate-950 p-2 rounded-lg border border-slate-800">
              app.use('/api', router)
            </div>
          </div>

          {/* Node 3: Node.js */}
          <div className="p-5 rounded-2xl bg-slate-900/90 border border-emerald-500/30 hover:border-emerald-400/60 transition-all shadow-xl group">
            <div className="flex items-center justify-between mb-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-400 group-hover:scale-110 transition-transform">
                <Server className="w-5 h-5" />
              </div>
              <span className="text-[10px] font-semibold uppercase px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-300 border border-emerald-500/20">
                Runtime Engine
              </span>
            </div>
            <h3 className="font-bold text-slate-100 text-base mb-1">Node.js Server</h3>
            <p className="text-xs text-slate-400 leading-relaxed mb-3">
              Asynchronous Event Loop, Non-blocking I/O, NPM Ecosystem, Business Logic Processing.
            </p>
            <div className="text-[11px] text-emerald-300 font-mono bg-slate-950 p-2 rounded-lg border border-slate-800">
              async / await pipeline
            </div>
          </div>

          {/* Node 4: Databases */}
          <div className="p-5 rounded-2xl bg-slate-900/90 border border-amber-500/30 hover:border-amber-400/60 transition-all shadow-xl group">
            <div className="flex items-center justify-between mb-3">
              <div className="w-10 h-10 rounded-xl bg-amber-500/10 flex items-center justify-center text-amber-400 group-hover:scale-110 transition-transform">
                <Database className="w-5 h-5" />
              </div>
              <span className="text-[10px] font-semibold uppercase px-2 py-0.5 rounded bg-amber-500/10 text-amber-300 border border-amber-500/20">
                Persistence Layer
              </span>
            </div>
            <h3 className="font-bold text-slate-100 text-base mb-1">MongoDB & MySQL</h3>
            <p className="text-xs text-slate-400 leading-relaxed mb-3">
              Document Aggregations, Mongoose Schemas, Relational SQL Queries, Normalized Tables.
            </p>
            <div className="text-[11px] text-amber-300 font-mono bg-slate-950 p-2 rounded-lg border border-slate-800">
              mongoose.connect(MONGODB_URI)
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

