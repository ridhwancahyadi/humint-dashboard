import React, { useEffect, useMemo, useRef, useState } from 'react';
import Select from 'react-select';
import { useForm, Controller } from 'react-hook-form';
import { HUMINT_SCHEMA } from './data/schema';
import AnalyticsDashboard from './AnalyticsDashboard';

/* ===========================
   CONFIG
=========================== */
const INPUT_HEIGHT = 38;

const REPORTER_ID = 'Intel-001'; 
const MAX_TOTAL = 10;

const CATEGORY_OPTIONS = [
  { label: 'IDEOLOGI', value: 'IDEOLOGI' },
  { label: 'POLITIK', value: 'POLITIK' },
  { label: 'EKONOMI', value: 'EKONOMI' },
  { label: 'SOSIAL', value: 'SOSIAL' },
  { label: 'BUDAYA', value: 'BUDAYA' },
  { label: 'HANKAM', value: 'HANKAM' },
];



const digitalEvidence = [
  { id: 'foto', type: 'photo', label: 'Foto', icon: 'ph-camera' },
  { id: 'video', type: 'video', label: 'Video', icon: 'ph-video-camera' },
  { id: 'audio', type: 'audio', label: 'Audio', icon: 'ph-microphone' },
  { id: 'doc', type: 'document', label: 'Dokumen', icon: 'ph-file' },
];

const ReactSelectStyle = {
  control: (styles, { isDisabled }) => ({
    ...styles,
    minHeight: INPUT_HEIGHT,
    backgroundColor: isDisabled ? 'var(--black-25)' : 'transparent',
    borderColor: '#334155',
    color: '#e2e8f0',
    borderRadius: '0.5rem',
    borderWidth: '1px',
    boxShadow: 'none',
    '&:hover': {
      borderColor: '#475569',
    },
  }),
  menu: (base) => ({
    ...base,
    backgroundColor: '#1e293b',
    border: '1px solid #334155',
  }),
  option: (styles, { isFocused, isSelected }) => ({
    ...styles,
    backgroundColor: isSelected ? '#0891b2' : isFocused ? '#334155' : 'transparent',
    color: isSelected ? '#fff' : '#e2e8f0',
    cursor: 'pointer'
  }),
  singleValue: (styles) => ({
    ...styles,
    color: '#e2e8f0',
  }),
  multiValue: (styles) => ({
    ...styles,
    backgroundColor: '#164e63',
    borderRadius: '4px',
  }),
  multiValueLabel: (styles) => ({
    ...styles,
    color: '#a5f3fc',
  }),
  multiValueRemove: (styles) => ({
    ...styles,
    color: '#a5f3fc',
    ':hover': {
      backgroundColor: '#0891b2',
      color: '#fff',
    },
  }),
  menuPortal: (base) => ({
    ...base,
    zIndex: 999999,
  }),
};

/* ===========================
   UPLOAD + HELPERS (MOCK)
=========================== */
const handleFileUpload = async (file) => {
  return new Promise((resolve) => setTimeout(() => resolve(`https://cdn.mock.local/${file.name}`), 1000));
};

const bytesToMB = (b) => (b / 1024 / 1024).toFixed(2);
const isImage = (mime) => (mime || '').startsWith('image/');
const isVideo = (mime) => (mime || '').startsWith('video/');

const createReportId = () => {
  return Number(String(Date.now()) + String(Math.floor(Math.random() * 1000)).padStart(3, '0'));
};

const allowed = {
  photo: ['image/jpeg', 'image/png', 'image/jpg'],
  video: ['video/mp4', 'video/webm', 'video/quicktime', 'video/x-matroska'],
  audio: ['audio/mpeg','audio/mp3','audio/wav','audio/mp4','audio/aac','audio/webm'],
  document: ['application/pdf','application/msword','application/vnd.openxmlformats-officedocument.wordprocessingml.document'],
};

