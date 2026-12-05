import React from 'react';
import Icon from './Icon';
import { features } from '../data';

export default function CafeCard({ cafe, isSaved, onToggleSaved, onDetails }) {
  const highlights = features.filter(feature => cafe.features[feature.key] === 'yes').slice(0, 2);

  return <article className="card">
    <div className={cafe.photo ? 'photo' : 'photo placeholder'}>
      {cafe.photo ? <img src={'./images/' + cafe.photo + '.webp'} alt=""/> : <Icon name="cup" size={45}/>}
      <span className="photo-label">{cafe.sample ? 'Örnek kayıt' : 'Yerel kayıt'}</span>
      <button className="mark" aria-label={cafe.name + ' favorisi'} aria-pressed={isSaved} onClick={() => onToggleSaved(cafe)}>
        <Icon name="bookmark" size={19} filled={isSaved}/>
      </button>
    </div>
    <div className="card-body">
      <div className="location"><Icon name="pin" size={15}/>{cafe.district} / {cafe.city}</div>
      <h3>{cafe.name}</h3>
      <div className="tags">{highlights.map(feature =>
        <span key={feature.key}><Icon name={feature.icon} size={15}/>{feature.label}</span>
      )}</div>
      <button className="detail-link" onClick={() => onDetails(cafe.id)} aria-label={cafe.name + ' detayları'}>
        <Icon name="book" size={17}/>Mekan detayları
      </button>
    </div>
  </article>;
}
