"use client"

import { useState, useEffect } from "react"
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Sparkles, Trophy, User, GalleryHorizontal, BarChart3, Settings } from 'lucide-react';

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-orange-100 via-pink-100 to-blue-100 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <div className="container mx-auto px-4 py-12">
        {/* Hero Section */}
        <header className="mb-12 text-center">
          <h1 className="text-5xl font-extrabold mb-3 text-black dark:text-white drop-shadow-lg">Praw Platform</h1>
          <p className="text-lg text-gray-700 dark:text-gray-300 mb-6">AI-powered art competitions, staking, betting, and NFTs. Unleash your creativity!</p>
          <div className="flex justify-center gap-4 mb-4 flex-wrap">
            <Link href="/competition/1">
              <Button size="lg" className="bg-orange-500 hover:bg-orange-600 text-white font-bold shadow-md">
                <Sparkles className="mr-2 h-5 w-5" /> Enter Today's Competition
              </Button>
            </Link>
            <Link href="/gallery">
              <Button size="lg" variant="outline" className="font-bold">
                <GalleryHorizontal className="mr-2 h-5 w-5" /> Gallery
              </Button>
            </Link>
            <Link href="/leaderboard">
              <Button size="lg" variant="outline" className="font-bold">
                <Trophy className="mr-2 h-5 w-5" /> Leaderboard
              </Button>
            </Link>
            <Link href="/profile/0x123">
              <Button size="lg" variant="outline" className="font-bold">
                <User className="mr-2 h-5 w-5" /> My Profile
              </Button>
            </Link>
            <Link href="/admin">
              <Button size="lg" variant="ghost" className="font-bold">
                <Settings className="mr-2 h-5 w-5" /> Admin
              </Button>
            </Link>
          </div>
        </header>

        {/* Features Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <Link href="/competition/1" className="group">
            <div className="rounded-xl bg-white dark:bg-gray-800 shadow-lg hover:shadow-2xl transition p-6 border-4 border-orange-200 dark:border-orange-700 cursor-pointer group-hover:scale-105">
              <Sparkles className="h-8 w-8 text-orange-500 mb-2" />
              <h2 className="text-xl font-bold mb-1">Daily Competition</h2>
              <p className="text-gray-600 dark:text-gray-300">Get a new AI prompt, draw, and compete for APT rewards.</p>
            </div>
          </Link>
          <Link href="/gallery" className="group">
            <div className="rounded-xl bg-white dark:bg-gray-800 shadow-lg hover:shadow-2xl transition p-6 border-4 border-pink-200 dark:border-pink-700 cursor-pointer group-hover:scale-105">
              <GalleryHorizontal className="h-8 w-8 text-pink-500 mb-2" />
              <h2 className="text-xl font-bold mb-1">Gallery</h2>
              <p className="text-gray-600 dark:text-gray-300">Explore all submissions and minted NFTs.</p>
            </div>
          </Link>
          <Link href="/leaderboard" className="group">
            <div className="rounded-xl bg-white dark:bg-gray-800 shadow-lg hover:shadow-2xl transition p-6 border-4 border-blue-200 dark:border-blue-700 cursor-pointer group-hover:scale-105">
              <Trophy className="h-8 w-8 text-blue-500 mb-2" />
              <h2 className="text-xl font-bold mb-1">Leaderboard</h2>
              <p className="text-gray-600 dark:text-gray-300">See the top artists and winning submissions.</p>
            </div>
          </Link>
          <Link href="/betting" className="group">
            <div className="rounded-xl bg-white dark:bg-gray-800 shadow-lg hover:shadow-2xl transition p-6 border-4 border-green-200 dark:border-green-700 cursor-pointer group-hover:scale-105">
              <BarChart3 className="h-8 w-8 text-green-500 mb-2" />
              <h2 className="text-xl font-bold mb-1">Prediction Betting</h2>
              <p className="text-gray-600 dark:text-gray-300">Bet on leaderboard positions and win APT.</p>
            </div>
          </Link>
          <Link href="/profile/0x123" className="group">
            <div className="rounded-xl bg-white dark:bg-gray-800 shadow-lg hover:shadow-2xl transition p-6 border-4 border-purple-200 dark:border-purple-700 cursor-pointer group-hover:scale-105">
              <User className="h-8 w-8 text-purple-500 mb-2" />
              <h2 className="text-xl font-bold mb-1">My Profile</h2>
              <p className="text-gray-600 dark:text-gray-300">View your stats, submissions, and NFTs.</p>
            </div>
          </Link>
          <Link href="/admin" className="group">
            <div className="rounded-xl bg-white dark:bg-gray-800 shadow-lg hover:shadow-2xl transition p-6 border-4 border-gray-300 dark:border-gray-700 cursor-pointer group-hover:scale-105">
              <Settings className="h-8 w-8 text-gray-500 mb-2" />
              <h2 className="text-xl font-bold mb-1">Admin Dashboard</h2>
              <p className="text-gray-600 dark:text-gray-300">Manage prompts, competitions, and analytics.</p>
            </div>
          </Link>
        </div>
      </div>
    </main>
  );
}


