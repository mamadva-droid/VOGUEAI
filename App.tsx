
import React, { useState, useEffect } from 'react';
import { 
  BACKGROUNDS, 
  LIGHTING_OPTIONS, 
  EMOTIONS, 
  ACTIONS, 
  CATALOG_POSES,
  TRANSLATIONS,
  AGE_OPTIONS,
  BUILD_OPTIONS,
  HEIGHT_OPTIONS
} from './constants';
import { FashionSettings, GeneratedImage, Language, Session } from './types';
import FileUploader from './components/FileUploader';
import OptionSelector from './components/OptionSelector';
import { generateFashionImage } from './services/geminiService';

const App: React.FC = () => {
  const [lang, setLang] = useState<Language>('ru');
  const [showHistory, setShowHistory] = useState(false);
  const [sessions, setSessions] = useState<Session[]>([]);
  
  const [modelImage, setModelImage] = useState<string | null>(null);
  const [clothes, setClothes] = useState<(string | null)[]>([null, null, null]);
  const [accessories, setAccessories] = useState<(string | null)[]>([null, null, null]);

  const [settings, setSettings] = useState<FashionSettings>({
    background: BACKGROUNDS[0].id,
    lighting: LIGHTING_OPTIONS[0].id,
    emotion: EMOTIONS[0].id,
    action: ACTIONS[0].id,
    userPrompt: '',
    modelAge: AGE_OPTIONS[1],
    modelBuild: BUILD_OPTIONS[1].id,
    modelHeight: HEIGHT_OPTIONS[1].id
  });

  const [isGenerating, setIsGenerating] = useState(false);
  const [generationProgress, setGenerationProgress] = useState(0);
  const [results, setResults] = useState<GeneratedImage[]>([]);
  const [error, setError] = useState<string | null>(null);

  const t = TRANSLATIONS[lang];

  useEffect(() => {
    const saved = localStorage.getItem('vogue_sessions');
    if (saved) {
      try {
        setSessions(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to load history", e);
      }
    }
  }, []);

  const handleGenerate = async () => {
    if (!modelImage || clothes.every(c => !c)) {
      alert(lang === 'ru' ? "Загрузите фото модели и хотя бы одну вещь" : "Upload model and at least one cloth");
      return;
    }

    setIsGenerating(true);
    setGenerationProgress(0);
    setResults([]);
    setError(null);

    const currentBatch: GeneratedImage[] = [];
    let masterReference: string | undefined = undefined;

    try {
      for (let i = 0; i < CATALOG_POSES.length; i++) {
        const pose = CATALOG_POSES[i];
        try {
          // Pass the first generated image as a master reference for all subsequent shots (except macro)
          // to force the AI to keep the model and outfit strictly the same.
          const imageUrl = await generateFashionImage(
            modelImage, 
            clothes, 
            accessories, 
            settings, 
            pose,
            masterReference
          );

          // The first shot becomes the visual anchor for identity/outfit persistence
          if (i === 0 && !pose.includes('MACRO')) {
            masterReference = imageUrl;
          }

          const newResult = { id: Date.now() + '-' + i, url: imageUrl, pose };
          currentBatch.push(newResult);
          setResults(prev => [...prev, newResult]);
          setGenerationProgress(((i + 1) / CATALOG_POSES.length) * 100);
        } catch (err) {
          console.error(`Failed to generate pose ${i + 1}:`, err);
        }
      }

      if (currentBatch.length > 0) {
        const newSession: Session = {
          id: Date.now().toString(),
          timestamp: Date.now(),
          images: currentBatch,
          settings: { ...settings }
        };
        const updatedSessions = [newSession, ...sessions].slice(0, 10);
        setSessions(updatedSessions);
        localStorage.setItem('vogue_sessions', JSON.stringify(updatedSessions));
      }
    } catch (err) {
      setError(lang === 'ru' ? "Ошибка сети." : "Network error.");
    } finally {
      setIsGenerating(false);
    }
  };

  const updateSetting = (key: keyof FashionSettings, value: string) => {
    setSettings(prev => ({ ...prev, [key]: value }));
  };

  const setClothingItem = (idx: number, val: string | null) => {
    const newClothes = [...clothes];
    newClothes[idx] = val;
    setClothes(newClothes);
  };

  const setAccessoryItem = (idx: number, val: string | null) => {
    const newAcc = [...accessories];
    newAcc[idx] = val;
    setAccessories(newAcc);
  };

  return (
    <div className="min-h-screen pb-20 selection:bg-white selection:text-black">
      
      {/* Sidebar History */}
      <div className={`fixed inset-y-0 left-0 w-80 glass-panel border-r border-white/10 z-[60] transform transition-transform duration-300 shadow-2xl ${showHistory ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="p-6 flex flex-col h-full">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-lg font-bold tracking-tight">{t.history}</h2>
            <button onClick={() => setShowHistory(false)} className="text-gray-400 hover:text-white transition-colors">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M6 18L18 6M6 6l12 12" /></svg>
            </button>
          </div>
          <div className="flex-1 overflow-y-auto space-y-4 custom-scrollbar">
            {sessions.length === 0 ? (
              <p className="text-sm text-gray-500 text-center mt-20">{t.noHistory}</p>
            ) : (
              sessions.map(s => (
                <div key={s.id} onClick={() => { setResults(s.images); setSettings(s.settings); setShowHistory(false); }} className="group cursor-pointer glass-panel p-3 rounded-2xl hover:border-white/20 transition-all">
                  <div className="grid grid-cols-4 gap-1 mb-2">
                    {s.images.slice(0, 4).map(img => <img key={img.id} src={img.url} className="w-full h-10 object-cover rounded-md opacity-60 group-hover:opacity-100 transition-opacity" />)}
                  </div>
                  <div className="flex justify-between items-center text-[10px] text-gray-400">
                    <span>{new Date(s.timestamp).toLocaleDateString()}</span>
                    <span>{s.images.length} assets</span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* Main Nav */}
      <nav className="sticky top-0 z-50 glass-panel border-b border-white/10 px-6 py-4 mb-8">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center space-x-6">
            <h1 className="text-xl font-bold tracking-tighter cursor-pointer" onClick={() => window.location.reload()}>{t.title}</h1>
            <button onClick={() => setShowHistory(true)} className="hidden md:flex items-center space-x-2 text-xs text-gray-400 hover:text-white transition-colors">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
              <span>{t.history}</span>
            </button>
          </div>
          <div className="flex items-center space-x-4">
            <div className="flex bg-white/5 rounded-full p-1 border border-white/10">
              {['ru', 'en'].map(l => (
                <button key={l} onClick={() => setLang(l as Language)} className={`px-3 py-1 rounded-full text-[10px] font-bold transition-all ${lang === l ? 'bg-white text-black' : 'text-gray-500'}`}>{l.toUpperCase()}</button>
              ))}
            </div>
            <button disabled={isGenerating || !modelImage} onClick={handleGenerate} className={`px-6 py-2.5 rounded-full text-sm font-bold transition-all ${isGenerating || !modelImage ? 'bg-white/10 text-gray-500 cursor-not-allowed' : 'bg-white text-black shadow-xl shadow-white/5 active:scale-95'}`}>
              {isGenerating ? `${t.generating} ${Math.round(generationProgress)}%` : t.generate}
            </button>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-10">
        
        {/* Left Config Panel */}
        <div className="lg:col-span-8 space-y-12">
          
          {/* ROW 1: AGE (L) | MODEL (C) | MORPH (R) */}
          <section className="space-y-4">
            <div className="grid grid-cols-12 gap-6 items-center">
              
              {/* Left Column: Age */}
              <div className="col-span-3 flex flex-col space-y-3">
                <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">{t.age}</span>
                <div className="grid grid-cols-2 gap-2">
                  {AGE_OPTIONS.map(age => (
                    <button key={age} onClick={() => updateSetting('modelAge', age)} className={`p-2.5 text-[10px] rounded-xl border transition-all ${settings.modelAge === age ? 'bg-white text-black border-white shadow-lg' : 'bg-white/5 border-white/5 text-gray-400 hover:border-white/20'}`}>{age}</button>
                  ))}
                </div>
              </div>
              
              {/* Center Column: Model Reference */}
              <div className="col-span-6">
                <FileUploader id="model-upload" label={t.modelPhoto} preview={modelImage} onImageSelect={setModelImage} placeholderText={t.clickUpload} dropText={t.dropFiles} />
              </div>

              {/* Right Column: Build & Height */}
              <div className="col-span-3 flex flex-col space-y-6">
                <div className="space-y-3">
                  <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest text-right block">{t.build}</span>
                  <div className="grid grid-cols-1 gap-2">
                    {BUILD_OPTIONS.map(p => (
                      <button key={p.id} onClick={() => updateSetting('modelBuild', p.id)} className={`p-2.5 text-[10px] rounded-xl border text-right transition-all ${settings.modelBuild === p.id ? 'bg-white text-black border-white shadow-lg' : 'bg-white/5 border-white/5 text-gray-400 hover:border-white/20'}`}>{lang === 'ru' ? p.ru : p.en}</button>
                    ))}
                  </div>
                </div>

                <div className="space-y-3 pt-2 border-t border-white/5">
                  <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest text-right block">{t.height}</span>
                  <div className="grid grid-cols-1 gap-2">
                    {HEIGHT_OPTIONS.map(p => (
                      <button key={p.id} onClick={() => updateSetting('modelHeight', p.id)} className={`p-2.5 text-[10px] rounded-xl border text-right transition-all ${settings.modelHeight === p.id ? 'bg-white text-black border-white shadow-lg' : 'bg-white/5 border-white/5 text-gray-400 hover:border-white/20'}`}>{lang === 'ru' ? p.ru : p.en}</button>
                    ))}
                  </div>
                </div>
              </div>

            </div>
          </section>

          {/* ROW 2: 3 CLOTHES */}
          <section className="space-y-4">
            <h2 className="text-[10px] font-bold text-gray-500 uppercase tracking-widest pl-2">{t.clothingRow}</h2>
            <div className="grid grid-cols-3 gap-4">
              {clothes.map((c, i) => (
                <FileUploader key={i} id={`cloth-${i}`} label={t.clothLabel(i+1)} preview={c} onImageSelect={(v) => setClothingItem(i, v)} />
              ))}
            </div>
          </section>

          {/* ROW 3: 3 ACCESSORIES */}
          <section className="space-y-4">
            <h2 className="text-[10px] font-bold text-gray-500 uppercase tracking-widest pl-2">{t.accessoryRow}</h2>
            <div className="grid grid-cols-3 gap-4">
              {accessories.map((a, i) => (
                <FileUploader key={i} id={`acc-${i}`} label={t.accLabel(i+1)} preview={a} onImageSelect={(v) => setAccessoryItem(i, v)} />
              ))}
            </div>
          </section>

          {/* Results Grid */}
          <section className="space-y-8 pt-16 border-t border-white/5">
            <div className="flex justify-between items-end mb-6">
              <div>
                <h2 className="text-3xl font-bold tracking-tighter">{t.catalogPreview}</h2>
                <p className="text-sm text-gray-500 mt-1">{t.batchAssets}</p>
              </div>
            </div>
            {results.length > 0 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-10">
                {results.map((img, idx) => (
                  <div key={img.id} className="group glass-panel rounded-[2rem] overflow-hidden shadow-2xl transition-all hover:scale-[1.02]">
                    <img src={img.url} className={`w-full ${img.pose.includes('MACRO') ? 'aspect-square' : 'aspect-[3/4]'} object-cover`} />
                    <div className="p-6 flex justify-between items-center bg-black/40 backdrop-blur-md border-t border-white/5">
                      <div>
                        <span className="text-[9px] text-gray-500 uppercase tracking-[0.2em] block mb-1">{img.pose.includes('MACRO') ? 'Detail' : 'Perspective'}</span>
                        <span className="text-xs text-white/80 font-medium italic">{img.pose.split(':')[0]}</span>
                      </div>
                      <button onClick={() => { const l = document.createElement('a'); l.href = img.url; l.download = `vogue-${idx}.png`; l.click(); }} className="p-3 bg-white/5 rounded-xl hover:bg-white text-white hover:text-black transition-colors">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a2 2 0 002 2h12a2 2 0 002-2v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>

        {/* Right Panel: Studio Settings */}
        <div className="lg:col-span-4 space-y-10">
          <section className="space-y-4">
             <h2 className="text-sm font-bold uppercase tracking-[0.2em] text-gray-500">{t.creativeDir}</h2>
             <textarea value={settings.userPrompt} onChange={(e) => updateSetting('userPrompt', e.target.value)} placeholder={t.promptPlaceholder} className="w-full h-36 glass-panel rounded-3xl p-5 text-sm focus:border-white/20 focus:outline-none resize-none transition-all shadow-inner" />
          </section>

          <section className="glass-panel p-10 rounded-[2.5rem] space-y-12 border-white/10 shadow-3xl">
            <OptionSelector title={t.location} options={BACKGROUNDS} selectedValue={settings.background} onChange={(v) => updateSetting('background', v)} />
            <OptionSelector title={t.lighting} options={LIGHTING_OPTIONS} selectedValue={settings.lighting} onChange={(v) => updateSetting('lighting', v)} />
            <OptionSelector title={t.mood} options={EMOTIONS} selectedValue={settings.emotion} onChange={(v) => updateSetting('emotion', v)} />
            <OptionSelector title={t.activity} options={ACTIONS} selectedValue={settings.action} onChange={(v) => updateSetting('action', v)} />
          </section>
        </div>
      </main>
    </div>
  );
};

export default App;
