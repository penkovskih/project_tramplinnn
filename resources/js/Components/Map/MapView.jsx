import { useEffect, useRef } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

const MARKER_COLORS = { vacancy: '#6C63FF', internship: '#00D4AA', event: '#FFA502' };
const TYPE_LABELS = { vacancy: '💼 Вакансия', internship: '🎓 Стажировка', event: '🎯 Мероприятие' };
const FORMAT_LABELS = { office: '🏢 Офис', remote: '🌐 Удалённо', hybrid: '🔀 Гибрид' };
const PIN_EMOJI = { vacancy: '💼', internship: '🎓', event: '🎯' };

function createPinIcon(type, isFav) {
    const color = isFav ? '#FF4757' : (MARKER_COLORS[type] || '#6C63FF');
    const shadow = isFav ? 'rgba(255,71,87,.5)' : 'rgba(0,0,0,.25)';
    return L.divIcon({
        html: `<div style="width:38px;height:38px;border-radius:50% 50% 50% 0;transform:rotate(-45deg);background:${color};border:2.5px solid rgba(255,255,255,.9);display:flex;align-items:center;justify-content:center;box-shadow:0 3px 10px ${shadow};cursor:pointer;transition:transform .15s;">
            <span style="transform:rotate(45deg);font-size:15px;line-height:1;">${PIN_EMOJI[type] || '📍'}</span>
        </div>`,
        className: '',
        iconSize: [38, 46],
        iconAnchor: [19, 46],
        popupAnchor: [0, -48],
    });
}

function FlyToSelected({ selected }) {
    const map = useMap();
    useEffect(() => {
        if (selected?.lat && selected?.lng) {
            map.flyTo([selected.lat, selected.lng], 14, { duration: 0.5 });
        }
    }, [selected, map]);
    return null;
}

function PopupCard({ opp }) {
    const salary = opp.salary_min
        ? `${(opp.salary_min / 1000).toFixed(0)}–${(opp.salary_max / 1000).toFixed(0)}к ₽`
        : opp.prize ? `🏆 ${opp.prize}` : null;

    return (
        <div style={{ minWidth: 220, maxWidth: 280, fontFamily: 'Inter, sans-serif' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
                <div style={{ width: 36, height: 36, borderRadius: 8, background: '#f0efff', color: '#6C63FF', fontWeight: 700, fontSize: 14, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    {opp.company?.logo_letter || opp.company?.name?.[0] || '?'}
                </div>
                <div>
                    <div style={{ fontSize: 11, fontWeight: 700, color: MARKER_COLORS[opp.type] || '#6C63FF', textTransform: 'uppercase' }}>
                        {TYPE_LABELS[opp.type]}
                    </div>
                    <div style={{ fontWeight: 700, fontSize: 14 }}>{opp.title}</div>
                </div>
            </div>
            <div style={{ fontSize: 12, color: '#888', marginBottom: 6 }}>
                {opp.company?.name} · {opp.city_label || opp.city}
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4, marginBottom: 8 }}>
                {(opp.tags || []).slice(0, 5).map(t => (
                    <span key={t} style={{ padding: '2px 8px', borderRadius: 999, fontSize: 11, fontWeight: 600, background: '#f0efff', color: '#6C63FF' }}>
                        {t}
                    </span>
                ))}
            </div>
            <div style={{ display: 'flex', gap: 12, fontSize: 12, color: '#888', marginBottom: 6 }}>
                {opp.format && <span>{FORMAT_LABELS[opp.format]}</span>}
                {opp.grade && <span>{opp.grade}</span>}
                {salary && <span style={{ fontWeight: 700, color: '#333' }}>{salary}</span>}
            </div>
            <p style={{ fontSize: 12, color: '#666', lineHeight: 1.4, margin: '8px 0' }}>
                {(opp.description || '').slice(0, 120)}{(opp.description || '').length > 120 ? '...' : ''}
            </p>
            <a
                href={`/vacancy/${opp.id}`}
                style={{ display: 'block', textAlign: 'center', padding: '6px 0', borderRadius: 8, background: '#6C63FF', color: '#fff', fontWeight: 600, fontSize: 13, textDecoration: 'none', marginTop: 6 }}
            >
                Подробнее →
            </a>
        </div>
    );
}

export default function MapView({ opportunities, selectedOpp, onSelectOpp }) {
    return (
        <div className="rounded-2xl overflow-hidden border border-gray-200 relative z-0" style={{ height: 620 }}>
            <MapContainer
                center={[55.751244, 37.618423]}
                zoom={10}
                scrollWheelZoom={true}
                style={{ height: '100%', width: '100%' }}
            >
                <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/">CARTO</a>'
                    url="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png"
                    subdomains="abcd"
                    maxZoom={19}
                />
                <FlyToSelected selected={selectedOpp} />
                {opportunities.filter(o => o.lat && o.lng).map(opp => (
                    <Marker
                        key={opp.id}
                        position={[opp.lat, opp.lng]}
                        icon={createPinIcon(opp.type, false)}
                        eventHandlers={{
                            click: () => onSelectOpp(opp),
                        }}
                    >
                        <Popup maxWidth={300} closeButton={true}>
                            <PopupCard opp={opp} />
                        </Popup>
                    </Marker>
                ))}
            </MapContainer>
        </div>
    );
}
