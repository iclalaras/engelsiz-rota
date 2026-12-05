import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import Icon from './Icon';
import Dialog from './Dialog';
import CafeForm from './CafeForm';
import { features, states, readGuide, searchText, storageKey } from './data';
import './style.css';

function load() {
  try { return { guide: readGuide(), error: '' }; }
  catch { return { guide: { cafes: [], saved: [] }, error: 'Tarayıcıdaki rehber okunamadı. Tarayıcı depolama ayarlarını kontrol edin.' }; }
}

function App() {
  const [record, setRecord] = useState(load);
  const { guide, error } = record;
  const [view, setView] = useState('discover');
  const [query, setQuery] = useState('');
  const [filters, setFilters] = useState([]);
  const [more, setMore] = useState(false);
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
  const scope = view === 'saved' ? guide.cafes.filter(item => guide.saved.includes(item.id)) : guide.cafes;
  const visible = scope.filter(item =>
    searchText([item.name,item.city,item.district,item.address].join(' ')).includes(searchText(query.trim())) &&
    filters.every(key => item.features[key] === 'yes'));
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
    setView(next); setQuery(''); setFilters([]); setMore(false);
  }
  function toggleFilter(key) {
    setFilters(current => current.includes(key) ? current.filter(value => value !== key) : [...current,key]);
  }
  const isSaved = view === 'saved';
  const tabs = [['discover','compass','Keşfet'],['saved','bookmark','Kaydedilenler']];
  function markButton(item) {
    return <button className="mark" aria-label={item.name + ' favorisi'} aria-pressed={guide.saved.includes(item.id)} onClick={() => toggleSaved(item)}><Icon name="bookmark" size={19} filled={guide.saved.includes(item.id)}/></button>;
  }
  function filterButton(feature) {
    return <button key={feature.key} className="chip" aria-pressed={filters.includes(feature.key)} onClick={() => toggleFilter(feature.key)}><Icon name={feature.icon} size={18}/>{feature.label}</button>;
  }
  return <>
    <a className="skip" href="#main">İçeriğe geç</a>
    <header className="site-head"><div className="wrap topbar">
      <button className="brand" onClick={() => navigate('discover')}><span className="brand-icon"><Icon name="cup" size={24}/></span>Engelsiz Rota</button>
      <nav aria-label="Ana menü">{tabs.map(([key,icon,label]) => <button key={key} aria-current={view === key ? 'page' : undefined} onClick={() => navigate(key)}><Icon name={icon} size={18}/>{label}</button>)}</nav>
      <button className="primary add" onClick={() => setPanel({type:'add'})}><Icon name="plus" size={18}/>Mekan ekle</button>
    </div></header>
    <main className="wrap" id="main" tabIndex="-1">
      <section className="hero"><div className="hero-content">
        <div className="hero-label"><Icon name={isSaved ? 'bookmark' : 'compass'} size={16}/>{isSaved ? 'Kişisel liste' : 'Erişilebilir kafe rehberi'}</div>
        <h1>{isSaved ? 'Kaydedilen mekanlar' : <>Sana uygun bir <em>kafe keşfet.</em></>}</h1>
        <p>{isSaved ? 'Tekrar ziyaret etmek istediğin kafeleri burada bul.' : 'Girişten sakin saatlere, gitmeden önce mekanı tanı.'}</p>
        <label className="search"><Icon name="search"/><span className="sr">Kafe veya konum ara</span><input type="search" value={query} onChange={event => setQuery(event.target.value)} placeholder="Kafe, ilçe veya mahalle ara…"/></label>
      </div></section>
      <section className="filter-block" aria-label="Erişilebilirlik filtreleri">
        <div className="filters"><span className="filter-title"><Icon name="filters" size={18}/>Filtreler</span>
          {features.slice(0,4).map(filterButton)}
          <button className="chip extra" aria-expanded={more} onClick={() => setMore(!more)}>{more ? 'Daha az' : 'Diğer filtreler'} <span aria-hidden="true">{more ? '−' : '+'}</span></button>
        </div>
        {(more || filters.some(key => features.slice(4).some(f => f.key === key))) && <div className="filters extra-row">{features.slice(4).map(filterButton)}</div>}
      </section>
      <div className="results-head"><h2 id="results-title" tabIndex="-1">{isSaved ? 'Favori kafelerim' : 'Mekanları keşfet'}</h2><span role="status">{visible.length} mekan</span></div>
      {error && !panel && <p role="alert" className="error">{error}</p>}
      <div className="cards">{visible.map(item => <article key={item.id} className="card">
        <div className={'photo' + (!item.photo ? ' placeholder' : '')}>{item.photo ? <img src={'./images/'+item.photo+'.webp'} alt=""/> : <Icon name="cup" size={45}/>}
          <span className="photo-label">{item.sample ? 'Örnek kayıt' : 'Yerel kayıt'}</span>{markButton(item)}</div>
        <div className="card-body"><div className="location"><Icon name="pin" size={15}/>{item.district} / {item.city}</div><h3>{item.name}</h3>
          <div className="tags">{features.filter(f => item.features[f.key] === 'yes').slice(0,2).map(f => <span key={f.key}><Icon name={f.icon} size={15}/>{f.label}</span>)}</div>
          <button className="detail-link" onClick={() => setPanel({type:'detail',id:item.id})} aria-label={item.name + ' detayları'}><Icon name="book" size={17}/>Mekan detayları</button></div>
      </article>)}</div>
      {!visible.length && <div className="empty"><Icon name={isSaved ? 'bookmark' : 'search'} size={30}/><h3>{query || filters.length ? 'Eşleşen mekan bulunamadı' : isSaved ? 'Henüz kaydedilmiş mekan yok' : 'Henüz mekan eklenmedi'}</h3>
        {query || filters.length ? <button className="secondary" onClick={() => {setQuery(''); setFilters([]);}}>Aramayı ve filtreleri temizle</button> : isSaved ? <button className="secondary" onClick={() => navigate('discover')}>Mekanları keşfet</button> : <button className="primary" onClick={() => setPanel({type:'add'})}>İlk mekanı ekle</button>}</div>}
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

createRoot(document.getElementById('root')).render(<App/>);
