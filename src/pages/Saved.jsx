import React from 'react';
import { CafeList } from './Home';

export default function Saved({ cafes, saved, onExplore, ...actions }) {
  const favorites = cafes.filter(cafe => saved.includes(cafe.id));
  return <CafeList {...actions} cafes={favorites} saved={saved} title="Kaydedilen mekanlar"
    emptyMessage="Henüz kaydedilmiş mekan yok"
    emptyAction={<button className="secondary" onClick={onExplore}>Mekanları keşfet</button>}/>;
}
