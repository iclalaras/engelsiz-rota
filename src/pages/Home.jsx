import React, { useState } from 'react';
import CafeCard from '../components/CafeCard';
import Icon from '../components/Icon';
import { features, searchText } from '../data';

export function CafeList({ cafes, saved, title, emptyMessage, emptyAction, onToggleSaved, onDetails }) {
  const [query, setQuery] = useState('');
  const [filters, setFilters] = useState([]);
  const [more, setMore] = useState(false);
  const term = searchText(query.trim());
  const visible = cafes.filter(cafe => {
    const location = [cafe.name, cafe.city, cafe.district, cafe.address].join(' ');
    return searchText(location).includes(term) && filters.every(key => cafe.features[key] === 'yes');
  });
  const hasCriteria = Boolean(term || filters.length);

  function filterButton({ key, label, icon }) {
    const selected = filters.includes(key);
    return <button key={key} className="chip" aria-pressed={selected}
      onClick={() => setFilters(previous => selected ? previous.filter(value => value !== key) : [...previous, key])}>
      <Icon name={icon} size={18}/>{label}
    </button>;
  }
  function clearSearch() {
    setQuery('');
    setFilters([]);
  }

  return <>
    <div className="results-head">
      <h1 id="results-title" tabIndex="-1">{title}</h1>
      <span role="status">{visible.length} mekan</span>
    </div>
    <section className="filter-block list-tools" aria-label="Arama ve erişilebilirlik filtreleri">
      <label className="search">
        <Icon name="search"/><span className="sr">Kafe veya konum ara</span>
        <input type="search" value={query} onChange={event => setQuery(event.target.value)} placeholder="Kafe, ilçe veya mahalle ara…"/>
      </label>
      <div className="filters">
        <span className="filter-title"><Icon name="filters" size={18}/>Filtreler</span>
        {features.slice(0, 4).map(filterButton)}
        <button className="chip extra" aria-expanded={more} onClick={() => setMore(!more)}>
          {more ? 'Daha az' : 'Diğer filtreler'} <span aria-hidden="true">{more ? '−' : '+'}</span>
        </button>
        {features.slice(4).filter(feature => more || filters.includes(feature.key)).map(filterButton)}
      </div>
    </section>
    <div className="cards">{visible.map(cafe =>
      <CafeCard key={cafe.id} cafe={cafe} isSaved={saved.includes(cafe.id)} onToggleSaved={onToggleSaved} onDetails={onDetails}/>
    )}</div>
    {visible.length === 0 && <div className="empty">
      <h2>{hasCriteria ? 'Eşleşen mekan bulunamadı' : emptyMessage}</h2>
      {hasCriteria ? <button className="secondary" onClick={clearSearch}>Aramayı ve filtreleri temizle</button> : emptyAction}
    </div>}
  </>;
}

export default function Home({ onAdd, ...listProps }) {
  return <CafeList {...listProps} title="Mekanları keşfet" emptyMessage="Henüz mekan eklenmedi"
    emptyAction={<button className="primary" onClick={onAdd}>İlk mekanı ekle</button>}/>;
}
