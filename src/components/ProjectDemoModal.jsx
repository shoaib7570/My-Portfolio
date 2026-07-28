import React, { useState } from 'react';
import { 
  X, 
  ShoppingBag, 
  Search, 
  Heart, 
  ShoppingCart, 
  CheckCircle2, 
  Briefcase, 
  User, 
  Plus, 
  Trash2, 
  CreditCard,
  Building2,
  MapPin,
  Clock,
  Sparkles
} from 'lucide-react';
import { getTechBadgeConfig } from './Projects';

export const ProjectDemoModal = ({ project, onClose }) => {
  if (!project) return null;

  // State for Explore Express E-Commerce Simulator
  const [ecomSearch, setEcomSearch] = useState('');
  const [ecomCategory, setEcomCategory] = useState('All');
  const [cartItems, setCartItems] = useState([
    { id: 101, title: 'Wireless Noise-Canceling Headphones', price: 129.99, qty: 1 }
  ]);
  const [wishlist, setWishlist] = useState([102]);
  const [orderPlaced, setOrderPlaced] = useState(null);

  const sampleProducts = [
    { id: 101, title: 'Wireless Noise-Canceling Headphones', category: 'Electronics', price: 129.99, rating: '4.8' },
    { id: 102, title: 'Ergonomic Developer Keyboard (RGB)', category: 'Electronics', price: 89.50, rating: '4.9' },
    { id: 103, title: 'Ultra-Wide 27-inch 4K Monitor', category: 'Hardware', price: 349.00, rating: '4.7' },
    { id: 104, title: 'Full-Stack Developer Hoodie (Black)', category: 'Apparel', price: 45.00, rating: '4.9' },
    { id: 105, title: 'Smart Fitness Band & Tracker', category: 'Gadgets', price: 59.99, rating: '4.6' },
  ];

  const filteredProducts = sampleProducts.filter(p => {
    const matchesSearch = p.title.toLowerCase().includes(ecomSearch.toLowerCase());
    const matchesCat = ecomCategory === 'All' || p.category === ecomCategory;
    return matchesSearch && matchesCat;
  });

  const handleAddToCart = (product) => {
    setCartItems(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => item.id === product.id ? { ...item, qty: item.qty + 1 } : item);
      }
      return [...prev, { id: product.id, title: product.title, price: product.price, qty: 1 }];
    });
  };

  const toggleWishlist = (id) => {
    setWishlist(prev => prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]);
  };

  const handlePlaceEcomOrder = () => {
    if (cartItems.length === 0) return;
    const orderId = 'EXPR-' + Math.floor(100000 + Math.random() * 900000);
    setOrderPlaced(orderId);
    setCartItems([]);
  };

  // State for HireWire Job Portal Simulator
  const [jobSearch, setJobSearch] = useState('');
  const [selectedJob, setSelectedJob] = useState(null);
  const [applyModalOpen, setApplyModalOpen] = useState(false);
  const [applicantName, setApplicantName] = useState('Shoaib Raza');
  const [applicantEmail, setApplicantEmail] = useState('rshoaib869@gmail.com');
  const [appliedJobs, setAppliedJobs] = useState([
    { id: 201, title: 'Full-Stack MERN Engineer', company: 'TechNova Solutions', status: 'Interview Scheduled', date: '2026-07-24' }
  ]);

  const sampleJobs = [
    { id: 201, title: 'Full-Stack MERN Engineer', company: 'TechNova Solutions', location: 'Remote / Dehradun', salary: '$70,000 - $90,000', type: 'Full-time', tags: ['MongoDB', 'Express', 'React', 'Node'] },
    { id: 202, title: 'Java Software Developer', company: 'Nexus Enterprise', location: 'Bangalore / Hybrid', salary: '₹8 - ₹12 LPA', type: 'Full-time', tags: ['Java', 'OOPs', 'MySQL', 'REST APIs'] },
    { id: 203, title: 'Front-End React Developer', company: 'SLOG Tech Corp', location: 'Dehradun, India', salary: '₹6 - ₹9 LPA', type: 'Full-time', tags: ['React.js', 'JavaScript', 'Tailwind'] },
    { id: 204, title: 'Junior Backend Engineer', company: 'CloudScale Inc', location: 'Remote', salary: '$60,000', type: 'Full-time', tags: ['Node.js', 'Express', 'MongoDB'] },
  ];

  const filteredJobs = sampleJobs.filter(j => 
    j.title.toLowerCase().includes(jobSearch.toLowerCase()) || 
    j.company.toLowerCase().includes(jobSearch.toLowerCase()) ||
    j.tags.some(t => t.toLowerCase().includes(jobSearch.toLowerCase()))
  );

  const handleApplyJob = (job) => {
    setSelectedJob(job);
    setApplyModalOpen(true);
  };

  const submitJobApplication = (e) => {
    e.preventDefault();
    if (!selectedJob) return;
    setAppliedJobs(prev => [
      {
        id: selectedJob.id,
        title: selectedJob.title,
        company: selectedJob.company,
        status: 'Under Review',
        date: new Date().toISOString().split('T')[0]
      },
      ...prev
    ]);
    setApplyModalOpen(false);
  };

  // State for User Management CRUD System Simulator
  const [users, setUsers] = useState([
    { id: 1, name: 'Shoaib Raza', email: 'rshoaib869@gmail.com', role: 'Full-Stack Developer', status: 'Active' },
    { id: 2, name: 'Ananya Sharma', email: 'ananya@slogsolutions.com', role: 'UI/UX Designer', status: 'Active' },
    { id: 3, name: 'Rahul Verma', email: 'rahul.v@company.org', role: 'Backend Engineer', status: 'Inactive' },
    { id: 4, name: 'Priya Patel', email: 'priya.p@tech.io', role: 'Database Admin', status: 'Active' }
  ]);
  const [userSearch, setUserSearch] = useState('');
  const [newUserName, setNewUserName] = useState('');
  const [newUserEmail, setNewUserEmail] = useState('');
  const [newUserRole, setNewUserRole] = useState('Developer');

  const filteredUsers = users.filter(u => 
    u.name.toLowerCase().includes(userSearch.toLowerCase()) ||
    u.email.toLowerCase().includes(userSearch.toLowerCase()) ||
    u.role.toLowerCase().includes(userSearch.toLowerCase())
  );

  const handleAddUser = (e) => {
    e.preventDefault();
    if (!newUserName || !newUserEmail) return;
    setUsers(prev => [
      ...prev,
      {
        id: Date.now(),
        name: newUserName,
        email: newUserEmail,
        role: newUserRole,
        status: 'Active'
      }
    ]);
    setNewUserName('');
    setNewUserEmail('');
  };

  const handleDeleteUser = (id) => {
    setUsers(prev => prev.filter(u => u.id !== id));
  };

  const toggleUserStatus = (id) => {
    setUsers(prev => prev.map(u => u.id === id ? { ...u, status: u.status === 'Active' ? 'Inactive' : 'Active' } : u));
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-in fade-in duration-200">
      
      {/* Modal Card */}
      <div className="relative w-full max-w-4xl max-h-[90vh] bg-slate-900 border border-slate-800 rounded-3xl shadow-2xl flex flex-col overflow-hidden">
        
        {/* Modal Header */}
        <div className="p-5 border-b border-slate-800 bg-slate-950/80 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-lg font-bold text-slate-100">{project.title}</h3>
                <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                  Interactive Prototype
                </span>
              </div>
              <p className="text-xs text-slate-400">{project.subtitle}</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-white bg-slate-800/60 hover:bg-slate-800 transition-colors"
            title="Close Prototype"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Content / Demo View Body */}
        <div className="p-6 overflow-y-auto flex-1 space-y-6 bg-slate-950/40">
          
          {/* Overview Banner */}
          <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 text-xs text-slate-300 space-y-2">
            <div className="font-semibold text-emerald-400 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4" />
              <span>Project Architecture & Key Highlights</span>
            </div>
            <p className="leading-relaxed">{project.longDescription}</p>
            <div className="flex flex-wrap gap-1.5 pt-1">
              {project.techStack.map(tech => {
                const badge = getTechBadgeConfig(tech);
                return (
                  <span
                    key={tech}
                    className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md border font-mono text-[11px] font-medium ${badge.classes}`}
                  >
                    <span className={`w-1.5 h-1.5 rounded-full ${badge.dot} shrink-0`}></span>
                    <span>{tech}</span>
                  </span>
                );
              })}
            </div>
          </div>

          {/* SIMULATOR 1: Explore Express E-Commerce */}
          {project.demoType === 'ecommerce' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h4 className="text-sm font-bold text-slate-200 flex items-center gap-2">
                  <ShoppingBag className="w-4 h-4 text-emerald-400" />
                  <span>Explore Express Shopping Engine</span>
                </h4>

                <div className="flex items-center gap-2 text-xs">
                  <span className="text-slate-400">Wishlist: {wishlist.length}</span>
                  <span className="text-slate-500">•</span>
                  <span className="text-emerald-400 font-bold bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-1 rounded-lg flex items-center gap-1">
                    <ShoppingCart className="w-3.5 h-3.5" />
                    <span>Cart ({cartItems.reduce((a, b) => a + b.qty, 0)})</span>
                  </span>
                </div>
              </div>

              {/* Order Confirmation Banner */}
              {orderPlaced && (
                <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                    <div>
                      <div className="font-bold">Order Confirmed! Tracking ID: {orderPlaced}</div>
                      <div>Backend MongoDB status updated to "Processing". Express API notification sent.</div>
                    </div>
                  </div>
                  <button onClick={() => setOrderPlaced(null)} className="text-slate-400 hover:text-white underline text-[11px]">
                    Dismiss
                  </button>
                </div>
              )}

              {/* Controls & Filter */}
              <div className="flex flex-col sm:flex-row gap-3">
                <div className="relative flex-1">
                  <Search className="w-4 h-4 absolute left-3 top-2.5 text-slate-500" />
                  <input
                    type="text"
                    placeholder="Search products in catalog..."
                    value={ecomSearch}
                    onChange={(e) => setEcomSearch(e.target.value)}
                    className="w-full pl-9 pr-4 py-2 bg-slate-900 border border-slate-800 rounded-xl text-xs text-slate-200 focus:outline-hidden focus:border-emerald-500"
                  />
                </div>

                <select
                  value={ecomCategory}
                  onChange={(e) => setEcomCategory(e.target.value)}
                  className="px-3 py-2 bg-slate-900 border border-slate-800 rounded-xl text-xs text-slate-300"
                >
                  <option value="All">All Categories</option>
                  <option value="Electronics">Electronics</option>
                  <option value="Hardware">Hardware</option>
                  <option value="Apparel">Apparel</option>
                  <option value="Gadgets">Gadgets</option>
                </select>
              </div>

              {/* Products Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {filteredProducts.map(p => {
                  const isWish = wishlist.includes(p.id);
                  return (
                    <div key={p.id} className="p-3.5 rounded-2xl bg-slate-900 border border-slate-800 flex flex-col justify-between space-y-3">
                      <div>
                        <div className="flex items-center justify-between text-xs text-slate-400 mb-1">
                          <span className="text-emerald-400 font-medium">{p.category}</span>
                          <span>★ {p.rating}</span>
                        </div>
                        <h5 className="font-semibold text-slate-200 text-xs">{p.title}</h5>
                      </div>

                      <div className="flex items-center justify-between pt-2 border-t border-slate-800/80">
                        <span className="font-bold text-slate-100 text-sm">${p.price.toFixed(2)}</span>
                        
                        <div className="flex items-center gap-1.5">
                          <button
                            onClick={() => toggleWishlist(p.id)}
                            className={`p-1.5 rounded-lg border text-xs ${
                              isWish ? 'bg-rose-500/10 border-rose-500/30 text-rose-400' : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-white'
                            }`}
                            title="Toggle Wishlist"
                          >
                            <Heart className="w-3.5 h-3.5 fill-current" />
                          </button>

                          <button
                            onClick={() => handleAddToCart(p)}
                            className="px-3 py-1.5 rounded-lg bg-emerald-500 text-slate-950 text-xs font-semibold hover:bg-emerald-400 flex items-center gap-1"
                          >
                            <Plus className="w-3.5 h-3.5" />
                            <span>Add</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Cart Summary & Checkout */}
              {cartItems.length > 0 && (
                <div className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-3">
                  <div className="text-xs font-bold text-slate-200 flex items-center justify-between">
                    <span>Active Cart Items</span>
                    <span className="text-emerald-400 font-mono">
                      Subtotal: ${cartItems.reduce((acc, curr) => acc + (curr.price * curr.qty), 0).toFixed(2)}
                    </span>
                  </div>

                  <div className="space-y-1.5">
                    {cartItems.map(item => (
                      <div key={item.id} className="flex items-center justify-between text-xs text-slate-300">
                        <span>{item.title} (x{item.qty})</span>
                        <span className="font-mono">${(item.price * item.qty).toFixed(2)}</span>
                      </div>
                    ))}
                  </div>

                  <button
                    onClick={handlePlaceEcomOrder}
                    className="w-full py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 text-slate-950 text-xs font-bold hover:brightness-110 flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/20"
                  >
                    <CreditCard className="w-4 h-4" />
                    <span>Checkout & Simulate Order Processing</span>
                  </button>
                </div>
              )}
            </div>
          )}

          {/* SIMULATOR 2: HireWire Job Portal */}
          {project.demoType === 'jobportal' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h4 className="text-sm font-bold text-slate-200 flex items-center gap-2">
                  <Briefcase className="w-4 h-4 text-emerald-400" />
                  <span>HireWire Job Search & Application Tracker</span>
                </h4>
                <span className="text-xs text-slate-400">Applications: {appliedJobs.length}</span>
              </div>

              {/* Search input */}
              <div className="relative">
                <Search className="w-4 h-4 absolute left-3 top-2.5 text-slate-500" />
                <input
                  type="text"
                  placeholder="Filter job titles or tech keywords (MERN, Java, React)..."
                  value={jobSearch}
                  onChange={(e) => setJobSearch(e.target.value)}
                  className="w-full pl-9 pr-4 py-2 bg-slate-900 border border-slate-800 rounded-xl text-xs text-slate-200 focus:outline-hidden focus:border-emerald-500"
                />
              </div>

              {/* Job Listings Grid */}
              <div className="space-y-3">
                {filteredJobs.map(job => (
                  <div key={job.id} className="p-4 rounded-2xl bg-slate-900 border border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <h5 className="font-bold text-slate-100 text-sm">{job.title}</h5>
                        <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-medium">
                          {job.type}
                        </span>
                      </div>
                      <div className="flex items-center gap-3 text-xs text-slate-400">
                        <span className="flex items-center gap-1">
                          <Building2 className="w-3 h-3 text-slate-500" />
                          {job.company}
                        </span>
                        <span className="flex items-center gap-1">
                          <MapPin className="w-3 h-3 text-slate-500" />
                          {job.location}
                        </span>
                        <span className="font-mono text-emerald-400 font-semibold">{job.salary}</span>
                      </div>
                      <div className="flex flex-wrap gap-1 pt-1">
                        {job.tags.map(tag => (
                          <span key={tag} className="text-[10px] px-2 py-0.5 rounded bg-slate-950 text-slate-400 border border-slate-800">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    <button
                      onClick={() => handleApplyJob(job)}
                      className="px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-semibold text-xs shrink-0 self-start sm:self-center"
                    >
                      Apply Now
                    </button>
                  </div>
                ))}
              </div>

              {/* Real-time Candidate Application Tracker */}
              <div className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-3">
                <h5 className="text-xs font-bold text-slate-200 flex items-center gap-2">
                  <Clock className="w-4 h-4 text-teal-400" />
                  <span>Real-Time Candidate Application Tracker</span>
                </h5>

                <div className="space-y-2">
                  {appliedJobs.map(app => (
                    <div key={app.id} className="p-3 rounded-xl bg-slate-950 border border-slate-800/80 flex items-center justify-between text-xs">
                      <div>
                        <div className="font-semibold text-slate-200">{app.title}</div>
                        <div className="text-slate-400 text-[11px]">{app.company} • Submitted {app.date}</div>
                      </div>
                      <span className="px-2.5 py-1 rounded-full font-semibold text-[10px] bg-teal-500/10 text-teal-300 border border-teal-500/20">
                        {app.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Apply Modal */}
              {applyModalOpen && selectedJob && (
                <div className="p-4 rounded-2xl bg-slate-950 border border-emerald-500/40 space-y-3">
                  <div className="flex items-center justify-between text-xs font-bold text-slate-100">
                    <span>Submit Candidate Profile to {selectedJob.company}</span>
                    <button onClick={() => setApplyModalOpen(false)} className="text-slate-400 hover:text-white">✕</button>
                  </div>

                  <form onSubmit={submitJobApplication} className="space-y-3 text-xs">
                    <div>
                      <label className="text-slate-400 mb-1 block">Full Name</label>
                      <input
                        type="text"
                        value={applicantName}
                        onChange={(e) => setApplicantName(e.target.value)}
                        className="w-full p-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-200"
                        required
                      />
                    </div>
                    <div>
                      <label className="text-slate-400 mb-1 block">Email Address</label>
                      <input
                        type="email"
                        value={applicantEmail}
                        onChange={(e) => setApplicantEmail(e.target.value)}
                        className="w-full p-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-200"
                        required
                      />
                    </div>

                    <div className="flex justify-end gap-2 pt-1">
                      <button
                        type="button"
                        onClick={() => setApplyModalOpen(false)}
                        className="px-3 py-1.5 rounded-lg bg-slate-800 text-slate-300"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        className="px-4 py-1.5 rounded-lg bg-emerald-500 text-slate-950 font-bold"
                      >
                        Confirm Application
                      </button>
                    </div>
                  </form>
                </div>
              )}
            </div>
          )}

          {/* SIMULATOR 3: User Management System CRUD */}
          {project.demoType === 'usermanagement' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h4 className="text-sm font-bold text-slate-200 flex items-center gap-2">
                  <User className="w-4 h-4 text-emerald-400" />
                  <span>RESTful MySQL / Node.js User CRUD Dashboard</span>
                </h4>
                <span className="text-xs text-slate-400">Records in MySQL DB: {users.length}</span>
              </div>

              {/* Search + Add User Form */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
                <div className="md:col-span-5 relative">
                  <Search className="w-4 h-4 absolute left-3 top-2.5 text-slate-500" />
                  <input
                    type="text"
                    placeholder="Search users in relational database..."
                    value={userSearch}
                    onChange={(e) => setUserSearch(e.target.value)}
                    className="w-full pl-9 pr-4 py-2 bg-slate-900 border border-slate-800 rounded-xl text-xs text-slate-200 focus:outline-hidden focus:border-emerald-500"
                  />
                </div>

                <form onSubmit={handleAddUser} className="md:col-span-7 flex flex-wrap sm:flex-nowrap gap-2">
                  <input
                    type="text"
                    placeholder="User Name"
                    value={newUserName}
                    onChange={(e) => setNewUserName(e.target.value)}
                    className="flex-1 p-2 bg-slate-900 border border-slate-800 rounded-xl text-xs text-slate-200"
                    required
                  />
                  <input
                    type="email"
                    placeholder="Email"
                    value={newUserEmail}
                    onChange={(e) => setNewUserEmail(e.target.value)}
                    className="flex-1 p-2 bg-slate-900 border border-slate-800 rounded-xl text-xs text-slate-200"
                    required
                  />
                  <button
                    type="submit"
                    className="px-3 py-2 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs rounded-xl flex items-center gap-1 shrink-0"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Create</span>
                  </button>
                </form>
              </div>

              {/* User Table */}
              <div className="overflow-x-auto rounded-2xl border border-slate-800 bg-slate-900">
                <table className="w-full text-left text-xs text-slate-300">
                  <thead className="bg-slate-950/80 text-slate-400 uppercase font-semibold text-[10px] border-b border-slate-800">
                    <tr>
                      <th className="p-3">ID</th>
                      <th className="p-3">User Name</th>
                      <th className="p-3">Email Address</th>
                      <th className="p-3">Role</th>
                      <th className="p-3">Status</th>
                      <th className="p-3 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/60">
                    {filteredUsers.map(u => (
                      <tr key={u.id} className="hover:bg-slate-800/40 transition-colors">
                        <td className="p-3 font-mono text-slate-500">#{u.id}</td>
                        <td className="p-3 font-semibold text-slate-100">{u.name}</td>
                        <td className="p-3 text-slate-400">{u.email}</td>
                        <td className="p-3">
                          <span className="px-2 py-0.5 rounded text-[10px] bg-slate-950 border border-slate-800 text-slate-300 font-medium">
                            {u.role}
                          </span>
                        </td>
                        <td className="p-3">
                          <button
                            onClick={() => toggleUserStatus(u.id)}
                            className={`px-2 py-0.5 rounded-full font-bold text-[10px] ${
                              u.status === 'Active' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 'bg-rose-500/10 text-rose-400 border border-rose-500/20'
                            }`}
                          >
                            {u.status}
                          </button>
                        </td>
                        <td className="p-3 text-right">
                          <button
                            onClick={() => handleDeleteUser(u.id)}
                            className="p-1 rounded text-rose-400 hover:bg-rose-500/10 transition-colors"
                            title="Delete User Record"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

        </div>

        {/* Modal Footer */}
        <div className="p-4 border-t border-slate-800 bg-slate-950/80 flex items-center justify-between">
          <div className="text-xs text-slate-400 flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            <span>Tested and operating on MERN / Node.js architecture</span>
          </div>

          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl text-xs font-semibold bg-slate-800 text-slate-200 hover:bg-slate-700 transition-colors"
          >
            Close Prototype
          </button>
        </div>

      </div>
    </div>
  );
};
