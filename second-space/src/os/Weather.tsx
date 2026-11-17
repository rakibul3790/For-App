import { useEffect, useState } from 'react';
import { kvGet, kvSet } from '../lib/db';
import { useNow } from '../ui/hooks';
import { Icon } from '../ui/oui/Icon';
import { useOS } from './store';

export interface WeatherData { temp: number; code: number; max: number; min: number; at: number; place: string }

export function weatherIcon(code: number, night = false) {
  if (code === 0) return night ? 'weather_night' : 'weather_sunny';
  if (code <= 2) return night ? 'weather_clear' : 'weather_partly_sunny';
  if (code === 3) return 'weather_cloudy';
  if (code <= 48) return 'weather_fog';
  if (code <= 57) return 'weather_shower';
  if (code <= 67 || (code >= 80 && code <= 82)) return 'weather_rain';
  if (code <= 77 || code === 85 || code === 86) return 'weather_snow';
  return 'weather_thunder_storm';
}
export const WEATHER_LABEL = (c: number) =>
  c === 0 ? 'Clear' : c <= 2 ? 'Partly cloudy' : c === 3 ? 'Cloudy' : c <= 48 ? 'Fog' : c <= 57 ? 'Drizzle' : c <= 67 ? 'Rain' : c <= 77 ? 'Snow' : c <= 82 ? 'Showers' : 'Thunderstorm';

/** Open-Meteo (no key), cached 30 min, respects the virtual Wi-Fi toggle. */
export function useWeather() {
  const { settings, internalWifi } = useOS();
  const [w, setW] = useState<WeatherData | null>(null);
  useEffect(() => {
    let cancelled = false;
    (async () => {
      const cached = await kvGet<WeatherData | null>('weatherCache', null);
      if (cached && cached.place === settings.weather.name) setW(cached);
      if (!internalWifi) return;
      if (cached && cached.place === settings.weather.name && Date.now() - cached.at < 30 * 60_000) return;
      try {
        const { lat, lon } = settings.weather;
        const r = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,weather_code&daily=temperature_2m_max,temperature_2m_min&timezone=auto&forecast_days=1`);
        const j = await r.json();
        const data: WeatherData = {
          temp: Math.round(j.current.temperature_2m), code: j.current.weather_code,
          max: Math.round(j.daily.temperature_2m_max[0]), min: Math.round(j.daily.temperature_2m_min[0]),
          at: Date.now(), place: settings.weather.name,
        };
        if (!cancelled) setW(data);
        await kvSet('weatherCache', data);
      } catch { /* offline: keep cache */ }
    })();
    return () => { cancelled = true; };
  }, [settings.weather, internalWifi]);
  return w;
}

/** Big home-screen clock (Samsung "Digital clock" widget, transparent). */
export function ClockWidget() {
  const now = useNow(1000);
  const { settings } = useOS();
  const t = now.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit', hour12: !settings.clock24h }).replace(/\s?[AP]M/i, '');
  return (
    <div className="px-7 pt-5 text-white [text-shadow:0_2px_14px_rgba(0,0,0,.25)]">
      <div className="text-[78px] font-semibold leading-[0.95] tracking-[-0.045em] tnum">{t}</div>
      <div className="mt-2.5 text-[16px] font-medium opacity-95">{now.toLocaleDateString(undefined, { weekday: 'short', day: 'numeric', month: 'long' })}</div>
    </div>
  );
}

/** One UI 9 translucent weather widget (squarer corners, stronger blur). */
export function WeatherWidget() {
  const w = useWeather();
  const { settings } = useOS();
  const night = new Date().getHours() >= 18 || new Date().getHours() < 6;
  return (
    <div className="glass mx-4 mt-6 flex items-center rounded-[24px] px-5 py-4 text-white">
      <div className="flex-1">
        <div className="flex items-center gap-1 text-[13px] font-medium opacity-90">
          <Icon name="location" size={14} /> {settings.weather.name}
        </div>
        <div className="mt-1 text-[44px] font-light leading-none tracking-[-0.03em]">{w ? `${w.temp}°` : '--°'}</div>
      </div>
      <div className="flex flex-col items-end gap-1">
        <Icon name={w ? weatherIcon(w.code, night) : 'weather_cloudy'} size={40} style={{ color: '#ffd45c' }} />
        <div className="text-[13px] opacity-90">{w ? WEATHER_LABEL(w.code) : 'Weather'}</div>
        <div className="text-[12px] opacity-70">{w ? `${w.max}° / ${w.min}°` : 'Tap to refresh'}</div>
      </div>
    </div>
  );
}
