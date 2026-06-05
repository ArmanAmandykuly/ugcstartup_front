'use client';

import React, { useState, useEffect } from 'react';
import { api } from '../lib/api';
import { Creator, Platform } from '../types';

interface AdminDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onCreatorAdded: () => void;
  creators: Creator[];
}

export const AdminDrawer: React.FC<AdminDrawerProps> = ({ isOpen, onClose, onCreatorAdded, creators }) => {
  const [activeTab, setActiveTab] = useState<'create' | 'link'>('create');
  const [newCreatorName, setNewCreatorName] = useState('');
  const [selectedCreatorId, setSelectedCreatorId] = useState<number | ''>('');
  const [accountData, setAccountData] = useState({
    platform: 'tiktok' as Platform,
    platform_account_id: '',
    access_token: ''
  });
  const [profileUrl, setProfileUrl] = useState('');
  const [resolving, setResolving] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleResolveId = async () => {
    if (!profileUrl) return;
    setResolving(true);
    setError('');
    try {
      const result = await api.resolvePlatformId(accountData.platform, profileUrl);
      setAccountData({ ...accountData, platform_account_id: result.platform_account_id });
      setProfileUrl(''); // Clear URL after successful resolution
    } catch (err: any) {
      setError('Could not resolve ID from URL. Please enter it manually.');
    } finally {
      setResolving(false);
    }
  };

  const handleCreateCreator = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      await api.createCreator(newCreatorName);
      setNewCreatorName('');
      onCreatorAdded();
      setActiveTab('link');
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleLinkAccount = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedCreatorId) return;
    setLoading(true);
    setError('');
    try {
      await api.linkAccount(selectedCreatorId as number, accountData);
      setAccountData({ platform: 'tiktok', platform_account_id: '', access_token: '' });
      alert('Account linked successfully!');
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onClose} />
      <div className="absolute inset-y-0 right-0 w-full max-w-md bg-white shadow-2xl flex flex-col">
        <div className="p-6 border-b border-gray-100 flex items-center justify-between">
          <h2 className="text-xl font-bold text-gray-900">Admin Configuration</h2>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
            <svg className="w-6 h-6 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="flex border-b border-gray-100">
          <button 
            className={`flex-1 py-4 text-sm font-semibold transition-colors ${activeTab === 'create' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-500 hover:text-gray-700'}`}
            onClick={() => setActiveTab('create')}
          >
            New Creator
          </button>
          <button 
            className={`flex-1 py-4 text-sm font-semibold transition-colors ${activeTab === 'link' ? 'text-blue-600 border-b-2 border-blue-600' : 'text-gray-500 hover:text-gray-700'}`}
            onClick={() => setActiveTab('link')}
          >
            Link Account
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          {error && (
            <div className="mb-6 p-4 bg-red-50 border border-red-100 text-red-600 text-sm rounded-lg">
              {error}
            </div>
          )}

          {activeTab === 'create' ? (
            <form onSubmit={handleCreateCreator} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Creator Name</label>
                <input 
                  type="text" 
                  className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                  placeholder="e.g. Sarah Jenkins"
                  value={newCreatorName}
                  onChange={(e) => setNewCreatorName(e.target.value)}
                  required
                />
              </div>
              <button 
                type="submit" 
                disabled={loading}
                className="w-full py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50"
              >
                {loading ? 'Registering...' : 'Register Creator'}
              </button>
            </form>
          ) : (
            <form onSubmit={handleLinkAccount} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Select Creator</label>
                <select 
                  className="w-full px-4 py-2 border border-gray-200 rounded-lg outline-none"
                  value={selectedCreatorId}
                  onChange={(e) => setSelectedCreatorId(Number(e.target.value))}
                  required
                >
                  <option value="">Choose a creator...</option>
                  {creators.map(c => (
                    <option key={c.id} value={c.id}>{c.name}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Social Platform</label>
                <div className="grid grid-cols-3 gap-2">
                  <button 
                    type="button"
                    className={`py-2 rounded-lg border text-xs font-semibold transition-all ${accountData.platform === 'tiktok' ? 'bg-black text-white border-black' : 'bg-white text-gray-700 border-gray-200'}`}
                    onClick={() => setAccountData({...accountData, platform: 'tiktok'})}
                  >
                    TikTok
                  </button>
                  <button 
                    type="button"
                    className={`py-2 rounded-lg border text-xs font-semibold transition-all ${accountData.platform === 'meta' ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white border-transparent' : 'bg-white text-gray-700 border-gray-200'}`}
                    onClick={() => setAccountData({...accountData, platform: 'meta'})}
                  >
                    Meta
                  </button>
                  <button 
                    type="button"
                    className={`py-2 rounded-lg border text-xs font-semibold transition-all ${accountData.platform === 'youtube' ? 'bg-[#FF0000] text-white border-[#FF0000]' : 'bg-white text-gray-700 border-gray-200'}`}
                    onClick={() => setAccountData({...accountData, platform: 'youtube'})}
                  >
                    YouTube
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Paste Profile URL (Optional)</label>
                <div className="flex space-x-2">
                  <input 
                    type="text" 
                    className="flex-1 px-4 py-2 border border-gray-200 rounded-lg outline-none text-sm"
                    placeholder="https://youtube.com/@handle"
                    value={profileUrl}
                    onChange={(e) => setProfileUrl(e.target.value)}
                  />
                  <button
                    type="button"
                    onClick={handleResolveId}
                    disabled={resolving || !profileUrl}
                    className="px-4 py-2 bg-gray-100 text-gray-700 text-xs font-bold rounded-lg hover:bg-gray-200 transition-all disabled:opacity-50"
                  >
                    {resolving ? '...' : 'Resolve'}
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Account Handle/ID</label>
                <input 
                  type="text" 
                  className="w-full px-4 py-2 border border-gray-200 rounded-lg outline-none"
                  placeholder="@username or ID"
                  value={accountData.platform_account_id}
                  onChange={(e) => setAccountData({...accountData, platform_account_id: e.target.value})}
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Access Token</label>
                <input 
                  type="password" 
                  className="w-full px-4 py-2 border border-gray-200 rounded-lg outline-none"
                  placeholder="Enter API token"
                  value={accountData.access_token}
                  onChange={(e) => setAccountData({...accountData, access_token: e.target.value})}
                  required
                />
              </div>

              <div className="p-4 bg-amber-50 border border-amber-100 rounded-lg flex items-start space-x-3">
                <svg className="w-5 h-5 text-amber-500 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <p className="text-xs text-amber-800">
                  Note: A creator can have a maximum of 3 accounts linked across platforms.
                </p>
              </div>

              <button 
                type="submit" 
                disabled={loading}
                className="w-full py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50"
              >
                {loading ? 'Linking...' : 'Link Account'}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
