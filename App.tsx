
import React, { useState, useEffect, useMemo } from 'react';
import { 
  Sparkles, 
  Settings2, 
  Target, 
  BookOpenCheck, 
  Package, 
  BookCheck, 
  Lightbulb, 
  Mail, 
  Printer, 
  FileDown, 
  Eye, 
  Wand2,
  BookOpen,
  ChevronRight,
  Info,
  Clock,
  Layers,
  GraduationCap,
  Quote,
  Megaphone,
  HandMetal,
  ShieldCheck,
  Accessibility
} from 'lucide-react';
import { LessonPlan, AppState, GradeLevel } from './types';
import { PILLARS, TOPICS, CA_STANDARDS, GRADE_LABELS } from './constants';
import { generateLessonPlan, remixLessonPlan, generateParentEmail } from './services/geminiService';
import Button from './components/Button';

const App: React.FC = () => {
  const [state, setState] = useState<AppState>({
    pillar: 'p1',
    grade: '1',
    topic: TOPICS['p1'][0].id,
    duration: 30,
    lesson: null,
    loading: false,
    remixing: false,
    error: null,
    researchContext: PILLARS['p1'].evidence,
    showResearch: false,
    parentEmail: null
  });

  const [remixState, setRemixState] = useState({
    theme: '',
    inclusive: true // Default to true as per user request for best practices
  });

  const availableTopics = useMemo(() => TOPICS[state.pillar] || [], [state.pillar]);
  const currentPillar = useMemo(() => PILLARS[state.pillar], [state.pillar]);
  
  const moduleLabel = useMemo(() => {
    const g = state.grade === 'tk' ? -1 : state.grade === 'k' ? 0 : parseInt(state.grade);
    if (g <= 5) return "Elementary";
    if (g <= 8) return "Middle School";
    return "High School";
  }, [state.grade]);

  useEffect(() => {
    setState(prev => ({ ...prev, researchContext: PILLARS[prev.pillar].evidence }));
  }, [state.pillar]);

  const handleGenerate = async () => {
    setState(prev => ({ ...prev, loading: true, error: null, parentEmail: null }));
    try {
      const topicName = availableTopics.find(t => t.id === state.topic)?.title || state.topic;
      const result = await generateLessonPlan(
        topicName,
        GRADE_LABELS[state.grade],
        moduleLabel,
        currentPillar.name,
        state.duration,
        state.researchContext
      );
      setState(prev => ({ ...prev, lesson: result, loading: false }));
    } catch (err) {
      setState(prev => ({ ...prev, loading: false, error: 'Failed to generate lesson. Please check your connection.' }));
    }
  };

  const handleRemix = async () => {
    if (!state.lesson || !remixState.theme) return;
    setState(prev => ({ ...prev, remixing: true }));
    try {
      const updates = await remixLessonPlan(
        state.lesson,
        remixState.theme,
        remixState.inclusive,
        GRADE_LABELS[state.grade],
        state.researchContext
      );
      
      setState(prev => {
        if (!prev.lesson) return prev;
        return {
          ...prev,
          remixing: false,
          lesson: {
            ...prev.lesson,
            ...updates,
            hook_script: updates.hook_script || prev.lesson.hook_script,
            activity_steps: (updates.activity_steps && updates.activity_steps.length > 0) 
              ? updates.activity_steps 
              : prev.lesson.activity_steps,
            remixExplanation: updates.remixExplanation || prev.lesson.remixExplanation,
            isRemixed: true
          }
        };
      });
    } catch (err) {
      setState(prev => ({ ...prev, remixing: false, error: 'Remix failed.' }));
    }
  };

  const handleParentEmail = async () => {
    if (!state.lesson) return;
    setState(prev => ({ ...prev, loading: true }));
    try {
      const topicName = availableTopics.find(t => t.id === state.topic)?.title || state.topic;
      const email = await generateParentEmail(topicName, state.lesson.objective);
      setState(prev => ({ ...prev, parentEmail: email, loading: false }));
      setTimeout(() => {
        document.getElementById('parent-email-section')?.scrollIntoView({ behavior: 'smooth' });
      }, 150);
    } catch (err) {
      setState(prev => ({ ...prev, loading: false, error: 'Failed to generate email.' }));
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC]">
      <style>{`
        .paper-shadow { box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.05), 0 8px 10px -6px rgba(0, 0, 0, 0.05); }
        .ucla-blue { color: #2774AE; }
        .bg-ucla-blue { background-color: #2774AE; }
        .ucla-dark { color: #003B5C; }
        .bg-ucla-dark { background-color: #003B5C; }
        .remix-glow { border: 1px solid rgba(139, 92, 246, 0.2); box-shadow: 0 0 20px rgba(139, 92, 246, 0.05); }
      `}</style>

      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-40 no-print">
        <div className="max-w-[1400px] mx-auto px-6 h-16 flex justify-between items-center">
          <div className="flex items-center gap-4">
            <div className="w-8 h-8 bg-ucla-dark rounded-md flex items-center justify-center text-white font-bold text-xs">DF</div>
            <div>
              <h1 className="text-base font-bold text-slate-900 leading-none">Digital Futures</h1>
              <p className="text-[10px] text-slate-400 font-medium uppercase tracking-wider mt-1">UCLA CTS × CDPH OSH</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
             <div className="hidden md:flex items-center gap-1.5 px-3 py-1 bg-slate-50 border border-slate-200 rounded-full">
               <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></div>
               <span className="text-[10px] font-bold text-slate-500 uppercase tracking-tight tracking-tight">System Ready</span>
             </div>
             <Button variant="ghost" size="sm" className="hidden lg:flex">
               <Info className="w-4 h-4" /> Curriculum Guide
             </Button>
          </div>
        </div>
      </header>

      {/* Main Grid */}
      <main className="flex-grow max-w-[1400px] mx-auto w-full px-6 py-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Navigation Sidebar */}
        <aside className="lg:col-span-3 space-y-4 no-print sticky top-20">
          <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-5 shadow-sm">
            <div className="flex items-center justify-between">
              <h2 className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
                <Settings2 className="w-3.5 h-3.5" /> Plan Configuration
              </h2>
            </div>

            <div className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-[11px] font-bold text-slate-500 uppercase ml-0.5">Wellness Pillar</label>
                <select 
                  className="w-full text-sm font-semibold border-slate-200 rounded-lg py-2.5 focus:ring-2 focus:ring-ucla-blue transition-all bg-slate-50/50"
                  value={state.pillar}
                  onChange={(e) => setState(s => ({ ...s, pillar: e.target.value, topic: TOPICS[e.target.value][0].id }))}
                >
                  {Object.values(PILLARS).map(p => (
                    <option key={p.id} value={p.id}>{p.name}</option>
                  ))}
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="text-[11px] font-bold text-slate-500 uppercase ml-0.5">Focus Topic</label>
                <select 
                  className="w-full text-sm font-semibold border-slate-200 rounded-lg py-2.5 focus:ring-2 focus:ring-ucla-blue transition-all bg-slate-50/50"
                  value={state.topic}
                  onChange={(e) => setState(s => ({ ...s, topic: e.target.value }))}
                >
                  {availableTopics.map(t => (
                    <option key={t.id} value={t.id}>{t.title}</option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <label className="text-[11px] font-bold text-slate-500 uppercase ml-0.5">Grade</label>
                  <select 
                    className="w-full text-sm font-semibold border-slate-200 rounded-lg py-2.5 focus:ring-2 focus:ring-ucla-blue transition-all bg-slate-50/50"
                    value={state.grade}
                    onChange={(e) => setState(s => ({ ...s, grade: e.target.value as GradeLevel }))}
                  >
                    {Object.keys(GRADE_LABELS).map(g => (
                      <option key={g} value={g}>{GRADE_LABELS[g].replace('Grade ', '')}</option>
                    ))}
                  </select>
                </div>
                <div className="space-y-1.5">
                  <label className="text-[11px] font-bold text-slate-500 uppercase ml-0.5">Length</label>
                  <div className="flex rounded-lg border border-slate-200 bg-slate-50/50 overflow-hidden">
                    <button onClick={() => setState(s => ({...s, duration: Math.max(15, s.duration - 5)}))} className="flex-1 hover:bg-slate-100 text-xs font-black">-</button>
                    <span className="px-2 py-2.5 text-xs font-bold bg-white border-x border-slate-200 flex items-center justify-center min-w-[40px]">{state.duration}m</span>
                    <button onClick={() => setState(s => ({...s, duration: Math.min(60, s.duration + 5)}))} className="flex-1 hover:bg-slate-100 text-xs font-black">+</button>
                  </div>
                </div>
              </div>
            </div>

            <Button 
              variant="primary" 
              className="w-full py-3 shadow-md shadow-amber-100 text-sm font-bold"
              isLoading={state.loading}
              onClick={handleGenerate}
              leftIcon={<Sparkles className="w-4 h-4" />}
            >
              Generate Scripted Plan
            </Button>
          </div>

          <div className="space-y-3">
             <button 
                onClick={() => setState(s => ({ ...s, showResearch: !s.showResearch }))}
                className="w-full bg-white border border-slate-200 rounded-xl p-3.5 flex items-center justify-between text-left hover:bg-slate-50 transition-colors shadow-sm"
              >
                <div className="flex items-center gap-2">
                  <BookCheck className="w-4 h-4 text-ucla-blue" />
                  <span className="text-xs font-bold text-slate-700">View Evidence Base</span>
                </div>
                <Eye className={`w-3.5 h-3.5 text-slate-400 transition-transform ${state.showResearch ? 'rotate-180' : ''}`} />
              </button>
              
              {state.showResearch && (
                <div className="bg-white border border-slate-200 rounded-xl p-4 animate-in slide-in-from-top-2 duration-200 shadow-sm">
                  <textarea 
                    className="w-full text-[11px] font-medium p-3 bg-slate-50 border-none rounded-md h-32 focus:ring-1 focus:ring-ucla-blue leading-relaxed text-slate-600 outline-none"
                    value={state.researchContext}
                    onChange={(e) => setState(s => ({ ...s, researchContext: e.target.value }))}
                  />
                  <p className="text-[9px] text-slate-400 mt-2 font-bold uppercase tracking-widest">Research Context Applied</p>
                </div>
              )}

              {state.lesson && (
                <div className="bg-white border border-indigo-100 remix-glow rounded-xl p-5 space-y-4 shadow-sm">
                  <div className="flex items-center gap-2 text-indigo-700">
                    <Wand2 className="w-4 h-4" />
                    <span className="text-xs font-black uppercase tracking-wider">AI Script Remix</span>
                  </div>
                  <div className="space-y-4">
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-black text-indigo-300 uppercase">Interest Theme</label>
                      <input 
                        type="text" 
                        placeholder="e.g. Video Games, Animals" 
                        className="w-full text-xs font-bold px-3 py-2.5 bg-indigo-50/30 border border-indigo-100 rounded-lg focus:ring-2 focus:ring-indigo-200 focus:outline-none placeholder:text-indigo-200"
                        value={remixState.theme}
                        onChange={(e) => setRemixState(r => ({ ...r, theme: e.target.value }))}
                      />
                    </div>
                    <label className="flex items-center gap-3 cursor-pointer group bg-indigo-50/20 p-2 rounded-lg border border-indigo-50/50">
                      <div className="relative flex items-center">
                        <input 
                          type="checkbox" 
                          className="w-4 h-4 text-indigo-600 rounded border-indigo-200 focus:ring-indigo-500"
                          checked={remixState.inclusive}
                          onChange={(e) => setRemixState(r => ({ ...r, inclusive: e.target.checked }))}
                        />
                      </div>
                      <div className="flex flex-col">
                        <span className="text-[10px] font-black text-indigo-900 uppercase tracking-tight leading-none">Best Practice Mode</span>
                        <span className="text-[9px] text-indigo-400 font-bold uppercase mt-1 leading-none">Inclusive UDL & SEL</span>
                      </div>
                    </label>
                    <Button 
                      variant="accent" 
                      size="sm"
                      className="w-full font-black tracking-widest uppercase py-2.5"
                      disabled={!remixState.theme}
                      isLoading={state.remixing}
                      onClick={handleRemix}
                    >
                      Update Scripts
                    </Button>
                  </div>
                </div>
              )}
          </div>
        </aside>

        {/* Lesson Result Area */}
        <section className="lg:col-span-9 space-y-4 min-h-[800px] flex flex-col">
          <div className="flex items-center justify-between no-print px-2">
             <div className="flex items-center gap-3">
               <div className="p-2 bg-white border border-slate-200 rounded-lg shadow-sm">
                 <BookOpen className="w-4 h-4 text-ucla-blue" />
               </div>
               <div>
                <h3 className="text-sm font-black text-slate-800 uppercase tracking-tight">Facilitator's Workspace</h3>
                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest -mt-1">Read script aloud to students</p>
               </div>
             </div>
             <div className="flex items-center gap-2">
                {state.lesson && (
                  <>
                    <Button variant="outline" size="sm" onClick={handleParentEmail} className="font-bold border-slate-300" leftIcon={<Mail className="w-3.5 h-3.5" />}>
                      Email
                    </Button>
                    <Button variant="outline" size="sm" onClick={() => window.print()} className="font-bold border-slate-300" leftIcon={<Printer className="w-3.5 h-3.5" />}>
                      Print
                    </Button>
                    <Button variant="ucla" size="sm" className="font-bold shadow-sm" leftIcon={<FileDown className="w-3.5 h-3.5" />}>
                      Save
                    </Button>
                  </>
                )}
             </div>
          </div>

          <div className="flex-grow bg-white border border-slate-200 rounded-3xl paper-shadow p-8 lg:p-16 relative lesson-page">
            {!state.lesson && !state.loading ? (
              <div className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center">
                 <div className="w-20 h-20 bg-slate-50 rounded-3xl shadow-sm flex items-center justify-center mb-8 border border-slate-100">
                    <Megaphone className="w-10 h-10 text-ucla-blue opacity-30" />
                 </div>
                 <h2 className="text-2xl font-black text-slate-900 serif-title tracking-tight mb-3">Zero-Prep Scripted Lessons</h2>
                 <p className="text-slate-500 max-w-sm text-base leading-relaxed">
                   Select a Pillar to build a complete lesson plan with ready-to-use spoken scripts for any adult facilitator.
                 </p>
                 <div className="flex flex-wrap justify-center gap-6 mt-12 w-full max-w-xl">
                   <div className="flex flex-col items-center text-center max-w-[120px]">
                     <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center mb-3">
                        <HandMetal className="w-5 h-5 text-ucla-blue" />
                     </div>
                     <p className="text-[10px] font-black text-slate-900 uppercase tracking-tighter">Foolproof DO Instructions</p>
                   </div>
                   <div className="flex flex-col items-center text-center max-w-[120px]">
                     <div className="w-10 h-10 rounded-full bg-amber-50 flex items-center justify-center mb-3">
                        <Megaphone className="w-5 h-5 text-ucla-gold" />
                     </div>
                     <p className="text-[10px] font-black text-slate-900 uppercase tracking-tighter">Word-for-Word SAY Scripts</p>
                   </div>
                   <div className="flex flex-col items-center text-center max-w-[120px]">
                     <div className="w-10 h-10 rounded-full bg-indigo-50 flex items-center justify-center mb-3">
                        <Wand2 className="w-5 h-5 text-indigo-500" />
                     </div>
                     <p className="text-[10px] font-black text-slate-900 uppercase tracking-tighter">Instant AI Theme Remix</p>
                   </div>
                 </div>
              </div>
            ) : state.loading && !state.remixing ? (
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-white/90 backdrop-blur-[4px] z-10 rounded-3xl">
                 <div className="relative w-16 h-16 mb-8">
                   <div className="absolute inset-0 border-4 border-slate-100 rounded-full"></div>
                   <div className="absolute inset-0 border-4 border-ucla-blue rounded-full border-t-transparent animate-spin"></div>
                   <Sparkles className="absolute inset-0 m-auto w-6 h-6 text-ucla-blue animate-pulse" />
                 </div>
                 <h3 className="text-lg font-black text-ucla-dark uppercase tracking-widest">Crafting Your Facilitation Path</h3>
                 <p className="mt-2 text-sm text-slate-400 font-bold uppercase tracking-tight italic">Merging research with classroom logic...</p>
              </div>
            ) : state.lesson && (
              <div className="animate-in fade-in slide-in-from-bottom-2 duration-700">
                <div className="flex flex-col md:flex-row md:items-end justify-between border-b-[8px] border-[#FFD100] pb-10 mb-12">
                  <div className="max-w-3xl">
                    <div className="flex items-center gap-3 mb-4">
                       <span className="text-[11px] font-black bg-[#003B5C] text-white px-3 py-1 rounded-full tracking-tighter uppercase shadow-sm">UCLA CENTER FOR THE TRANSFORMATION OF SCHOOLS</span>
                       <span className="text-[11px] font-bold text-slate-400 uppercase tracking-widest">PILLAR {state.pillar.replace('p', '')}: {currentPillar.name}</span>
                    </div>
                    <h1 className="text-5xl md:text-6xl font-black text-[#003B5C] serif-title tracking-tighter leading-[0.85] mb-6">
                      {availableTopics.find(t => t.id === state.topic)?.title || state.topic}
                    </h1>
                    <div className="flex flex-wrap items-center gap-6 mt-8">
                       <div className="flex items-center gap-2">
                         <div className="w-8 h-8 rounded-full bg-slate-50 flex items-center justify-center border border-slate-100 shadow-sm">
                          <Clock className="w-4 h-4 text-ucla-blue" />
                         </div>
                         <span className="text-xs font-black text-slate-800 uppercase tracking-tight">{state.duration} MIN SESSION</span>
                       </div>
                       <div className="flex items-center gap-2">
                         <div className="w-8 h-8 rounded-full bg-slate-50 flex items-center justify-center border border-slate-100 shadow-sm">
                           <GraduationCap className="w-4 h-4 text-ucla-blue" />
                         </div>
                         <span className="text-xs font-black text-slate-800 uppercase tracking-tight">{GRADE_LABELS[state.grade]}</span>
                       </div>
                    </div>
                  </div>
                </div>

                {/* Remix Adaptation Logic Section */}
                {state.lesson.isRemixed && state.lesson.remixExplanation && (
                  <div className="mb-16 bg-indigo-50 border border-indigo-100 p-8 rounded-[2.5rem] shadow-sm animate-in slide-in-from-top-4 duration-500">
                    <div className="flex items-center gap-3 mb-6">
                      <div className="w-10 h-10 bg-indigo-600 rounded-2xl flex items-center justify-center text-white shadow-lg">
                        <ShieldCheck className="w-6 h-6" />
                      </div>
                      <div>
                        <h4 className="text-lg font-black text-indigo-900 tracking-tight">Inclusive Adaptation Logic</h4>
                        <p className="text-[10px] font-black text-indigo-400 uppercase tracking-widest leading-none mt-1">Evidence-Based Instructional Strategy</p>
                      </div>
                    </div>
                    <div className="flex gap-6 items-start">
                       <Accessibility className="w-6 h-6 text-indigo-400 flex-shrink-0 mt-1" />
                       <p className="text-base text-indigo-900/80 doc-font font-bold italic leading-relaxed">
                        {state.lesson.remixExplanation}
                       </p>
                    </div>
                  </div>
                )}

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 mb-16">
                  <div className="lg:col-span-7">
                     <div className="flex items-center gap-3 mb-5">
                       <div className="w-8 h-8 bg-ucla-blue/10 rounded-lg flex items-center justify-center">
                        <Target className="w-4 h-4 text-ucla-blue" />
                       </div>
                       <h4 className="text-[11px] font-black text-ucla-blue uppercase tracking-[0.2em]">Learning Objective</h4>
                     </div>
                     <p className="text-3xl text-slate-800 doc-font font-bold leading-tight border-l-[6px] border-ucla-blue pl-8 py-2 italic bg-blue-50/20 rounded-r-2xl">
                       {state.lesson.objective}
                     </p>
                  </div>
                  <div className="lg:col-span-5 bg-slate-50 border border-slate-200/50 p-6 rounded-3xl shadow-inner">
                     <div className="flex items-center gap-3 mb-4">
                       <BookOpenCheck className="w-4 h-4 text-slate-400" />
                       <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Framework Evidence</h4>
                     </div>
                     <p className="text-[12px] text-slate-600 leading-loose font-bold italic opacity-80">
                       "{state.researchContext}"
                     </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-20">
                   <div className="bg-white border border-slate-200 p-8 rounded-3xl shadow-sm relative overflow-hidden">
                      <div className="absolute top-0 right-0 w-32 h-32 bg-slate-50/50 -mr-16 -mt-16 rounded-full"></div>
                      <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-6 flex items-center gap-3">
                        <Package className="w-4 h-4" /> Checklist for Facilitator
                      </h4>
                      <div className="space-y-3 relative">
                        {state.lesson.materials.map((m, idx) => (
                          <div key={idx} className="flex items-center gap-4 text-sm text-slate-800 font-bold">
                            <div className="w-2 h-2 rounded-full bg-ucla-blue flex-shrink-0"></div>
                            {m}
                          </div>
                        ))}
                      </div>
                      <div className="mt-8 pt-6 border-t border-slate-100">
                        <span className="text-[10px] font-black text-emerald-600 uppercase tracking-widest block mb-2">No-Prep / No-Tech Alternative</span>
                        <p className="text-[12px] text-slate-500 font-bold italic leading-relaxed">{state.lesson.alternatives}</p>
                      </div>
                   </div>

                   <div className="bg-[#003B5C]/5 border border-[#003B5C]/10 p-8 rounded-3xl relative overflow-hidden">
                      <BookCheck className="absolute bottom-4 right-4 w-16 h-16 text-[#003B5C]/5" />
                      <h4 className="text-[10px] font-black text-[#003B5C]/50 uppercase tracking-[0.2em] mb-6 flex items-center gap-3">
                        <BookCheck className="w-4 h-4" /> Curriculum Standard
                      </h4>
                      <div className="bg-white/60 p-4 rounded-xl mb-4 border border-[#003B5C]/5">
                        <p className="text-xs font-black text-[#003B5C] leading-relaxed">
                          {CA_STANDARDS[state.grade]}
                        </p>
                      </div>
                      <div className="text-[11px] text-[#003B5C]/60 font-bold italic leading-loose">
                        {state.lesson.standards}
                      </div>
                   </div>
                </div>

                <div className="space-y-24">
                  <div className="relative">
                    <div className="absolute -left-12 lg:-left-20 top-0 flex flex-col items-center">
                       <div className="w-10 h-10 rounded-full bg-[#FFD100] text-[#003B5C] font-black flex items-center justify-center text-sm shadow-md ring-4 ring-white">1</div>
                       <div className="w-0.5 h-full bg-slate-100 mt-2"></div>
                    </div>
                    <div className="flex flex-col lg:flex-row gap-12">
                       <div className="lg:w-[40%]">
                          <h4 className="text-2xl font-black text-slate-900 serif-title mb-3 tracking-tight">The Opening Hook</h4>
                          <div className="inline-flex items-center gap-2 px-3 py-1 bg-slate-100 text-slate-500 text-[10px] font-black rounded-full uppercase tracking-tighter mb-6">
                            <Clock className="w-3 h-3" /> 5 Minutes Engagement
                          </div>
                          <p className="text-sm text-slate-600 leading-relaxed doc-font font-medium">{state.lesson.hook_desc}</p>
                       </div>
                       <div className="lg:w-[60%]">
                          <div className="bg-ucla-blue rounded-[2.5rem] p-8 lg:p-10 shadow-xl shadow-blue-100 relative group overflow-hidden">
                             <Quote className="absolute -bottom-4 -right-4 w-32 h-32 text-white opacity-5 group-hover:opacity-10 transition-opacity" />
                             <div className="flex items-center gap-3 mb-6">
                               <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center text-white">
                                  <Megaphone className="w-5 h-5" />
                               </div>
                               <span className="text-[11px] font-black text-blue-100 uppercase tracking-[0.2em]">Read Aloud to Class</span>
                             </div>
                             <p className="text-2xl lg:text-3xl text-white font-bold doc-font leading-[1.15] tracking-tight">
                               "{state.lesson.hook_script}"
                             </p>
                          </div>
                       </div>
                    </div>
                  </div>

                  <div className="relative">
                    <div className="absolute -left-12 lg:-left-20 top-0 flex flex-col items-center">
                       <div className="w-10 h-10 rounded-full bg-[#FFD100] text-[#003B5C] font-black flex items-center justify-center text-sm shadow-md ring-4 ring-white">2</div>
                       <div className="w-0.5 h-full bg-slate-100 mt-2"></div>
                    </div>
                    <div className="flex items-center justify-between mb-8">
                      <h4 className="text-2xl font-black text-slate-900 serif-title tracking-tight">Step-by-Step Activity</h4>
                      <div className="hidden sm:flex items-center gap-4">
                        <span className="flex items-center gap-1.5 text-[9px] font-black text-slate-400 uppercase tracking-widest">
                          <span className="w-2 h-2 rounded bg-slate-900"></span> Instruction
                        </span>
                        <span className="flex items-center gap-1.5 text-[9px] font-black text-slate-400 uppercase tracking-widest">
                          <span className="w-2 h-2 rounded bg-amber-400"></span> Script
                        </span>
                      </div>
                    </div>
                    
                    <div className="space-y-6">
                      {state.lesson.activity_steps.map((step, idx) => (
                        <div key={idx} className="group flex flex-col gap-4 p-8 rounded-[2rem] border-2 border-slate-50 hover:border-ucla-blue/20 transition-all bg-slate-50/30 hover:bg-white shadow-sm hover:shadow-md">
                          <div className="doc-font text-[16px] lg:text-[18px] text-slate-800 leading-loose font-medium">
                            {step.split(/(DO:|SAY:)/i).map((part, i) => {
                              const upper = part.toUpperCase();
                              if (upper === 'DO:') return (
                                <span key={i} className="flex items-center gap-2 mb-3">
                                  <span className="inline-flex px-3 py-1 bg-slate-900 text-white text-[10px] font-black rounded-lg uppercase tracking-widest align-middle shadow-sm">
                                    <HandMetal className="w-3 h-3 mr-1.5" /> Action
                                  </span>
                                </span>
                              );
                              if (upper === 'SAY:') return (
                                <span key={i} className="flex items-center gap-2 mt-4 mb-2">
                                  <span className="inline-flex px-3 py-1 bg-amber-400 text-[#003B5C] text-[10px] font-black rounded-lg uppercase tracking-widest align-middle shadow-sm">
                                    <Megaphone className="w-3 h-3 mr-1.5" /> Script
                                  </span>
                                </span>
                              );
                              return <span key={i} className={upper === 'SAY:' ? "text-xl font-bold text-slate-900 italic" : ""}>{part}</span>;
                            })}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="relative">
                    <div className="absolute -left-12 lg:-left-20 top-0 flex flex-col items-center">
                       <div className="w-10 h-10 rounded-full bg-slate-100 text-slate-400 font-black flex items-center justify-center text-sm ring-4 ring-white">3</div>
                    </div>
                    <h4 className="text-2xl font-black text-slate-900 serif-title mb-8 tracking-tight">Closing Dialogue</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {state.lesson.discussion.map((q, idx) => (
                        <div key={idx} className="p-8 bg-white border border-slate-200 rounded-[2rem] relative overflow-hidden group hover:shadow-lg transition-all">
                          <div className="absolute top-0 left-0 w-1.5 h-full bg-ucla-gold opacity-20 group-hover:opacity-100 transition-all"></div>
                          <span className="text-[11px] font-black text-ucla-gold uppercase tracking-[0.2em] block mb-4">Prompt</span>
                          <p className="text-lg font-bold text-slate-800 doc-font leading-relaxed italic">"{q.includes('SAY:') ? q.replace('SAY:', '').trim() : q}"</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-24 p-12 rounded-[3rem] bg-[#003B5C] text-white overflow-hidden relative shadow-2xl">
                   <Lightbulb className="absolute -bottom-10 -right-10 w-48 h-48 text-white/5 rotate-12" />
                   <h4 className="text-[11px] font-black uppercase tracking-[0.3em] mb-10 flex items-center gap-3 text-amber-300">
                     <Settings2 className="w-5 h-5" /> Professional Delivery Strategy
                   </h4>
                   <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                    <div className="text-[15px] font-medium leading-loose opacity-90 doc-font whitespace-pre-line space-y-4">
                      {state.lesson.tips.split('\n').filter(t => t.trim().length > 0).slice(0, 2).map((tip, idx) => <p key={idx} className="flex items-start gap-4"><ChevronRight className="w-5 h-5 flex-shrink-0 mt-1 text-ucla-blue" /> {tip}</p>)}
                    </div>
                    <div className="text-[15px] font-medium leading-loose opacity-90 doc-font whitespace-pre-line space-y-4">
                      {state.lesson.tips.split('\n').filter(t => t.trim().length > 0).slice(2).map((tip, idx) => <p key={idx} className="flex items-start gap-4"><ChevronRight className="w-5 h-5 flex-shrink-0 mt-1 text-ucla-blue" /> {tip}</p>)}
                    </div>
                   </div>
                </div>

                {state.parentEmail && (
                  <div id="parent-email-section" className="mt-20 pt-20 border-t-2 border-dashed border-slate-200 no-print animate-in slide-in-from-bottom-4 duration-500">
                    <div className="flex items-center justify-between mb-8">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-indigo-600 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-indigo-100">
                          <Mail className="w-6 h-6" />
                        </div>
                        <div>
                          <h3 className="text-lg font-black text-slate-900 uppercase tracking-tight">Parent Outreach Pack</h3>
                          <p className="text-[11px] text-slate-400 font-black uppercase tracking-widest">Share the learning goal</p>
                        </div>
                      </div>
                      <Button variant="outline" size="sm" className="font-bold border-indigo-100 text-indigo-600 hover:bg-indigo-50 px-6">
                        Copy Draft
                      </Button>
                    </div>
                    <div className="bg-slate-50 border border-slate-200 rounded-[2.5rem] overflow-hidden shadow-inner">
                       <div className="px-8 py-4 bg-slate-100/50 border-b border-slate-200 flex items-center gap-6">
                          <div className="flex items-center gap-2">
                            <span className="w-3 h-3 rounded-full bg-rose-400"></span>
                            <span className="w-3 h-3 rounded-full bg-amber-400"></span>
                            <span className="w-3 h-3 rounded-full bg-emerald-400"></span>
                          </div>
                          <span className="text-[11px] font-black text-slate-400 font-mono tracking-tighter uppercase">Draft: Post-Lesson Connection</span>
                       </div>
                       <div className="p-12 text-slate-700 text-lg font-medium leading-relaxed doc-font whitespace-pre-line bg-white/40">
                         {state.parentEmail}
                       </div>
                    </div>
                  </div>
                )}

                <footer className="mt-24 pt-12 border-t border-slate-100 text-center pb-12">
                   <p className="text-[11px] text-slate-300 font-black tracking-[0.3em] uppercase">
                    &copy; UCLA Center for the Transformation of Schools | CDPH Office of School Health
                   </p>
                </footer>
              </div>
            )}
          </div>
        </section>
      </main>

      {state.remixing && (
        <div className="fixed inset-0 bg-indigo-900/60 backdrop-blur-xl z-[100] flex flex-col items-center justify-center p-8">
           <div className="bg-white rounded-[3rem] p-12 flex flex-col items-center shadow-[0_35px_60px_-15px_rgba(0,0,0,0.3)] max-w-md text-center border border-indigo-100">
              <div className="w-20 h-20 relative mb-8">
                <div className="absolute inset-0 border-[6px] border-indigo-50 rounded-full"></div>
                <div className="absolute inset-0 border-[6px] border-indigo-600 rounded-full border-t-transparent animate-spin"></div>
                <Wand2 className="absolute inset-0 m-auto w-8 h-8 text-indigo-600" />
              </div>
              <h3 className="text-2xl font-black text-slate-900 serif-title tracking-tight mb-3">Inclusive Theme Remix</h3>
              <p className="text-base text-slate-500 font-medium leading-relaxed">Adapting scripts for <strong>{remixState.theme}</strong> with UDL and SEL evidence-based strategies...</p>
              <div className="mt-8 flex gap-2">
                <div className="w-2 h-2 rounded-full bg-indigo-600 animate-bounce delay-0"></div>
                <div className="w-2 h-2 rounded-full bg-indigo-600 animate-bounce delay-150"></div>
                <div className="w-2 h-2 rounded-full bg-indigo-600 animate-bounce delay-300"></div>
              </div>
           </div>
        </div>
      )}
    </div>
  );
};

export default App;
