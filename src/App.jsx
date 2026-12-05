import React, { useEffect, useState } from 'react';
import Home from './pages/Home';
import Saved from './pages/Saved';
import Icon from './components/Icon';
import Dialog from './components/Dialog';
import CafeForm from './components/CafeForm';
import { features, states, readGuide, storageKey } from './data';

function load() {
  try { return { guide: readGuide(), error: '' }; }
  catch { return { guide: { cafes: [], saved: [] }, error: 'Tarayıcıdaki rehber okunamadı. Tarayıcı depolama ayarlarını kontrol edin.' }; }
}

export default function App() {
  const [record, setRecord] = useState(load);
  const { guide, error } = record;
  const [view, setView] = useState('discover');
  const [pageVersion, setPageVersion] = useState(0);
  const [panel, setPanel] = useState(null);
  const [message, setMessage] = useState('');
  useEffect(() => {
    function sync(event) {
      if (event.key === storageKey || event.key === null) setRecord(load());
    }
    window.addEventListener('storage', sync);
    return () => window.removeEventListener('storage', sync);
  }, []);
  const cafe = guide.cafes.find(item => item.id === panel?.id);
  function update(change, feedback) {
    try {
      const next = change(readGuide());
      localStorage.setItem(storageKey, JSON.stringify(next));
      setRecord({ guide: next, error: '' });
      setMessage(feedback);
      return true;
    } catch {
      setRecord(old => ({ ...old, error: 'Değişiklik kaydedilemedi. Tarayıcının depolama alanını kontrol edip tekrar deneyin.' }));
      return false;
    }
  }
  function saveCafe(next) {
    const editing = panel.type === 'edit';
    const ok = update(current => {
      if (editing && !current.cafes.some(item => item.id === next.id)) throw new Error('Kayıt bulunamadı');
      return { ...current, cafes: editing ? current.cafes.map(item => item.id === next.id ? next : item) : [next, ...current.cafes] };
    }, 'Mekan kaydedildi.');
    if (ok) {
      navigate('discover');
      setPanel({ type: 'detail', id: next.id });
    }
  }
  function removeCafe() {
    if (update(current => ({ cafes: current.cafes.filter(item => item.id !== cafe.id), saved: current.saved.filter(id => id !== cafe.id) }), 'Mekan silindi.')) setPanel(null);
  }
  function toggleSaved(item) {
    update(current => ({ ...current, saved: current.saved.includes(item.id) ? current.saved.filter(id => id !== item.id) : [...current.saved,item.id] }), 'Kaydedilen mekanlar güncellendi.');
  }
  function navigate(next) {
    setView(next);
    setPageVersion(version => version + 1);
  }
  const tabs = [['discover','compass','Keşfet'],['saved','bookmark','Kaydedilenler']];
  const listProps = {
    cafes: guide.cafes,
    saved: guide.saved,
    onToggleSaved: toggleSaved,
    onDetails: id => setPanel({ type: 'detail', id })
  };
  return <>
    <a className="skip" href="#main">İçeriğe geç</a>
    <header className="site-head"><div className="wrap topbar">
      <button className="brand" onClick={() => navigate('discover')}><span className="brand-icon"><Icon name="cup" size={24}/></span>Engelsiz Rota</button>
      <nav aria-label="Ana menü">{tabs.map(([key,icon,label]) => <button key={key} aria-current={view === key ? 'page' : undefined} onClick={() => navigate(key)}><Icon name={icon} size={18}/>{label}</button>)}</nav>
      <button className="primary add" onClick={() => setPanel({type:'add'})}><Icon name="plus" size={18}/>Mekan ekle</button>
    </div></header>
    <main className="wrap" id="main" tabIndex="-1">
      {error && !panel && <p role="alert" className="error">{error}</p>}
      {view === 'saved'
        ? <Saved key={pageVersion} {...listProps} onExplore={() => navigate('discover')}/>
        : <Home key={pageVersion} {...listProps} onAdd={() => setPanel({ type: 'add' })}/>}
      <footer><Icon name="cup" size={18}/><span>Engelsiz Rota</span><small>Kayıtlar bu tarayıcıda saklanır.</small></footer>
    </main><div className="sr" role="status">{message}</div>
    {panel && <Dialog key={panel.type} title={{add:'Mekan ekle',edit:'Mekanı düzenle',detail:'Mekan detayları',delete:'Mekanı sil'}[panel.type]} onClose={() => setPanel(null)}>
      {error && <p role="alert" className="error">{error}</p>}
      {(panel.type === 'add' || (panel.type === 'edit' && cafe)) ? <CafeForm cafe={cafe} onSave={saveCafe} onCancel={() => setPanel(null)}/> :
        !cafe ? <p>Bu kayıt artık rehberde bulunmuyor.</p> :
        panel.type === 'delete' ? <><p><strong>{cafe.name}</strong> bu tarayıcıdaki rehberden silinsin mi?</p><div className="actions"><button className="secondary" onClick={() => setPanel({type:'detail',id:cafe.id})}>Vazgeç</button><button className="danger" onClick={removeCafe}>Evet, sil</button></div></> :
        <><div className="detail-top"><p className="location"><Icon name="pin" size={16}/>{cafe.district} / {cafe.city}</p><h3>{cafe.name}</h3><p>{cafe.address}</p></div>
          {cafe.sample && <p className="sample-note">Örnek kayıt. Fotoğraf ve erişilebilirlik bilgileri eğitim amaçlıdır.</p>}
          <dl>{features.map(f => <div key={f.key}><dt><Icon name={f.icon}/>{f.label}</dt><dd>{states[cafe.features[f.key]] ?? states.unknown}</dd></div>)}</dl>
          {cafe.note && <p className="note">{cafe.note}</p>}
          <div className="actions"><button className="danger secondary" onClick={() => setPanel({type:'delete',id:cafe.id})}>Mekanı sil</button><button className="primary" onClick={() => setPanel({type:'edit',id:cafe.id})}>Düzenle</button></div></>}
    </Dialog>}
  </>;
}
