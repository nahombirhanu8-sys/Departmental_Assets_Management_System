import React from 'react';
import { Clock, CheckCircle, XCircle, Package } from 'lucide-react';


const StudentDashboard = () => {
    const userInfo = typeof window !== "undefined" ? JSON.parse(localStorage.getItem("userInfo") || "{}") : {};
    const userName = userInfo.name || "Student";

    return (
        <div className="flex flex-col gap-8 pb-10">
            {/* Welcome Header */}
            <div className="flex flex-col gap-1">
                <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
                    Welcome back, {userName}!
                </h1>
                <p className="text-slate-500 text-base sm:text-lg">
                    Here is what's happening with your assets today.
                </p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {/* Total Items */}
                <div className="bg-white p-6 rounded-xl border border-slate-200/60 shadow-sm hover:shadow-md hover:scale-[1.01] transition-all duration-300 group">
                    <div className="flex items-start justify-between mb-4">
                        <div className="p-3 bg-blue-50 text-blue-600 rounded-lg group-hover:bg-blue-100 transition-colors">
                            <Package size={24} strokeWidth={2} />
                        </div>
                    </div>
                    <div>
                        <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Total Possessed</span>
                        <div className="flex items-baseline gap-2 mt-1">
                            <h3 className="text-3xl font-bold text-slate-900">3</h3>
                            <span className="text-sm font-medium text-slate-500">Items</span>
                        </div>
                        <p className="text-sm text-slate-500 mt-2">Currently in your care</p>
                    </div>
                </div>

                {/* Pending Requests */}
                <div className="bg-white p-6 rounded-xl border border-slate-200/60 shadow-sm hover:shadow-md hover:scale-[1.01] transition-all duration-300 group">
                    <div className="flex items-start justify-between mb-4">
                        <div className="p-3 bg-amber-50 text-amber-600 rounded-lg group-hover:bg-amber-100 transition-colors">
                            <Clock size={24} strokeWidth={2} />
                        </div>
                    </div>
                    <div>
                        <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Pending</span>
                        <div className="flex items-baseline gap-2 mt-1">
                            <h3 className="text-3xl font-bold text-slate-900">1</h3>
                            <span className="text-sm font-medium text-slate-500">Request</span>
                        </div>
                        <p className="text-sm text-slate-500 mt-2">Awaiting faculty approval</p>
                    </div>
                </div>

                {/* Approved */}
                <div className="bg-white p-6 rounded-xl border border-slate-200/60 shadow-sm hover:shadow-md hover:scale-[1.01] transition-all duration-300 group">
                    <div className="flex items-start justify-between mb-4">
                        <div className="p-3 bg-emerald-50 text-emerald-600 rounded-lg group-hover:bg-emerald-100 transition-colors">
                            <CheckCircle size={24} strokeWidth={2} />
                        </div>
                    </div>
                    <div>
                        <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Approved</span>
                        <div className="flex items-baseline gap-2 mt-1">
                            <h3 className="text-3xl font-bold text-slate-900">12</h3>
                            <span className="text-sm font-medium text-slate-500">Total</span>
                        </div>
                        <p className="text-sm text-slate-500 mt-2">All time approved requests</p>
                    </div>
                </div>

                {/* Rejected */}
                <div className="bg-white p-6 rounded-xl border border-slate-200/60 shadow-sm hover:shadow-md hover:scale-[1.01] transition-all duration-300 group">
                    <div className="flex items-start justify-between mb-4">
                        <div className="p-3 bg-rose-50 text-rose-600 rounded-lg group-hover:bg-rose-100 transition-colors">
                            <XCircle size={24} strokeWidth={2} />
                        </div>
                    </div>
                    <div>
                        <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Rejected</span>
                        <div className="flex items-baseline gap-2 mt-1">
                            <h3 className="text-3xl font-bold text-slate-900">2</h3>
                            <span className="text-sm font-medium text-slate-500">Requests</span>
                        </div>
                        <p className="text-sm text-slate-500 mt-2">Declined by faculty</p>
                    </div>
                </div>
            </div>

            {/* Recent Activity Section */}
            <div className="flex flex-col gap-4">
                <h3 className="text-xl font-bold text-slate-800 flex items-center gap-2">
                    Recent Activity
                </h3>

                <div className="bg-white rounded-xl border border-slate-200/60 shadow-sm overflow-hidden">
                    <div className="p-6 flex flex-col gap-4">

                        {/* Activity Item 1 */}
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-lg bg-slate-50 hover:bg-slate-100/80 transition-colors border border-slate-100">
                            <div className="flex items-start gap-4">
                                <div className="p-2 bg-amber-100 text-amber-700 rounded-full mt-1 sm:mt-0 flex-shrink-0">
                                    <Clock size={16} />
                                </div>
                                <div>
                                    <h4 className="font-semibold text-slate-900 text-base">Projector Request</h4>
                                    <p className="text-sm text-slate-500 mt-0.5">Requested on Dec 12, 2025</p>
                                </div>
                            </div>
                            <div className="self-start sm:self-center ml-12 sm:ml-0">
                                <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-amber-50 text-amber-700 border border-amber-200">
                                    Pending Review
                                </span>
                            </div>
                        </div>

                        {/* Activity Item 2 */}
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-lg bg-slate-50 hover:bg-slate-100/80 transition-colors border border-slate-100">
                            <div className="flex items-start gap-4">
                                <div className="p-2 bg-emerald-100 text-emerald-700 rounded-full mt-1 sm:mt-0 flex-shrink-0">
                                    <CheckCircle size={16} />
                                </div>
                                <div>
                                    <h4 className="font-semibold text-slate-900 text-base">Laptop Charger</h4>
                                    <p className="text-sm text-slate-500 mt-0.5">Requested on Dec 10, 2025</p>
                                </div>
                            </div>
                            <div className="self-start sm:self-center ml-12 sm:ml-0">
                                <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium bg-emerald-50 text-emerald-700 border border-emerald-200">
                                    Approved
                                </span>
                            </div>
                        </div>

                    </div>

                    <div className="px-6 py-4 bg-slate-50 border-t border-slate-200 text-center sm:text-right">
                        <button className="text-sm font-medium text-primary-600 hover:text-primary-700 hover:underline transition-all">
                            View Full History &rarr;
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default StudentDashboard;
