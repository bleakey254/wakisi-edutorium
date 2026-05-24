/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { 
  Search as SearchIcon, 
  ShoppingBag, 
  X, 
  ArrowRight, 
  ArrowLeft, 
  Check, 
  BookOpen, 
  Info,
  Layers,
  Sparkles,
  ShoppingBag as BagIcon,
  Trash2
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { ARTICLES, DESIGNERS, EDITIONS } from "./data";
import { Article, Designer, Edition } from "./types";

export default function App() {
  // Navigation & view states
  const [view, setView] = useState<"home" | "editions" | "designers" | "archive" | "basket">("home");
  const [activeEditionId, setActiveEditionId] = useState<string>("014");
  const [activeArticleId, setActiveArticleId] = useState<string>("neg-space");
  const [readingArticle, setReadingArticle] = useState<Article | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  
  // Shopping basket state
  const [basket, setBasket] = useState<Edition[]>([]);
  const [checkedOut, setCheckedOut] = useState(false);
  const [customerInfo, setCustomerInfo] = useState({ name: "", email: "", address: "", city: "", zip: "" });

  const activeEdition = EDITIONS.find(e => e.id === activeEditionId) || EDITIONS[0];
  const activeArticle = ARTICLES.find(a => a.id === activeArticleId) || ARTICLES[0];

  // Subset of articles that belong to the active issue
  const issueArticles = ARTICLES.filter(a => a.issue === activeEditionId);

  // Filtered lists for search and archive
  const filteredArticles = ARTICLES.filter(art => 
    art.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    art.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
    art.author.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredDesigners = DESIGNERS.filter(des =>
    des.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    des.philosophy.toLowerCase().includes(searchQuery.toLowerCase()) ||
    des.discipline.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Add issue to basket
  const addToBasket = (edition: Edition) => {
    setBasket(prev => [...prev, edition]);
    // Optionally alert or animate basket
  };

  // Remove from basket
  const removeFromBasket = (indexToRemove: number) => {
    setBasket(prev => prev.filter((_, i) => i !== indexToRemove));
  };

  // Compute total
  const basketTotal = basket.reduce((acc, ed) => acc + ed.price, 0);

  // Smooth checkout completion
  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerInfo.name || !customerInfo.email || !customerInfo.address) return;
    setCheckedOut(true);
  };

  const handleResetCheckout = () => {
    setCheckedOut(false);
    setBasket([]);
    setCustomerInfo({ name: "", email: "", address: "", city: "", zip: "" });
    setView("home");
  };

  return (
    <div className="min-h-screen w-full bg-[#F5F2ED] text-[#1A1A1A] font-sans flex flex-col justify-between overflow-x-hiddenSelection antialiased selection:bg-[#1A1A1A] selection:text-[#F5F2ED]">
      
      {/* Search Overlay Layout */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-[#F5F2ED]/95 z-50 flex flex-col p-6 md:p-12 overflow-y-auto"
          >
            <div className="max-w-4xl mx-auto w-full flex-1 flex flex-col">
              <div className="flex justify-end mb-8">
                <button 
                  onClick={() => { setSearchOpen(false); setSearchQuery(""); }}
                  className="p-2 hover:opacity-75 transition-opacity duration-200"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>

              <div className="border-b border-[#1A1A1A]/30 pb-4 mb-10">
                <input 
                  type="text"
                  placeholder="Type to search essays, design theories, or authors..."
                  autoFocus
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-transparent border-none text-2xl md:text-4xl font-serif italic outline-none placeholder:text-[#1A1A1A]/30"
                />
              </div>

              {/* Search Results */}
              <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-12">
                <div>
                  <h3 className="text-xs uppercase tracking-[0.2em] font-medium opacity-50 mb-6 border-b border-[#1A1A1A]/10 pb-2">Matching Articles ({filteredArticles.length})</h3>
                  <div className="flex flex-col gap-6">
                    {filteredArticles.length > 0 ? (
                      filteredArticles.map(art => (
                        <div key={art.id} className="group cursor-pointer" onClick={() => { setReadingArticle(art); setSearchOpen(false); setSearchQuery(""); }}>
                          <span className="block text-[10px] uppercase tracking-[0.15em] opacity-40 mb-1">{art.category} • {EDITIONS.find(e=>e.id===art.issue)?.number}</span>
                          <h4 className="font-serif text-xl italic group-hover:underline leading-snug">{art.title}</h4>
                          <p className="text-xs opacity-70 mt-1 line-clamp-2 font-light">{art.summary}</p>
                        </div>
                      ))
                    ) : (
                      <p className="text-sm italic opacity-50">No matching design articles found.</p>
                    )}
                  </div>
                </div>

                <div>
                  <h3 className="text-xs uppercase tracking-[0.2em] font-medium opacity-50 mb-6 border-b border-[#1A1A1A]/10 pb-2">Minimalist Designers ({filteredDesigners.length})</h3>
                  <div className="flex flex-col gap-6">
                    {filteredDesigners.length > 0 ? (
                      filteredDesigners.map(des => (
                        <div key={des.id} className="group cursor-pointer" onClick={() => { setView("designers"); setSearchOpen(false); setSearchQuery(""); }}>
                          <span className="block text-[10px] uppercase tracking-[0.15em] opacity-40 mb-1">{des.discipline} • {des.location}</span>
                          <h4 className="font-serif text-xl italic group-hover:underline leading-snug">{des.name}</h4>
                          <p className="text-xs opacity-70 mt-1 line-clamp-2 font-light">{des.bio}</p>
                        </div>
                      ))
                    ) : (
                      <p className="text-sm italic opacity-50">No design professionals found.</p>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Expanded Article Reading Panel (Drawer) */}
      <AnimatePresence>
        {readingArticle && (
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 180 }}
            className="fixed inset-0 md:left-1/3 bg-[#F5F2ED] border-l border-[#1A1A1A]/15 z-40 flex flex-col shadow-2xl overflow-y-auto"
          >
            {/* Top Bar inside reader */}
            <div className="sticky top-0 bg-[#F5F2ED]/95 backdrop-blur-md px-6 md:px-12 py-6 border-b border-[#1A1A1A]/10 flex justify-between items-center z-10">
              <button 
                onClick={() => setReadingArticle(null)}
                className="flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] font-bold opacity-60 hover:opacity-100 transition-opacity"
              >
                <ArrowLeft className="w-3.5 h-3.5" /> Back to Journal
              </button>
              <span className="text-[10px] uppercase tracking-[0.2em] opacity-40 font-mono">
                {readingArticle.readTime}
              </span>
            </div>

            {/* Reading Content */}
            <div className="flex-1 max-w-2xl mx-auto w-full px-6 md:px-12 py-12 flex flex-col justify-between">
              <div>
                <span className="text-[11px] uppercase tracking-[0.25em] font-semibold opacity-50 block mb-3">
                  {readingArticle.category} — {EDITIONS.find(e=>e.id===readingArticle.issue)?.number}
                </span>
                
                <h1 className="text-4xl md:text-6.5xl font-serif italic tracking-tight leading-[1.05] mb-4">
                  {readingArticle.title}
                </h1>

                {readingArticle.subtitle && (
                  <p className="text-lg md:text-xl font-serif text-[#1A1A1A]/80 italic font-light tracking-wide mb-8 border-b border-[#1A1A1A]/10 pb-8">
                    {readingArticle.subtitle}
                  </p>
                )}

                <div className="flex items-center justify-between gap-4 mb-10 text-[10px] uppercase tracking-[0.2em] font-semibold text-[#1A1A1A]/50">
                  <span>Author: {readingArticle.author}</span>
                  <span>Curation: The Collective Studio</span>
                </div>

                {/* Cover visual or generated art block */}
                <div className="w-full aspect-[4/3] bg-[#2A2A2A] overflow-hidden mb-12 shadow-lg relative group">
                  <img 
                    src={readingArticle.imageUrl} 
                    alt={readingArticle.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover opacity-90 group-hover:scale-105 transition-transform duration-700 brightness-95"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/25 to-transparent"></div>
                </div>

                {/* Article body paragraphs */}
                <div className="font-serif text-lg md:text-xl leading-relaxed text-[#1A1A1A]/85 space-y-8 font-light tracking-wide">
                  {readingArticle.content.map((para, idx) => (
                    <p 
                      key={idx} 
                      className={idx === 0 ? "editorial-drop-cap italic leading-relaxed text-xl" : ""}
                    >
                      {para}
                    </p>
                  ))}
                </div>

                {/* Pull Quote */}
                {readingArticle.pullQuote && (
                  <div className="my-16 border-t border-b border-[#1A1A1A]/15 py-10 px-4 text-center">
                    <p className="font-serif text-2xl md:text-3.5xl italic leading-relaxed text-[#1A1A1A]/90 max-w-lg mx-auto">
                      &ldquo;{readingArticle.pullQuote}&rdquo;
                    </p>
                    <span className="block text-[9px] uppercase tracking-[0.3em] font-bold opacity-40 mt-6">— Editorial Curators</span>
                  </div>
                )}
              </div>

              {/* Reader Footer close block */}
              <div className="mt-16 pt-10 border-t border-[#1A1A1A]/10 text-center">
                <button 
                  onClick={() => setReadingArticle(null)}
                  className="px-8 py-3 border border-[#1A1A1A] hover:bg-[#1A1A1A] hover:text-[#F5F2ED] transition-colors duration-300 text-xs uppercase tracking-[0.25em] font-bold"
                >
                  Close Article View
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Structural Wrapper */}
      <div className="max-w-[1240px] w-full mx-auto px-6 md:px-12 py-10 flex flex-col flex-1 justify-between gap-8 md:gap-16">
        
        {/* Top Editorial Header Navigation */}
        <nav className="flex justify-between items-center border-b border-[#1A1A1A]/10 pb-6">
          <div className="flex space-x-6 md:space-x-12 select-none">
            <span 
              onClick={() => { setView("editions"); setReadingArticle(null); }} 
              className={`text-[10px] uppercase tracking-[0.2em] font-bold cursor-pointer transition-colors duration-200 ${view === "editions" ? "text-[#1A1A1A] underline underline-offset-4" : "opacity-50 hover:opacity-100"}`}
            >
              Editions
            </span>
            <span 
              onClick={() => { setView("designers"); setReadingArticle(null); }} 
              className={`text-[10px] uppercase tracking-[0.2em] font-bold cursor-pointer transition-colors duration-200 ${view === "designers" ? "text-[#1A1A1A] underline underline-offset-4" : "opacity-50 hover:opacity-100"}`}
            >
              Designers
            </span>
            <span 
              onClick={() => { setView("archive"); setReadingArticle(null); }} 
              className={`text-[10px] uppercase tracking-[0.2em] font-bold cursor-pointer transition-colors duration-200 ${view === "archive" ? "text-[#1A1A1A] underline underline-offset-4" : "opacity-50 hover:opacity-100"}`}
            >
              Archive
            </span>
          </div>
          <div 
            onClick={() => { setView("home"); setReadingArticle(null); }} 
            className="text-2xl md:text-3.5xl font-serif italic tracking-tighter cursor-pointer select-none active:scale-98 transition-transform"
          >
            The Collective
          </div>
          <div className="flex space-x-6 md:space-x-12 items-center select-none">
            <span 
              onClick={() => setSearchOpen(true)} 
              className="text-[10px] uppercase tracking-[0.2em] font-bold cursor-pointer opacity-50 hover:opacity-100 transition-opacity flex items-center gap-1.5"
            >
              <SearchIcon className="w-3.5 h-3.5 stroke-2" /> Search
            </span>
            <span 
              onClick={() => { setView("basket"); setReadingArticle(null); }} 
              className={`text-[10px] uppercase tracking-[0.2em] font-bold cursor-pointer transition-colors duration-200 flex items-center gap-2 ${view === 'basket' ? 'text-[#1A1A1A]' : 'opacity-50 hover:opacity-100'}`}
            >
              <ShoppingBag className="w-3.5 h-3.5 stroke-2" /> Basket ({basket.length})
            </span>
          </div>
        </nav>

        {/* Dynamic Views Rendering based on Navigation State */}
        <div className="flex-1 flex flex-col md:flex-row gap-10 md:gap-16">
          
          {/* LEFT SIDEBAR SECTION: ISSUE LIST / GENERAL DETAILS (Hidden on small views) */}
          <div className="w-full md:w-16 flex flex-col justify-between items-center shrink-0 border-b md:border-b-0 md:border-r border-[#1A1A1A]/10 pb-4 md:pb-0 md:pr-4">
            <div className="rotate-0 md:rotate-180 md:[writing-mode:vertical-rl] text-[10px] uppercase tracking-[0.3em] font-bold opacity-30 flex items-center justify-center gap-4 py-2 select-none">
              <span>{activeEdition.number} — {activeEdition.season} {activeEdition.year}</span>
              <span className="hidden md:inline">•</span>
              <span>The Silence of Form Series</span>
            </div>
            
            {/* Quick mini switcher for physical editions */}
            <div className="hidden md:flex flex-col gap-3 pt-6 items-center w-full">
              <span className="text-[7.5px] uppercase tracking-[0.1em] font-bold opacity-20 block select-none">Curated Issues</span>
              {EDITIONS.map(ed => (
                <button
                  key={ed.id}
                  onClick={() => {
                    setActiveEditionId(ed.id);
                    // Match a sibling article of that edition to display as active
                    const suitableArticle = ARTICLES.find(a => a.issue === ed.id);
                    if (suitableArticle) setActiveArticleId(suitableArticle.id);
                  }}
                  className={`w-6 h-6 rounded-full flex items-center justify-center text-[9px] font-bold border transition-all ${
                    activeEditionId === ed.id 
                      ? "border-[#1A1A1A] bg-[#1A1A1A] text-[#F5F2ED]" 
                      : "border-[#1A1A1A]/30 opacity-50 hover:opacity-100 text-[#1A1A1A] hover:bg-[#1A1A1A]/5"
                  }`}
                  title={`${ed.number}: ${ed.title}`}
                >
                  {ed.id}
                </button>
              ))}
            </div>
          </div>

          {/* MAIN DYNAMIC INNER VIEW */}
          <main className="flex-1">
            <AnimatePresence mode="wait">
              
              {/* VIEW 1: HOME/JOURNAL ROW LAYOUT */}
              {view === "home" && (
                <motion.div 
                  key="home"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.35 }}
                  className="flex flex-col lg:flex-row gap-10 lg:gap-16 h-full items-stretch"
                >
                  
                  {/* MIDDLE COVER COMPONENT: Beautiful Hero Cover */}
                  <div className="flex-1 flex flex-col justify-center items-center relative py-6">
                    <div className="relative group max-w-[480px] w-full aspect-[3.5/4.2] bg-[#2A2A2A] shadow-2xl overflow-hidden transition-transform duration-500 hover:scale-[1.01]">
                      <img 
                        src={activeArticle.imageUrl}
                        alt={activeArticle.title}
                        referrerPolicy="no-referrer"
                        className="absolute inset-0 w-full h-full object-cover opacity-90 transition-all duration-700 ease-in-out group-hover:scale-105 group-hover:contrast-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent"></div>
                      
                      {/* Interactive Reader Button Overlay */}
                      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-[#1A1A1A]/40 backdrop-blur-[2px]">
                        <button
                          onClick={() => setReadingArticle(activeArticle)}
                          className="bg-[#F5F2ED] text-[#1A1A1A] px-6 py-3 text-[10px] uppercase tracking-[0.25em] font-bold flex items-center gap-2 hover:bg-[#1A1A1A] hover:text-[#F5F2ED] transition-colors duration-200 shadow-xl"
                        >
                          <BookOpen className="w-3.5 h-3.5" /> Read Essay
                        </button>
                      </div>

                      {/* Cover Details */}
                      <div className="absolute bottom-6 left-6 right-6 text-[#F5F2ED] z-10 pointer-events-none">
                        <p className="text-[9px] uppercase tracking-[0.25em] mb-2 opacity-75 font-semibold">
                          {activeArticle.category} — {activeEdition.number}
                        </p>
                        <h2 className="text-2.5xl md:text-3.5xl font-serif italic leading-none tracking-normal">
                          {activeArticle.title}
                        </h2>
                      </div>
                    </div>

                    {/* Giant Overlapping Translucent/Invisible text backgrounds for artistic space */}
                    <h1 className="absolute top-1/2 left-0 -translate-y-1/2 -ml-16 xl:-ml-28 text-[120px] xl:text-[200px] font-serif leading-[0.8] opacity-[0.035] pointer-events-none select-none italic font-semibold">
                      {activeArticle.id === "neg-space" ? "VOID" : activeArticle.id === "brutalism-kyoto" ? "ZEN" : "GRAIN"}
                    </h1>
                  </div>

                  {/* RIGHT PANEL COMPONENT: Editorial Quote, Excerpt, Actions & Sibling Switcher */}
                  <div className="w-full lg:w-[350px] flex flex-col justify-between lg:border-l lg:border-[#1A1A1A]/10 lg:pl-12 py-4 gap-8">
                    <div>
                      <h3 className="text-[10px] uppercase tracking-[0.3em] font-bold mb-4 text-[#5A5A40]">
                        The Editorial Focus
                      </h3>
                      
                      {/* Large decorative quotation */}
                      <p className="font-serif text-xl md:text-2xl leading-relaxed italic mb-5 text-[#1A1A1A]/90">
                        &ldquo;{activeArticle.pullQuote || activeArticle.summary}&rdquo;
                      </p>
                      
                      <p className="text-sm leading-relaxed text-[#1A1A1A]/70 font-light mb-8">
                        {activeArticle.summary}
                      </p>

                      <button
                        onClick={() => setReadingArticle(activeArticle)}
                        className="flex items-center gap-1.5 text-[10.5px] uppercase tracking-[0.2em] font-bold underline underline-offset-4 decoration-1 group hover:text-[#5A5A40] transition-colors"
                      >
                        Launch Reading View <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1.5 transition-transform" />
                      </button>
                    </div>

                    {/* Quick printed hardcopy upgrade panel */}
                    <div className="bg-[#1A1A1A]/4 border border-[#1A1A1A]/10 p-5 flex flex-col gap-3">
                      <div className="flex justify-between items-start">
                        <div>
                          <span className="text-[8px] uppercase tracking-[0.15em] font-bold opacity-40 block">PHYSICAL EDITION</span>
                          <span className="font-serif italic text-lg">{activeEdition.number}</span>
                        </div>
                        <span className="font-mono text-sm">${activeEdition.price.toFixed(2)}</span>
                      </div>
                      <p className="text-xs opacity-60 font-light leading-relaxed">
                        Order a limited-print issue on luxurious FSC-certified raw uncoated paper stock.
                      </p>
                      
                      {activeEdition.isAvailable ? (
                        <button
                          onClick={() => addToBasket(activeEdition)}
                          className="w-full py-2.5 bg-[#1A1A1A] text-[#F5F2ED] text-[9.5px] uppercase tracking-[0.2em] font-bold hover:bg-[#5A5A40] transition-colors duration-200 flex items-center justify-center gap-2 mt-1"
                        >
                          <ShoppingBag className="w-3 h-3" /> Add Printed Issue to Basket
                        </button>
                      ) : (
                        <button
                          disabled
                          className="w-full py-2.5 bg-[#1A1A1A]/10 text-[#1A1A1A]/40 text-[9.5px] uppercase tracking-[0.2em] font-bold cursor-not-allowed text-center mt-1"
                        >
                          Sold Out / Out of Stock
                        </button>
                      )}
                    </div>

                    {/* SIBLING ESSAY SELECTOR */}
                    <div className="flex flex-col gap-4">
                      <h4 className="text-[8.5px] uppercase tracking-[0.25em] font-bold opacity-30 mt-4">Articles in {activeEdition.number}</h4>
                      <div className="h-[1.5px] w-full bg-[#1A1A1A]/10"></div>
                      
                      <div className="flex flex-col gap-3.5">
                        {issueArticles.map(art => (
                          <div 
                            key={art.id} 
                            onClick={() => setActiveArticleId(art.id)}
                            className="flex justify-between items-end group cursor-pointer"
                          >
                            <div className="max-w-[90%]">
                              <span className={`block text-[8px] uppercase tracking-[0.2em] font-bold opacity-40 mb-0.5 ${
                                activeArticleId === art.id ? "text-[#5A5A40]" : ""
                              }`}>
                                {art.category} {activeArticleId === art.id ? "• Active" : ""}
                              </span>
                              <span className={`text-[13.5px] font-semibold transition-colors ${
                                activeArticleId === art.id ? "text-[#5A5A40]" : "group-hover:text-black"
                              }`}>
                                {art.title}
                              </span>
                            </div>
                            <span className="text-lg group-hover:translate-x-1.5 transition-transform opacity-60">→</span>
                          </div>
                        ))}
                      </div>
                    </div>

                  </div>
                </motion.div>
              )}

              {/* VIEW 2: EDITIONS GRID VIEW */}
              {view === "editions" && (
                <motion.div 
                  key="editions"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.35 }}
                  className="py-2"
                >
                  <div className="mb-10 max-w-xl">
                    <h2 className="text-[11px] uppercase tracking-[0.3em] font-bold mb-3 text-[#5A5A40]">The Printed Archive Catalog</h2>
                    <h3 className="text-3xl font-serif italic mb-4">Curating Physical Volume Space</h3>
                    <p className="text-sm text-[#1A1A1A]/70 font-light leading-relaxed">
                      Every Collective issue is printed using ultra-heavy organic materials and textured, non-reflective Japanese papers. Perfect tactile companions for minimalist enthusiasts.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                    {EDITIONS.map(ed => {
                      const sampleArticle = ARTICLES.find(a => a.issue === ed.id);
                      return (
                        <div key={ed.id} className="border border-[#1A1A1A]/10 p-6 flex flex-col justify-between hover:border-[#1A1A1A]/30 transition-all bg-[#1A1A1A]/2">
                          <div>
                            <span className="text-[9px] uppercase tracking-[0.2em] font-bold opacity-40 block mb-1">
                              {ed.season} {ed.year}
                            </span>
                            <h4 className="text-2xl font-serif italic mb-1">{ed.number}</h4>
                            <p className="text-xs font-mono opacity-60 mb-6">{ed.title}</p>

                            <div className="aspect-[4/5] bg-[#2A2A2A] overflow-hidden mb-6 shadow relative">
                              <img 
                                src={sampleArticle?.imageUrl || "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=500&q=80"}
                                alt={ed.title}
                                referrerPolicy="no-referrer"
                                className="w-full h-full object-cover grayscale opacity-85 hover:grayscale-0 transition-all duration-500"
                              />
                              {!ed.isAvailable && (
                                <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
                                  <span className="text-[9px] uppercase tracking-[0.2em] font-bold text-white bg-transparent border border-white-30 px-3 py-1.5">
                                    Sold Out
                                  </span>
                                </div>
                              )}
                            </div>
                          </div>

                          <div className="flex flex-col gap-3">
                            <div className="flex justify-between items-center text-sm font-semibold">
                              <span>Print Issue Price</span>
                              <span className="font-mono text-xs">${ed.price.toFixed(2)} USD</span>
                            </div>
                            
                            <div className="grid grid-cols-2 gap-2 mt-1">
                              <button
                                onClick={() => {
                                  setActiveEditionId(ed.id);
                                  const matches = ARTICLES.find(a => a.issue === ed.id);
                                  if (matches) setActiveArticleId(matches.id);
                                  setView("home");
                                }}
                                className="w-full py-2 border border-[#1A1A1A] hover:bg-[#1A1A1A] hover:text-[#F5F2ED] text-[9px] uppercase tracking-[0.15em] font-bold transition-all text-center"
                              >
                                Read Digital
                              </button>

                              {ed.isAvailable ? (
                                <button
                                  onClick={() => addToBasket(ed)}
                                  className="w-full py-2 bg-[#1A1A1A] text-[#F5F2ED] text-[9px] uppercase tracking-[0.15em] font-bold hover:bg-[#5A5A40] transition-colors"
                                >
                                  Buy Copy
                                </button>
                              ) : (
                                <button
                                  disabled
                                  className="w-full py-2 bg-[#1A1A1A]/10 text-[#1A1A1A]/30 text-[9px] uppercase tracking-[0.15em] font-bold cursor-not-allowed"
                                >
                                  Out of stock
                                </button>
                              )}
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </motion.div>
              )}

              {/* VIEW 3: DESIGNERS DIRECTORY */}
              {view === "designers" && (
                <motion.div 
                  key="designers"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.35 }}
                  className="py-2"
                >
                  <div className="mb-10 max-w-xl">
                    <h2 className="text-[11px] uppercase tracking-[0.3em] font-bold mb-3 text-[#5A5A40]">Curated Creative Directory</h2>
                    <h3 className="text-3xl font-serif italic mb-4">The Visionaries of Silence & Form</h3>
                    <p className="text-sm text-[#1A1A1A]/70 font-light leading-relaxed">
                      We celebrate designers, painters, and architects who strip their objects down to the bone. Emphasizing utility, raw materiality, and spatial humility.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
                    {DESIGNERS.map(des => (
                      <div key={des.id} className="border border-[#1A1A1A]/10 p-8 flex flex-col justify-between hover:bg-[#1A1A1A]/3 transition-colors duration-200">
                        <div>
                          <div className="flex justify-between items-start mb-4">
                            <div>
                              <h4 className="text-2.5xl font-serif italic leading-tight">{des.name}</h4>
                              <span className="text-[9px] uppercase tracking-[0.2em] font-bold opacity-50 block mt-1">{des.discipline}</span>
                            </div>
                            <span className="text-[10px] uppercase tracking-[0.15em] opacity-40 font-mono bg-[#1A1A1A]/5 px-2.5 py-1">
                              {des.location}
                            </span>
                          </div>

                          <p className="text-sm text-[#1A1A1A]/75 font-light leading-relaxed mb-6">
                            {des.bio}
                          </p>

                          <div className="mb-6 bg-[#1A1A1A]/2 p-4 border-l-2 border-[#1A1A1A]/30">
                            <span className="text-[8px] uppercase tracking-[0.15em] font-bold opacity-40 block mb-1">Core Philosophy</span>
                            <p className="text-xs italic leading-relaxed text-[#1A1A1A]/80 font-light">&ldquo;{des.philosophy}&rdquo;</p>
                          </div>

                          <div className="mb-6">
                            <span className="text-[8px] uppercase tracking-[0.15em] font-bold opacity-40 block mb-2">Key Highlights / Works</span>
                            <div className="flex flex-wrap gap-1.5">
                              {des.works.map((work, i) => (
                                <span key={i} className="text-[10px] font-mono opacity-70 bg-[#1A1A1A]/4 px-2 py-0.5 border border-[#1A1A1A]/5">
                                  {work}
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>

                        <div className="pt-6 border-t border-[#1A1A1A]/10 mt-4">
                          <p className="font-serif italic text-base font-light text-[#5A5A40]">
                            &ldquo;{des.quote}&rdquo;
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}

              {/* VIEW 4: ARCHIVE / SEARCH COMPONENT */}
              {view === "archive" && (
                <motion.div 
                  key="archive"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.35 }}
                  className="py-2"
                >
                  <div className="mb-10 max-w-xl">
                    <h2 className="text-[11px] uppercase tracking-[0.3em] font-bold mb-3 text-[#5A5A40]">The Complete Collection</h2>
                    <h3 className="text-3xl font-serif italic mb-4">Historical Curation</h3>
                    <p className="text-sm text-[#1A1A1A]/70 font-light leading-relaxed">
                      All published essays and interviews stored systematically. Search and filter by clicking the Search button in the layout, or browse our chronological catalogue below.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {ARTICLES.map(art => {
                      const parentEdition = EDITIONS.find(e => e.id === art.issue);
                      return (
                        <div 
                          key={art.id} 
                          className="group cursor-pointer border-b border-[#1A1A1A]/10 pb-8 flex justify-between items-start gap-6 hover:opacity-90"
                          onClick={() => setReadingArticle(art)}
                        >
                          <div className="flex-1">
                            <span className="text-[9px] uppercase tracking-[0.2em] font-bold opacity-40 block mb-1.5">
                              {parentEdition?.number} — {parentEdition?.season} {parentEdition?.year} | By {art.author}
                            </span>
                            <h4 className="text-2xl font-serif italic mb-2 group-hover:underline leading-tight">{art.title}</h4>
                            <p className="text-xs opacity-75 leading-relaxed font-light mb-4 line-clamp-3">{art.summary}</p>
                            <span className="text-[9px] uppercase tracking-[0.15em] font-bold text-[#5A5A40] inline-flex items-center gap-1">
                              Inquire text <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                            </span>
                          </div>

                          <div className="w-32 aspect-[3/4] bg-[#2A2A2A] overflow-hidden shrink-0 shadow">
                            <img 
                              src={art.imageUrl} 
                              alt={art.title}
                              referrerPolicy="no-referrer"
                              className="w-full h-full object-cover opacity-85 group-hover:scale-105 transition-transform duration-500"
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </motion.div>
              )}

              {/* VIEW 5: BASKET SUMMARY & CHECKOUT */}
              {view === "basket" && (
                <motion.div 
                  key="basket"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.35 }}
                  className="py-2"
                >
                  {!checkedOut ? (
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                      <div className="lg:col-span-2">
                        <h2 className="text-[11px] uppercase tracking-[0.3em] font-bold mb-4 text-[#5A5A40]">Your Print Curation Basket</h2>
                        <h3 className="text-3xl font-serif italic mb-8">Selected Limited Volumes</h3>

                        {basket.length > 0 ? (
                          <div className="flex flex-col gap-6">
                            {basket.map((item, idx) => (
                              <div key={idx} className="flex gap-6 border-b border-[#1A1A1A]/10 pb-6 items-center justify-between">
                                <div className="flex gap-4 items-center">
                                  <div className="w-14 aspect-[3/4] bg-[#2A2A2A] shrink-0 overflow-hidden shadow">
                                    <img 
                                      src={ARTICLES.find(a => a.issue === item.id)?.imageUrl || "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=500&q=80"}
                                      alt="Issue Cover"
                                      referrerPolicy="no-referrer"
                                      className="w-full h-full object-cover"
                                    />
                                  </div>
                                  <div>
                                    <h4 className="font-serif text-lg italic leading-tight">{item.number}</h4>
                                    <p className="text-xs opacity-50 font-mono">{item.season} {item.year} — &ldquo;{item.title}&rdquo;</p>
                                    <span className="text-[9.5px] uppercase tracking-[0.1em] font-bold opacity-30 mt-1 block">LIMITED PAPER EDITION</span>
                                  </div>
                                </div>

                                <div className="flex items-center gap-6">
                                  <span className="font-mono text-sm font-semibold">${item.price.toFixed(2)}</span>
                                  <button 
                                    onClick={() => removeFromBasket(idx)}
                                    className="p-1.5 opacity-40 hover:opacity-100 hover:text-red-700 transition-colors"
                                    title="Remove this copy"
                                  >
                                    <Trash2 className="w-4 h-4" />
                                  </button>
                                </div>
                              </div>
                            ))}

                            <div className="flex justify-between items-center pt-4 border-t border-[#1A1A1A]/10">
                              <span className="text-sm font-bold uppercase tracking-[0.1em]">Curation Subtotal</span>
                              <span className="text-xl font-mono font-bold">${basketTotal.toFixed(2)} USD</span>
                            </div>

                            <p className="text-xs opacity-50 mt-2 font-light">
                              * Custom printed issues include tracking numbers, and are packed securely in reinforced recycled cardboard folders. Shipping fees calculated upon delivery destinations ($0.00 standard).
                            </p>
                          </div>
                        ) : (
                          <div className="border border-dashed border-[#1A1A1A]/20 p-12 text-center rounded-sm">
                            <BagIcon className="w-8 h-8 opacity-25 mx-auto mb-4" />
                            <p className="text-sm italic opacity-50">Your basket is currently empty.</p>
                            <button
                              onClick={() => setView("editions")}
                              className="mt-6 px-6 py-2 border border-[#1A1A1A] hover:bg-[#1A1A1A] hover:text-[#F5F2ED] text-[10px] uppercase tracking-[0.15em] font-bold transition-all inline-block"
                            >
                              Browse Printed Editions
                            </button>
                          </div>
                        )}
                      </div>

                      {/* CHECKOUT Minimalist Form Box */}
                      <div className="bg-[#1A1A1A]/3 border border-[#1A1A1A]/10 p-6 flex flex-col justify-between">
                        <div>
                          <h4 className="text-[10px] uppercase tracking-[0.2em] font-bold opacity-40 mb-1">SECURE MINIMALIST CHECKOUT</h4>
                          <h5 className="font-serif text-xl italic mb-6">Delivery Particulars</h5>

                          <form onSubmit={handleCheckoutSubmit} className="flex flex-col gap-4">
                            <div>
                              <label className="block text-[8px] uppercase tracking-[0.15em] font-bold opacity-50 mb-1.5">Full Recipient Name</label>
                              <input 
                                type="text" 
                                required
                                value={customerInfo.name}
                                onChange={e => setCustomerInfo({...customerInfo, name: e.target.value})}
                                disabled={basket.length === 0}
                                placeholder="e.g., Alexandra Pawson"
                                className="w-full bg-[#F5F2ED] border border-[#1A1A1A]/15 px-3 py-2 text-sm outline-none placeholder:opacity-30 disabled:opacity-50"
                              />
                            </div>

                            <div>
                              <label className="block text-[8px] uppercase tracking-[0.15em] font-bold opacity-50 mb-1.5">Email Address</label>
                              <input 
                                type="email" 
                                required
                                value={customerInfo.email}
                                onChange={e => setCustomerInfo({...customerInfo, email: e.target.value})}
                                disabled={basket.length === 0}
                                placeholder="alex@pawsonminimalism.com"
                                className="w-full bg-[#F5F2ED] border border-[#1A1A1A]/15 px-3 py-2 text-sm outline-none placeholder:opacity-30 disabled:opacity-50"
                              />
                            </div>

                            <div>
                              <label className="block text-[8px] uppercase tracking-[0.15em] font-bold opacity-50 mb-1.5">Shipping Destination Address</label>
                              <input 
                                type="text" 
                                required
                                value={customerInfo.address}
                                onChange={e => setCustomerInfo({...customerInfo, address: e.target.value})}
                                disabled={basket.length === 0}
                                placeholder="12 Brutalist Concrete Way, Flat B"
                                className="w-full bg-[#F5F2ED] border border-[#1A1A1A]/15 px-3 py-2 text-sm outline-none placeholder:opacity-30 disabled:opacity-50"
                              />
                            </div>

                            <div className="grid grid-cols-2 gap-2">
                              <div>
                                <label className="block text-[8px] uppercase tracking-[0.15em] font-bold opacity-50 mb-1.5">City</label>
                                <input 
                                  type="text" 
                                  required
                                  value={customerInfo.city}
                                  onChange={e => setCustomerInfo({...customerInfo, city: e.target.value})}
                                  disabled={basket.length === 0}
                                  placeholder="Kyoto / London"
                                  className="w-full bg-[#F5F2ED] border border-[#1A1A1A]/15 px-3 py-2 text-sm outline-none placeholder:opacity-30 disabled:opacity-50"
                                />
                              </div>
                              <div>
                                <label className="block text-[8px] uppercase tracking-[0.15em] font-bold opacity-50 mb-1.5">Zip Code</label>
                                <input 
                                  type="text" 
                                  required
                                  value={customerInfo.zip}
                                  onChange={e => setCustomerInfo({...customerInfo, zip: e.target.value})}
                                  disabled={basket.length === 0}
                                  placeholder="602-0801"
                                  className="w-full bg-[#F5F2ED] border border-[#1A1A1A]/15 px-3 py-2 text-sm outline-none placeholder:opacity-30 disabled:opacity-50"
                                />
                              </div>
                            </div>

                            <button
                              type="submit"
                              disabled={basket.length === 0}
                              className="w-full py-3 bg-[#1A1A1A] text-[#F5F2ED] hover:bg-[#5A5A40] text-[9.5px] uppercase tracking-[0.2em] font-bold transition-colors mt-2 disabled:bg-opacity-20 disabled:text-[#1A1A1A]/40 disabled:cursor-not-allowed"
                            >
                              Dispatch Curated Printed Order (${basketTotal.toFixed(2)})
                            </button>
                          </form>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <motion.div 
                      initial={{ scale: 0.95, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      className="max-w-xl mx-auto py-12 text-center flex flex-col items-center"
                    >
                      <div className="w-16 h-16 rounded-full border border-emerald-600/35 text-emerald-700 flex items-center justify-center mb-6 bg-emerald-500/5">
                        <Check className="w-8 h-8 stroke-1.5" />
                      </div>
                      
                      <span className="text-[10px] uppercase tracking-[0.25em] font-mono text-[#5A5A40] block mb-2">curation dispatched</span>
                      <h3 className="font-serif text-3.5xl italic mb-4">Your Order is Sealed</h3>
                      
                      <p className="text-sm opacity-75 font-light leading-relaxed mb-6">
                        Thank you, <strong className="font-semibold">{customerInfo.name}</strong>. We have set aside copies from issue batches corresponding to your selections. A premium tracking confirmation has been routed to <span className="underline font-normal">{customerInfo.email}</span>.
                      </p>

                      <div className="bg-[#1A1A1A]/4 p-5 text-left border border-[#1A1A1A]/10 w-full mb-8">
                        <span className="text-[8px] uppercase tracking-[0.15em] font-bold opacity-40 block mb-2">SHIPPING MANIFEST DESTINATION</span>
                        <p className="font-mono text-xs opacity-80 leading-relaxed">
                          {customerInfo.address}<br />
                          {customerInfo.city}, {customerInfo.zip}
                        </p>
                      </div>

                      <button
                        onClick={handleResetCheckout}
                        className="px-8 py-3 bg-[#1A1A1A] text-[#F5F2ED] text-[10px] uppercase tracking-[0.2em] font-bold hover:bg-[#5A5A40] transition-colors"
                      >
                        Return to Reading
                      </button>
                    </motion.div>
                  )}
                </motion.div>
              )}

            </AnimatePresence>
          </main>
        </div>

        {/* Outer Global Editorial Footer */}
        <footer className="mt-8 pt-8 border-t border-[#1A1A1A]/10 flex flex-col sm:flex-row justify-between items-center text-[9px] uppercase tracking-[0.3em] font-bold opacity-40 gap-4 select-none">
          <div>© {new Date().getFullYear()} The Collective Studio</div>
          <div className="flex gap-8">
            <span className="hover:opacity-100 cursor-pointer transition-opacity">Instagram</span>
            <span className="hover:opacity-100 cursor-pointer transition-opacity">Twitter</span>
            <span className="hover:opacity-100 cursor-pointer transition-opacity">Substack</span>
          </div>
          <div>Berlin / London / Tokyo</div>
        </footer>

      </div>

    </div>
  );
}
