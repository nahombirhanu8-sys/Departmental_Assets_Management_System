import React, { useState } from 'react';
import api from '../../api/api';
import { Search, Loader2, FileText, Calendar, Tag, ArrowRight } from 'lucide-react';

const TrackingPage = () => {
    const [trackingNumber, setTrackingNumber] = useState('');
    const [requestData, setRequestData] = useState(null);
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(false);

    const handleSearch = async (e) => {
        e.preventDefault();
        setError(null);
        setRequestData(null);
        setLoading(true);

        try {
            const response = await api.get(`/requests/track/${trackingNumber}`);
            setRequestData(response);
        } catch (err) {
            console.error("Tracking error:", err);
            setError("Request not found. Please check your tracking number.");
        } finally {
            setLoading(false);
        }
    };

    const getStatusColor = (status) => {
        switch (status?.toUpperCase()) {
            case 'APPROVED': return 'bg-green-100 text-green-800 border-green-200';
            case 'REJECTED': return 'bg-red-100 text-red-800 border-red-200';
            case 'PENDING': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
            default: return 'bg-gray-100 text-gray-800 border-gray-200';
        }
    };

    return (
        <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center py-12 px-4 sm:px-6 lg:px-8 font-sans">
            <div className="max-w-xl w-full space-y-8">
                <div className="text-center">
                    <h2 className="mt-6 text-3xl font-extrabold text-primary-900 tracking-tight">
                        Track Your Request
                    </h2>
                    <p className="mt-2 text-sm text-slate-600">
                        Enter your referral number to check the status of your request
                    </p>
                </div>

                <div className="bg-white py-8 px-4 shadow-xl rounded-2xl sm:px-10 border border-slate-100">
                    <form className="space-y-6" onSubmit={handleSearch}>
                        <div>
                            <label htmlFor="tracking-number" className="block text-sm font-medium text-slate-700">
                                Tracking Number
                            </label>
                            <div className="mt-1 relative rounded-md shadow-sm">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                    <Search className="h-5 w-5 text-slate-400" />
                                </div>
                                <input
                                    id="tracking-number"
                                    name="tracking-number"
                                    type="text"
                                    required
                                    className="focus:ring-primary-500 focus:border-primary-500 block w-full pl-10 sm:text-sm border-slate-300 rounded-lg py-3"
                                    placeholder="REQ-20240120-XXXX"
                                    value={trackingNumber}
                                    onChange={(e) => setTrackingNumber(e.target.value)}
                                />
                            </div>
                        </div>

                        <div>
                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                {loading ? (
                                    <>
                                        <Loader2 className="animate-spin -ml-1 mr-2 h-4 w-4" />
                                        Searching...
                                    </>
                                ) : (
                                    'Track Request'
                                )}
                            </button>
                        </div>
                    </form>

                    {error && (
                        <div className="mt-6 bg-red-50 border-l-4 border-red-400 p-4 rounded-md">
                            <div className="flex">
                                <div className="flex-shrink-0">
                                    {/* Icon could go here */}
                                </div>
                                <div className="ml-3">
                                    <p className="text-sm text-red-700">{error}</p>
                                </div>
                            </div>
                        </div>
                    )}

                    {requestData && (
                        <div className="mt-8 border-t border-slate-200 pt-6 animate-fadeIn">
                            <h3 className="text-lg leading-6 font-medium text-primary-900 mb-4 flex items-center">
                                <FileText className="mr-2 h-5 w-5 text-primary-500" />
                                Request Details
                            </h3>

                            <div className="bg-slate-50 rounded-lg p-6 space-y-4 border border-slate-100">
                                <div className="flex justify-between items-center">
                                    <span className="text-sm font-medium text-slate-500">Status</span>
                                    <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${getStatusColor(requestData.status)}`}>
                                        {requestData.status}
                                    </span>
                                </div>

                                <div className="flex justify-between items-center">
                                    <span className="text-sm font-medium text-slate-500">Type</span>
                                    <span className="text-sm font-semibold text-primary-700 bg-primary-50 px-2 py-0.5 rounded border border-primary-100">
                                        {requestData.requestType || 'BORROW'}
                                    </span>
                                </div>

                                <div className="pt-2 border-t border-slate-200"></div>

                                <div className="grid grid-cols-1 gap-y-3">
                                    <div className="flex items-start">
                                        <Tag className="h-4 w-4 text-slate-400 mr-2 mt-0.5" />
                                        <div>
                                            <p className="text-xs text-slate-500">Asset</p>
                                            <p className="text-sm font-medium text-slate-900">
                                                {requestData.asset ? requestData.asset.name : 'Unknown Asset'}
                                                <span className="text-slate-500 font-normal ml-1">(Qty: {requestData.quantity})</span>
                                            </p>
                                        </div>
                                    </div>

                                    <div className="flex items-start">
                                        <Calendar className="h-4 w-4 text-slate-400 mr-2 mt-0.5" />
                                        <div>
                                            <p className="text-xs text-slate-500">Dates</p>
                                            <div className="text-sm text-slate-900">
                                                <span className="block">Requested: {new Date(requestData.requestDate).toLocaleDateString()}</span>
                                                {requestData.expectedReturnDate && (
                                                    <span className="block text-primary-600">Return By: {new Date(requestData.expectedReturnDate).toLocaleDateString()}</span>
                                                )}
                                            </div>
                                        </div>
                                    </div>

                                    {requestData.reason && (
                                        <div className="mt-2 bg-white p-3 rounded border border-slate-200">
                                            <p className="text-xs text-slate-500 mb-1">Reason / Notes</p>
                                            <p className="text-sm text-slate-700 italic">"{requestData.reason}"</p>
                                        </div>
                                    )}

                                    {requestData.originalRequest && (
                                        <div className="mt-2 bg-blue-50 p-3 rounded border border-blue-100">
                                            <p className="text-xs text-blue-800 mb-1 flex items-center">
                                                <ArrowRight className="h-3 w-3 mr-1" /> Extended from Request
                                            </p>
                                            <p className="text-xs font-mono text-blue-600">
                                                ID: {requestData.originalRequest.id}
                                            </p>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default TrackingPage;
