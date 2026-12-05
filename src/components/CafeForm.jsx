import React from 'react';
import { features, states } from '../data';

export default function CafeForm({ cafe, onSave, onCancel }) {
  function submit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const values = new FormData(form);
    const text = key => String(values.get(key)).trim();
    for (const key of ['name','city','district','address']) {
      if (!text(key)) {
        const input = form.elements[key];
        input.setCustomValidity('Lütfen bu alanı doldurun.');
        input.reportValidity();
        return;
      }
    }
    onSave({ ...cafe, id: cafe?.id ?? crypto.randomUUID(), name: text('name'), city: text('city'), district: text('district'), address: text('address'), note: text('note'),
      features: Object.fromEntries(features.map(({ key }) => [key, values.get(key)])) });
  }
  function field(key, label) {
    return <label>{label}<input name={key} defaultValue={cafe?.[key]} required maxLength={key === 'address' ? 220 : 90} onInput={event => event.target.setCustomValidity('')}/></label>;
  }
  return <form onSubmit={submit}>
    {field('name','Kafe adı')}<div className="pair">{field('city','İl')}{field('district','İlçe / semt')}</div>{field('address','Açık adres')}
    <fieldset><legend>Erişilebilirlik özellikleri</legend><div className="form-features">{features.map(({key,label}) =>
      <label key={key}><span id={key + "-label"}>{label}</span><select aria-labelledby={key + "-label"} name={key} defaultValue={cafe?.features[key] ?? 'unknown'}>{['unknown','yes','no'].map(value => <option key={value} value={value}>{states[value]}</option>)}</select></label>)}</div></fieldset>
    <label>Ek not (isteğe bağlı)<textarea name="note" rows="3" maxLength="800" defaultValue={cafe?.note} placeholder="Örneğin rampa yan girişte."/></label>
    <div className="actions"><button type="button" className="secondary" onClick={onCancel}>Vazgeç</button><button className="primary" type="submit">Mekanı kaydet</button></div>
  </form>;
}