/* ===========================
   REUSABLE UI
=========================== */
function Field({ label, required = false, children }) {
  return (
    <div className="space-y-2">
      <label className="font-medium" style={{ fontSize: '0.9rem', color: '#94a3b8' }}>
        {label} {required && <span style={{ color: '#ef4444' }}>*</span>}
      </label>
      {children}
    </div>
  );
}

function InputBox({ icon, rightSlot = null, children }) {
  return (
    <div className="flex items-center w-full bg-slate-800 border border-slate-700 rounded-lg overflow-hidden focus-within:border-cyan-500 transition-colors" style={{ height: INPUT_HEIGHT }}>
      {icon && (
        <div className="flex items-center justify-center w-10 h-full bg-slate-900 border-r border-slate-700">
          <i className={`ph ${icon} text-slate-400`} />
        </div>
      )}
      <div className="flex items-center gap-2 flex-1 px-3" style={{ minWidth: 0 }}>
        <div style={{ minWidth: 0, flex: 1 }}>{children}</div>
        {rightSlot}
      </div>
    </div>
  );
}

/* ===========================
   FORM COMPONENT
=========================== */
function HumintConnector() {
  const reportId = useMemo(() => createReportId(), []);

  const { control, handleSubmit, setValue, getValues, watch } = useForm({
    defaultValues: {
      date: null,
      category: [],
      location_name: '',
      location_coord: '',
      title: '',
      description: '',

      dynamic_fields: {}
    },
  });

  const selectedCategories = watch('category');
  const [selectedSub, setSelectedSub] = useState([]);
  
  const toggleSub = (s) => {
    setSelectedSub(prev => prev.includes(s) ? prev.filter(x => x !== s) : [...prev, s]);
  };

  const availableSubs = selectedCategories?.flatMap(k => 
    Object.keys(HUMINT_SCHEMA.kategori_dan_sub_kategori[k.value] || {})
  ) || [];

  const categorySelectRef = useRef(null);

  const [geoLoading, setGeoLoading] = useState(false);
  const [geoError, setGeoError] = useState('');

  const [attachments, setAttachments] = useState([]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const photoRef = useRef(null);
  const videoRef = useRef(null);
  const audioRef = useRef(null);
  const docRef = useRef(null);

  useEffect(() => {
    return () => attachments.forEach((a) => { if (a.previewUrl) URL.revokeObjectURL(a.previewUrl); });
  }, [attachments]);

  const anyUploading = attachments.some((a) => a.uploading);

  const handleCurrentLocation = () => {
    setGeoError('');
    if (!navigator.geolocation) return setGeoError('Browser tidak mendukung GPS.');
    
    setGeoLoading(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setValue('location_coord', `${pos.coords.latitude.toFixed(6)},${pos.coords.longitude.toFixed(6)}`, { shouldDirty: true });
        setGeoLoading(false);
      },
      (err) => {
        setGeoError('Gagal mengambil lokasi.');
        setGeoLoading(false);
      },
      { enableHighAccuracy: true, timeout: 12000 }
    );
  };

  const addFiles = async (fileList, category) => {
    const fileArray = Array.from(fileList || []);
    if (!fileArray.length) return;

    if (attachments.length + fileArray.length > MAX_TOTAL) return alert(`Maksimum ${MAX_TOTAL} lampiran.`);

    const newItems = fileArray.map((file) => ({
      id: `${Date.now()}-${Math.random().toString(16).slice(2)}`,
      file, category, previewUrl: (isImage(file.type) || isVideo(file.type)) ? URL.createObjectURL(file) : '',
      uploadedUrl: '', uploading: true
    }));

    setAttachments((prev) => [...prev, ...newItems]);

    await Promise.all(newItems.map(async (item) => {
      try {
        const url = await handleFileUpload(item.file);
        setAttachments((prev) => prev.map((a) => a.id === item.id ? { ...a, uploadedUrl: url, uploading: false } : a));
      } catch (e) {
        setAttachments((prev) => prev.filter((x) => x.id !== item.id));
      }
    }));
  };

  const removeAttachment = (id) => setAttachments((prev) => prev.filter((x) => x.id !== id));

  const onSubmit = async (data) => {
    if (isSubmitting || anyUploading) return;
    setIsSubmitting(true);
    setTimeout(() => {
      alert("Laporan Tersimpan! Payload: " + JSON.stringify(data));
      setIsSubmitting(false);
    }, 1000);
  };

  return (
    <div className="max-w-4xl mx-auto my-8 flex flex-col rounded-xl overflow-hidden bg-slate-900 border border-slate-700 shadow-2xl">
      <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800 bg-slate-950">
        <div className="flex items-center gap-5">
          <div className="w-10 h-10 rounded-lg bg-cyan-900/30 text-cyan-400 flex items-center justify-center border border-cyan-800">
            <i className="ph-duotone ph-shield-check text-xl" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-white tracking-widest">HUMINT TACTICAL CONNECTOR</h3>
            <p className="text-xs text-slate-500 font-mono">UNIT: {REPORTER_ID} // SEKTOR PAPUA</p>
          </div>
        </div>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="flex-1 overflow-y-auto px-6 py-6 space-y-8">
        
        {/* SECTION 1 */}
        <div className="space-y-5 bg-slate-800/50 p-5 rounded-xl border border-slate-700/50">
          <div className="flex items-center gap-3 border-b border-slate-700 pb-3">
            <span className="w-6 h-6 rounded-full bg-cyan-600 text-white flex items-center justify-center text-xs font-bold">1</span>
            <p className="font-bold text-white tracking-wide">Konteks & Lokasi</p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <Field label="Waktu Kejadian" required>
              <Controller name="date" control={control} render={({ field }) => (
                <InputBox icon="ph-calendar">
                  <input type="datetime-local" className="w-full bg-transparent border-none text-slate-200 outline-none text-sm" onChange={field.onChange} />
                </InputBox>
              )} />
            </Field>

            <Field label="Dimensi Utama (Multi)" required>
              <Controller name="category" control={control} render={({ field }) => (
                <Select
                  isMulti
                  className="text-sm"
                  ref={categorySelectRef}
                  options={CATEGORY_OPTIONS}
                  styles={ReactSelectStyle}
                  value={field.value}
                  onChange={field.onChange}
                  placeholder="Pilih Dimensi..."
                  menuPortalTarget={document.body}
                />
              )} />
            </Field>
          </div>

          <Field label="Lokasi Kejadian" required>
            <div className="grid grid-cols-2 gap-4">
              <Controller name="location_name" control={control} render={({ field }) => (
                <InputBox icon="ph-buildings">
                  <input {...field} className="w-full bg-transparent border-none text-slate-200 outline-none text-sm" placeholder="Nama Jalan / Kampung" />
                </InputBox>
              )} />

              <Controller name="location_coord" control={control} render={({ field }) => (
                <InputBox icon="ph-crosshair" rightSlot={
                  <button type="button" onClick={handleCurrentLocation} className="h-full px-3 bg-slate-700 text-slate-300 hover:bg-slate-600 border-l border-slate-600 text-xs font-bold transition">GPS</button>
                }>
                  <input {...field} className="w-full bg-transparent border-none text-slate-200 outline-none text-sm" placeholder="Lat, Lng" />
                </InputBox>
              )} />
            </div>
            {geoError && <p className="text-xs text-rose-500 mt-1">{geoError}</p>}
          </Field>
        </div>

        {/* SECTION 2 */}
        <div className="space-y-5 bg-slate-800/50 p-5 rounded-xl border border-slate-700/50">
           <div className="flex items-center gap-3 border-b border-slate-700 pb-3">
            <span className="w-6 h-6 rounded-full bg-cyan-600 text-white flex items-center justify-center text-xs font-bold">2</span>
            <p className="font-bold text-white tracking-wide">Detail & Sub-Kategori</p>
          </div>

          {availableSubs.length > 0 && (
            <div className="mb-6">
               <label className="block text-sm font-semibold text-slate-300 mb-2">Pilih Spesifik Insiden</label>
               <div className="flex flex-wrap gap-2">
                 {availableSubs.map(sub => (
                   <button key={sub} type="button" onClick={() => toggleSub(sub)} className={`px-3 py-1.5 rounded text-xs font-bold transition-all border ${selectedSub.includes(sub) ? 'bg-cyan-900 border-cyan-500 text-cyan-200' : 'bg-slate-800 border-slate-600 text-slate-400 hover:border-slate-500'}`}>
                     {sub.replace(/_/g, ' ')}
                   </button>
                 ))}
               </div>
            </div>
          )}

          {selectedSub.length > 0 && (
            <div className="space-y-4 mb-6 border-l-2 border-cyan-600 pl-4 py-2">
              <label className="block text-sm font-bold text-cyan-400">Atribut Sub-Kategori</label>
              {selectedSub.map(sub => {
                const katObj = selectedCategories.find(k => HUMINT_SCHEMA.kategori_dan_sub_kategori[k.value]?.[sub]);
                if (!katObj) return null;
                const fields = HUMINT_SCHEMA.kategori_dan_sub_kategori[katObj.value][sub].fields;
                
                return (
                  <div key={sub} className="p-3 bg-slate-900/80 rounded border border-slate-700 mb-2">
                    <p className="text-[10px] text-slate-500 font-mono mb-2">{katObj.value} &gt; {sub}</p>
                    <div className="grid grid-cols-2 gap-3">
                      {fields.map((field) => (
                        <div key={field.name}>
                           <label className="block text-xs text-slate-400 mb-1">
                             {field.label} {field.required && <span className="text-rose-500 mb-1 inline-block">*</span>}
                           </label>
                           {field.type.startsWith('enum') ? (
                             <select className="w-full bg-slate-800 border border-slate-700 rounded p-1.5 text-xs text-slate-200 outline-none focus:border-cyan-500">
                               <option value="">-- Pilih --</option>
                               {field.type.match(/\((.*?)\)/)?.[1].split(',').map(o => <option key={o.trim()} value={o.trim()}>{o.trim()}</option>)}
                             </select>
                           ) : (
                             <input type={field.type === 'number' ? 'number' : 'text'} className="w-full bg-slate-800 border border-slate-700 rounded p-1.5 text-xs text-slate-200 outline-none focus:border-cyan-500" />
                           )}
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          )}



          <Field label="Ringkasan Kronologi Laporan" required>
            <Controller name="description" control={control} render={({ field }) => (
              <textarea {...field} rows={3} className="w-full px-3 py-2 bg-slate-900 border border-slate-700 rounded-lg text-sm text-slate-200 focus:border-cyan-500 outline-none resize-none" placeholder="Uraikan intisari laporan secara singkat dan padat." />
            )} />
          </Field>
        </div>

        {/* SECTION 3 */}
        <div className="space-y-5 bg-slate-800/50 p-5 rounded-xl border border-slate-700/50">
           <div className="flex items-center gap-3 border-b border-slate-700 pb-3">
            <span className="w-6 h-6 rounded-full bg-cyan-600 text-white flex items-center justify-center text-xs font-bold">3</span>
            <p className="font-bold text-white tracking-wide">Lampiran Bukti Digital</p>
          </div>

          <div className="grid grid-cols-4 gap-3">
            {digitalEvidence.map((item) => (
              <button key={item.id} type="button" onClick={() => {
                  if (item.type === 'photo') photoRef.current?.click();
                  if (item.type === 'video') videoRef.current?.click();
                  if (item.type === 'audio') audioRef.current?.click();
                  if (item.type === 'document') docRef.current?.click();
                }}
                className="flex flex-col items-center justify-center p-4 bg-slate-900 border border-slate-700 hover:border-cyan-600 rounded-xl transition group"
              >
                <i className={`ph-duotone ${item.icon} text-2xl text-slate-400 group-hover:text-cyan-400 mb-2`} />
                <p className="text-xs text-slate-400 group-hover:text-cyan-200">{item.label}</p>
              </button>
            ))}
          </div>

          <input ref={photoRef} type="file" multiple accept=".jpg,.jpeg,.png" className="hidden" onChange={(e) => addFiles(e.target.files, 'photo')} />
          <input ref={videoRef} type="file" multiple accept=".mp4,.webm,.mov,.mkv" className="hidden" onChange={(e) => addFiles(e.target.files, 'video')} />
          <input ref={audioRef} type="file" multiple accept=".mp3,.wav,.m4a,.ogg" className="hidden" onChange={(e) => addFiles(e.target.files, 'audio')} />
          <input ref={docRef} type="file" multiple accept=".pdf,.doc,.docx" className="hidden" onChange={(e) => addFiles(e.target.files, 'document')} />

          {!!attachments.length && (
            <div className="space-y-2 mt-4">
              {attachments.map((a) => (
                <div key={a.id} className="flex items-center gap-3 p-3 bg-slate-950 border border-slate-800 rounded-lg">
                  <div className="flex-1 overflow-hidden">
                    <p className="text-sm text-slate-200 truncate font-bold">{a.file.name}</p>
                    <p className="text-[10px] text-slate-500">{bytesToMB(a.file.size)} MB - {a.uploading ? 'Uploading...' : 'Uploaded'}</p>
                  </div>
                  <button type="button" onClick={() => removeAttachment(a.id)} className="px-3 py-1.5 bg-rose-500/10 text-rose-500 border border-rose-500/20 rounded hover:bg-rose-500/20 text-xs font-bold transition">Remove</button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* FOOTER ACTIONS */}
        <div className="flex justify-end gap-3 pt-6 border-t border-slate-800">
          <button type="button" className="px-6 py-2.5 rounded-lg border border-slate-700 text-slate-400 text-sm font-bold hover:bg-slate-800 transition">Save Draft</button>
          <button type="submit" disabled={isSubmitting || anyUploading} className="px-6 py-2.5 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white text-sm font-bold shadow-lg shadow-cyan-900/50 transition disabled:opacity-50 disabled:cursor-not-allowed">
            {isSubmitting ? 'Transmitting...' : 'Send Intel Report'}
          </button>
        </div>

      </form>
    </div>
  );
}

/* ===========================
   MAIN APP ROUTER
=========================== */
export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 font-sans selection:bg-cyan-900">
      <header className="bg-slate-900 border-b border-slate-800 sticky top-0 z-10 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded bg-cyan-900 text-cyan-400 flex items-center justify-center font-bold">D3</div>
            <h1 className="text-xl font-bold tracking-widest text-white">HUMINT<span className="text-slate-500 font-light">SYSTEM</span></h1>
          </div>
          
          <nav className="flex items-center gap-1 bg-slate-800 p-1 rounded-lg">
            <button 
              onClick={() => setActiveTab('form')}
              className={`px-4 py-1.5 text-sm font-bold rounded-md transition-all ${activeTab === 'form' ? 'bg-slate-700 text-white' : 'text-slate-400 hover:text-slate-200'}`}
            >
              Input Laporan
            </button>
            <button 
              onClick={() => setActiveTab('dashboard')}
              className={`px-4 py-1.5 text-sm font-bold rounded-md transition-all ${activeTab === 'dashboard' ? 'bg-slate-700 text-white' : 'text-slate-400 hover:text-slate-200'}`}
            >
              Deep Analytics
            </button>
          </nav>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        {activeTab === 'dashboard' ? (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <AnalyticsDashboard />
          </div>
        ) : (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <HumintConnector />
          </div>
        )}
      </main>
    </div>
  );
}
