'use client';

import React, { useEffect, useState } from 'react';
import { useAuthContext } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';
import {
  Users, Building2, MessageSquare, Eye, Heart, BarChart3,
  Trash2, Plus, Edit3, Loader2, Save, X, Info
} from 'lucide-react';
import StarRating from '@/components/ui/StarRating';

export default function AdminDashboardPage() {
  const { user } = useAuthContext();
  const router = useRouter();

  // Redirect if not admin
  useEffect(() => {
    if (user && user.role !== 'ADMIN') {
      router.push('/dashboard');
    }
  }, [user]);

  const [activeTab, setActiveTab] = useState<'analytics' | 'colleges' | 'reviews' | 'users'>('analytics');
  
  // Data loading states
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Colleges Management state
  const [collegesList, setCollegesList] = useState<any[]>([]);
  const [showCollegeModal, setShowCollegeModal] = useState(false);
  const [editingCollege, setEditingCollege] = useState<any | null>(null);

  // College Form state
  const [collegeName, setCollegeName] = useState('');
  const [collegeImage, setCollegeImage] = useState('');
  const [collegeDesc, setCollegeDesc] = useState('');
  const [collegeState, setCollegeState] = useState('');
  const [collegeCity, setCollegeCity] = useState('');
  const [collegeFees, setCollegeFees] = useState(0);
  const [collegeNirf, setCollegeNirf] = useState<string>('');
  const [collegeNaac, setCollegeNaac] = useState<string>('');
  const [collegeAvgPkg, setCollegeAvgPkg] = useState(0);
  const [collegeHiPkg, setCollegeHiPkg] = useState(0);
  const [collegePlacePct, setCollegePlacePct] = useState(0);
  const [collegeFacilities, setCollegeFacilities] = useState<string>('');
  const [formError, setFormError] = useState('');

  // Fetch admin dashboard details
  const fetchAdminData = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/admin/analytics');
      if (!res.ok) throw new Error('Failed to load admin analytics');
      const payload = await res.json();
      setData(payload);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAdminData();
  }, []);

  // Fetch list of colleges for colleges tab
  const fetchColleges = async () => {
    try {
      const res = await fetch('/api/colleges?limit=100');
      if (res.ok) {
        const payload = await res.json();
        setCollegesList(payload.colleges || []);
      }
    } catch (e) {
      console.error(e);
    }
  };

  useEffect(() => {
    if (activeTab === 'colleges') {
      fetchColleges();
    }
  }, [activeTab]);

  const handleOpenAddModal = () => {
    setEditingCollege(null);
    setCollegeName('');
    setCollegeImage('https://images.unsplash.com/photo-1562774053-701939374585?w=800&auto=format&fit=crop');
    setCollegeDesc('');
    setCollegeState('Maharashtra');
    setCollegeCity('Pune');
    setCollegeFees(120000);
    setCollegeNirf('');
    setCollegeNaac('A+');
    setCollegeAvgPkg(8.5);
    setCollegeHiPkg(22.0);
    setCollegePlacePct(85);
    setCollegeFacilities('Hostel, Library, Labs, Sports Complex, WiFi');
    setFormError('');
    setShowCollegeModal(true);
  };

  const handleOpenEditModal = (college: any) => {
    setEditingCollege(college);
    setCollegeName(college.name);
    setCollegeImage(college.image);
    setCollegeDesc(college.description);
    setCollegeState(college.state);
    setCollegeCity(college.city);
    setCollegeFees(college.fees);
    setCollegeNirf(college.nirfRanking ? String(college.nirfRanking) : '');
    setCollegeNaac(college.naacGrade || '');
    setCollegeAvgPkg(college.averagePackage);
    setCollegeHiPkg(college.highestPackage);
    setCollegePlacePct(college.placementPercentage);
    setCollegeFacilities(college.facilities.join(', '));
    setFormError('');
    setShowCollegeModal(true);
  };

  const handleSaveCollege = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');

    if (!collegeName.trim() || !collegeDesc.trim()) {
      setFormError('Name and Description are required fields.');
      return;
    }

    const facilitiesArray = collegeFacilities
      .split(',')
      .map((f) => f.trim())
      .filter((f) => f.length > 0);

    const payload = {
      name: collegeName.trim(),
      image: collegeImage.trim(),
      description: collegeDesc.trim(),
      state: collegeState.trim(),
      city: collegeCity.trim(),
      fees: Number(collegeFees),
      nirfRanking: collegeNirf ? Number(collegeNirf) : null,
      naacGrade: collegeNaac.trim() || null,
      averagePackage: Number(collegeAvgPkg),
      highestPackage: Number(collegeHiPkg),
      placementPercentage: Number(collegePlacePct),
      facilities: facilitiesArray,
    };

    try {
      const url = editingCollege ? `/api/colleges/${editingCollege.id}` : '/api/colleges';
      const method = editingCollege ? 'PUT' : 'POST';

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const errData = await res.json();
        throw new Error(errData.message || 'Failed to save college data.');
      }

      setShowCollegeModal(false);
      fetchColleges(); // Reload list
      fetchAdminData(); // Update analytics count
    } catch (err: any) {
      setFormError(err.message);
    }
  };

  const handleDeleteCollege = async (id: string) => {
    if (!confirm('Are you sure you want to permanently delete this college? This will delete all course details and reviews.')) return;

    try {
      const res = await fetch(`/api/colleges/${id}`, {
        method: 'DELETE',
      });
      if (res.ok) {
        fetchColleges();
        fetchAdminData();
      }
    } catch (e) {
      console.error(e);
    }
  };

  const handleDeleteReview = async (reviewId: string) => {
    if (!confirm('Are you sure you want to delete this student review?')) return;

    try {
      const res = await fetch(`/api/reviews/${reviewId}`, {
        method: 'DELETE',
      });
      if (res.ok) {
        fetchAdminData(); // Refresh reviews list
      }
    } catch (e) {
      console.error(e);
    }
  };

  if (loading && !data) {
    return (
      <div className="flex-grow flex items-center justify-center py-24">
        <div className="flex flex-col items-center space-y-4">
          <Loader2 className="h-10 w-10 animate-spin text-[#4b41e1]" />
          <p className="text-sm font-semibold text-slate-500">Loading admin console...</p>
        </div>
      </div>
    );
  }

  const { analytics, users, reviews } = data || { analytics: {}, users: [], reviews: [] };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 font-body space-y-8 flex-grow">
      
      {/* Header */}
      <div className="space-y-1 bg-slate-900 text-white p-6 sm:p-8 rounded-3xl shadow-xl relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(75,65,225,0.22),transparent_40%)]" />
        <div className="relative z-10 flex flex-col sm:flex-row justify-between sm:items-center gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold font-display leading-tight">Admin Console</h1>
            <p className="text-sm text-slate-400">Manage Indian Colleges, review entries, and monitor dashboard registrations.</p>
          </div>
          <div className="px-3.5 py-1.5 rounded-xl bg-red-500/15 border border-red-500/20 text-red-400 font-bold text-xs flex items-center w-fit">
            <Info className="h-4 w-4 mr-1.5" />
            <span>Authorized Admin Operations</span>
          </div>
        </div>
      </div>

      {/* Tabs Menu */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/80 rounded-2xl p-2 flex space-x-1.5 shadow-sm overflow-x-auto">
        {(['analytics', 'colleges', 'reviews', 'users'] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`py-3 px-6 rounded-xl text-xs sm:text-sm font-bold capitalize transition-all duration-200 cursor-pointer min-w-[120px] ${
              activeTab === tab
                ? 'bg-[#4b41e1] text-white shadow-md'
                : 'text-slate-500 hover:text-slate-850 dark:hover:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Tab Panels */}
      <div className="min-h-[400px] flex flex-col justify-start">
        
        {/* Panel 1: Analytics */}
        {activeTab === 'analytics' && (
          <div className="space-y-8">
            {/* Stat Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/80 rounded-3xl p-6 shadow-sm flex items-center space-x-4">
                <div className="p-3.5 bg-blue-500/10 text-blue-500 rounded-2xl">
                  <Users className="h-6 w-6" />
                </div>
                <div>
                  <span className="text-2xl font-extrabold text-slate-850 dark:text-slate-100 font-display block">{analytics.totalUsers}</span>
                  <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Total Registered Users</span>
                </div>
              </div>

              <div className="bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/80 rounded-3xl p-6 shadow-sm flex items-center space-x-4">
                <div className="p-3.5 bg-[#4b41e1]/10 text-[#4b41e1] rounded-2xl">
                  <Building2 className="h-6 w-6" />
                </div>
                <div>
                  <span className="text-2xl font-extrabold text-slate-850 dark:text-slate-100 font-display block">{analytics.totalColleges}</span>
                  <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Colleges Seeded</span>
                </div>
              </div>

              <div className="bg-white dark:bg-slate-900 border border-[#c6c6cd]/30 rounded-3xl p-6 shadow-sm flex items-center space-x-4">
                <div className="p-3.5 bg-amber-500/10 text-amber-500 rounded-2xl">
                  <MessageSquare className="h-6 w-6" />
                </div>
                <div>
                  <span className="text-2xl font-extrabold text-slate-850 dark:text-slate-100 font-display block">{analytics.totalReviews}</span>
                  <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Student Reviews</span>
                </div>
              </div>
            </div>

            {/* Top performing items */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              
              {/* Most viewed */}
              <div className="bg-white dark:bg-slate-900 border border-slate-200/80 p-5 rounded-3xl shadow-sm space-y-3">
                <div className="flex items-center space-x-2 text-sky-500">
                  <Eye className="h-5 w-5" />
                  <h3 className="font-bold text-xs uppercase tracking-wider">Most Viewed College</h3>
                </div>
                {analytics.mostViewed ? (
                  <div>
                    <h4 className="font-bold text-base text-slate-850 dark:text-slate-100">{analytics.mostViewed.name}</h4>
                    <span className="text-xs text-slate-400">{analytics.mostViewed.city}, {analytics.mostViewed.state}</span>
                    <div className="text-sm font-extrabold text-[#4b41e1] mt-2">{analytics.mostViewed.viewCount} Page views</div>
                  </div>
                ) : (
                  <p className="text-sm text-slate-400">No view statistics loaded.</p>
                )}
              </div>

              {/* Most saved */}
              <div className="bg-white dark:bg-slate-900 border border-slate-200/80 p-5 rounded-3xl shadow-sm space-y-3">
                <div className="flex items-center space-x-2 text-rose-500">
                  <Heart className="h-5 w-5 fill-rose-500/15" />
                  <h3 className="font-bold text-xs uppercase tracking-wider">Most Saved Favorites</h3>
                </div>
                {analytics.mostSaved ? (
                  <div>
                    <h4 className="font-bold text-base text-slate-850 dark:text-slate-100">{analytics.mostSaved.name}</h4>
                    <span className="text-xs text-slate-400">{analytics.mostSaved.city}, {analytics.mostSaved.state}</span>
                    <div className="text-sm font-extrabold text-[#4b41e1] mt-2">Saved by {analytics.mostSaved.count} Students</div>
                  </div>
                ) : (
                  <p className="text-sm text-slate-450">No favorite saves logged.</p>
                )}
              </div>

              {/* Most compared */}
              <div className="bg-white dark:bg-slate-900 border border-slate-200/80 p-5 rounded-3xl shadow-sm space-y-3">
                <div className="flex items-center space-x-2 text-[#4b41e1]">
                  <BarChart3 className="h-5 w-5" />
                  <h3 className="font-bold text-xs uppercase tracking-wider">Most Compared</h3>
                </div>
                {analytics.mostCompared ? (
                  <div>
                    <h4 className="font-bold text-base text-slate-850 dark:text-slate-100">{analytics.mostCompared.name}</h4>
                    <span className="text-xs text-slate-400">{analytics.mostCompared.city}, {analytics.mostCompared.state}</span>
                    <div className="text-sm font-extrabold text-[#4b41e1] mt-2">Used in {analytics.mostCompared.count} Comparisons</div>
                  </div>
                ) : (
                  <p className="text-sm text-slate-450">No comparisons logged yet.</p>
                )}
              </div>

            </div>
          </div>
        )}

        {/* Panel 2: Colleges CRUD */}
        {activeTab === 'colleges' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold font-display text-slate-850 dark:text-slate-100">Colleges List ({collegesList.length})</h2>
              <button
                onClick={handleOpenAddModal}
                className="flex items-center space-x-1.5 px-4.5 py-3 rounded-2xl bg-[#4b41e1] hover:bg-[#382fcc] text-white shadow-md shadow-[#4b41e1]/20 text-xs font-bold transition-all cursor-pointer"
              >
                <Plus className="h-4 w-4" />
                <span>Add College Record</span>
              </button>
            </div>

            <div className="overflow-x-auto border border-slate-200 dark:border-slate-800 rounded-2xl bg-white dark:bg-slate-900">
              <table className="w-full text-left border-collapse min-w-[700px]">
                <thead>
                  <tr className="bg-slate-50 dark:bg-slate-800/50 text-xs font-bold text-slate-500 uppercase border-b border-slate-200">
                    <th className="p-4">Institution Name</th>
                    <th className="p-4">Location</th>
                    <th className="p-4">Fees</th>
                    <th className="p-4">Rating</th>
                    <th className="p-4">Average Package</th>
                    <th className="p-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-sm">
                  {collegesList.map((col) => (
                    <tr key={col.id} className="hover:bg-slate-55/20">
                      <td className="p-4 font-bold text-slate-850 dark:text-slate-100">{col.name}</td>
                      <td className="p-4 text-slate-500">{col.city}, {col.state}</td>
                      <td className="p-4 font-semibold">₹ {col.fees.toLocaleString('en-IN')}</td>
                      <td className="p-4">
                        <StarRating rating={col.rating} size={12} />
                      </td>
                      <td className="p-4 font-semibold">{col.averagePackage} LPA</td>
                      <td className="p-4 text-right">
                        <div className="flex items-center justify-end space-x-1.5">
                          <button
                            onClick={() => handleOpenEditModal(col)}
                            className="p-1.5 rounded-lg border border-slate-200 hover:border-[#4b41e1] hover:text-[#4b41e1] text-slate-550 dark:border-slate-800 transition-colors"
                            title="Edit College"
                          >
                            <Edit3 className="h-3.5 w-3.5" />
                          </button>
                          <button
                            onClick={() => handleDeleteCollege(col.id)}
                            className="p-1.5 rounded-lg border border-slate-200 hover:border-red-500 hover:text-red-500 text-slate-550 dark:border-slate-800 transition-colors"
                            title="Delete College"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Panel 3: Reviews management */}
        {activeTab === 'reviews' && (
          <div className="space-y-6">
            <h2 className="text-lg font-bold font-display text-slate-850 dark:text-slate-100">Delete Reviews Console</h2>
            
            <div className="overflow-x-auto border border-slate-200 dark:border-slate-800 rounded-2xl bg-white dark:bg-slate-900">
              <table className="w-full text-left border-collapse min-w-[700px]">
                <thead>
                  <tr className="bg-slate-50 dark:bg-slate-800/50 text-xs font-bold text-slate-500 uppercase border-b border-slate-200">
                    <th className="p-4">Student Author</th>
                    <th className="p-4">College</th>
                    <th className="p-4">Rating</th>
                    <th className="p-4">Comment</th>
                    <th className="p-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-sm">
                  {reviews.map((rev: any) => (
                    <tr key={rev.id} className="hover:bg-slate-55/20">
                      <td className="p-4">
                        <div className="font-bold text-slate-850 dark:text-slate-100">{rev.user.name}</div>
                        <div className="text-[10px] text-slate-400">{rev.user.email}</div>
                      </td>
                      <td className="p-4 text-slate-500 font-semibold">{rev.college.name}</td>
                      <td className="p-4">
                        <StarRating rating={rev.rating} size={12} />
                      </td>
                      <td className="p-4 text-slate-500 max-w-sm truncate" title={rev.comment}>
                        {rev.comment}
                      </td>
                      <td className="p-4 text-right">
                        <button
                          onClick={() => handleDeleteReview(rev.id)}
                          className="p-1.5 rounded-lg border border-slate-200 hover:border-red-500 hover:text-red-500 text-slate-550 dark:border-slate-800 transition-colors"
                          title="Delete Review"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Panel 4: Users list */}
        {activeTab === 'users' && (
          <div className="space-y-6">
            <h2 className="text-lg font-bold font-display text-slate-850 dark:text-slate-100">Registered Accounts</h2>
            
            <div className="overflow-x-auto border border-slate-200 dark:border-slate-800 rounded-2xl bg-white dark:bg-slate-900">
              <table className="w-full text-left border-collapse min-w-[700px]">
                <thead>
                  <tr className="bg-slate-50 dark:bg-slate-800/50 text-xs font-bold text-slate-500 uppercase border-b border-slate-200">
                    <th className="p-4">User Name</th>
                    <th className="p-4">Email</th>
                    <th className="p-4">Role Role</th>
                    <th className="p-4">Joined Date</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-sm">
                  {users.map((usr: any) => (
                    <tr key={usr.id} className="hover:bg-slate-55/20">
                      <td className="p-4 font-bold text-slate-850 dark:text-slate-100">{usr.name}</td>
                      <td className="p-4 text-slate-500">{usr.email}</td>
                      <td className="p-4">
                        <span className={`px-2.5 py-0.5 rounded-lg text-xs font-bold uppercase ${
                          usr.role === 'ADMIN'
                            ? 'bg-red-500/10 text-red-500'
                            : 'bg-[#4b41e1]/10 text-[#4b41e1]'
                        }`}>
                          {usr.role}
                        </span>
                      </td>
                      <td className="p-4 text-slate-400">
                        {new Date(usr.createdAt).toLocaleDateString('en-IN', {
                          day: 'numeric',
                          month: 'short',
                          year: 'numeric',
                        })}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

      </div>

      {/* College Create/Edit Modal Dialog */}
      {showCollegeModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl p-6 shadow-2xl max-w-2xl w-full max-h-[85vh] overflow-y-auto space-y-4.5 animate-in zoom-in-95 duration-150">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
              <h3 className="font-bold text-base text-slate-850 dark:text-slate-100">
                {editingCollege ? `Modify details: ${editingCollege.name}` : 'Add New Institution'}
              </h3>
              <button
                onClick={() => setShowCollegeModal(false)}
                className="text-slate-400 hover:text-slate-650 dark:hover:text-slate-200"
              >
                Cancel
              </button>
            </div>

            {formError && (
              <p className="text-xs font-bold text-red-500">{formError}</p>
            )}

            <form onSubmit={handleSaveCollege} className="space-y-4 text-xs font-semibold">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-slate-400 block">College Name</label>
                  <input
                    type="text"
                    required
                    value={collegeName}
                    onChange={(e) => setCollegeName(e.target.value)}
                    className="w-full p-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 rounded-xl"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-slate-400 block">Image URL</label>
                  <input
                    type="text"
                    required
                    value={collegeImage}
                    onChange={(e) => setCollegeImage(e.target.value)}
                    className="w-full p-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 rounded-xl"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-slate-400 block">State</label>
                  <input
                    type="text"
                    required
                    value={collegeState}
                    onChange={(e) => setCollegeState(e.target.value)}
                    className="w-full p-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 rounded-xl"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-slate-400 block">City</label>
                  <input
                    type="text"
                    required
                    value={collegeCity}
                    onChange={(e) => setCollegeCity(e.target.value)}
                    className="w-full p-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 rounded-xl"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-slate-400 block">Annual Fees (INR)</label>
                  <input
                    type="number"
                    required
                    value={collegeFees}
                    onChange={(e) => setCollegeFees(Number(e.target.value))}
                    className="w-full p-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 rounded-xl"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-slate-400 block">NIRF ranking (Optional)</label>
                  <input
                    type="number"
                    value={collegeNirf}
                    onChange={(e) => setCollegeNirf(e.target.value)}
                    className="w-full p-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 rounded-xl"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-slate-400 block">NAAC Grade (Optional, e.g. A++)</label>
                  <input
                    type="text"
                    value={collegeNaac}
                    onChange={(e) => setCollegeNaac(e.target.value)}
                    className="w-full p-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 rounded-xl"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-slate-400 block">Average Package (LPA)</label>
                  <input
                    type="number"
                    step="0.1"
                    required
                    value={collegeAvgPkg}
                    onChange={(e) => setCollegeAvgPkg(Number(e.target.value))}
                    className="w-full p-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 rounded-xl"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-slate-400 block">Highest Package (LPA)</label>
                  <input
                    type="number"
                    step="0.1"
                    required
                    value={collegeHiPkg}
                    onChange={(e) => setCollegeHiPkg(Number(e.target.value))}
                    className="w-full p-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 rounded-xl"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-slate-400 block">Placement Rate (%)</label>
                  <input
                    type="number"
                    required
                    value={collegePlacePct}
                    onChange={(e) => setCollegePlacePct(Number(e.target.value))}
                    className="w-full p-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 rounded-xl"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-slate-400 block">Key Facilities (comma separated)</label>
                <input
                  type="text"
                  required
                  value={collegeFacilities}
                  onChange={(e) => setCollegeFacilities(e.target.value)}
                  placeholder="Hostel, Library, Labs, WiFi"
                  className="w-full p-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 rounded-xl"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-slate-400 block">Full Description</label>
                <textarea
                  rows={4}
                  required
                  value={collegeDesc}
                  onChange={(e) => setCollegeDesc(e.target.value)}
                  className="w-full p-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 rounded-xl font-normal"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-[#4b41e1] hover:bg-[#382fcc] text-white rounded-xl font-bold text-xs shadow-md shadow-[#4b41e1]/20 flex items-center justify-center space-x-1.5 cursor-pointer"
              >
                <Save className="h-4 w-4" />
                <span>Save College Record</span>
              </button>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
