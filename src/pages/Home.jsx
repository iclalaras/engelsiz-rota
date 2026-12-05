import React, { useRef, useState } from 'react';
import CafeCard from '../components/CafeCard';
import Icon from '../components/Icon';
import { features, searchText } from '../data';

export function CafeList({ cafes, saved, title, emptyMessage, emptyAction, onToggleSaved, onDetails }) {
  const [query, setQuery] = useState('');
  const [submittedQuery, setSubmittedQuery] = useState('');
  const resultSummary = useRef(null);
  const [filters, setFilters] = useState([]);
  const [more, setMore] = useState(false);
  const terms = searchText(submittedQuery).split(/\s+/).filter(Boolean);
  const visible = cafes.filter(cafe => {
    const location = [cafe.name, cafe.city, cafe.district, cafe.address].join(' ');
    const searchable = searchText(location);
    return terms.every(term => searchable.includes(term)) && filters.every(key => cafe.features[key] === 'yes');
  });
  const hasCriteria = Boolean(submittedQuery || filters.length);

  function filterButton({ key, label, icon }) {
    const selected = filters.includes(key);
    return <button key={key} className="chip" aria-pressed={selected}
      onClick={() => setFilters(previous => selected ? previous.filter(value => value !== key) : [...previous, key])}>
      <Icon name={icon} size={18}/>{label}
    </button>;
  }
  function submitSearch(event) {
    event.preventDefault();
    setSubmittedQuery(query.trim());
    resultSummary.current.focus();
  }

  function clearSearch() {
    setSubmittedQuery('');
    setQuery('');
    setFilters([]);
  }

  return <>
    <div className="results-head">
      <h1 id="results-title" tabIndex="-1">{title}</h1>
    </div>
    <section className="filter-block list-tools" aria-label="Arama ve erişilebilirlik filtreleri">
      <form className="search" role="search" onSubmit={submitSearch}>
        <input type="search" aria-label="Kafe veya konum ara" value={query}
          onChange={event => {
            const value = event.target.value;
            setQuery(value);
            if (!value.trim()) setSubmittedQuery('');
          }}
          placeholder="Kafe, ilçe veya mahalle ara…"/>
        <button className="primary search-submit" type="submit"><Icon name="search" size={17}/>Ara</button>
      </form>
      <div className="filters">
        <span className="filter-title"><Icon name="filters" size={18}/>Filtreler</span>
        {features.slice(0, 4).map(filterButton)}
        <button className="chip extra" aria-expanded={more} onClick={() => setMore(!more)}>
          {more ? 'Daha az' : 'Diğer filtreler'} <span aria-hidden="true">{more ? '−' : '+'}</span>
        </button>
        {features.slice(4).filter(feature => more || filters.includes(feature.key)).map(filterButton)}
      </div>
    </section>
    <p className="result-summary" ref={resultSummary} tabIndex="-1" role="status">
      {submittedQuery ? '“' + submittedQuery + '” için ' + visible.length + ' mekan bulundu.' : visible.length + ' mekan'}
    </p>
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
