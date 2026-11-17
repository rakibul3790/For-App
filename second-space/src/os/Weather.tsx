import { useEffect, useState } from 'react';
import { Cloud, CloudDrizzle, CloudFog, CloudLightning, CloudRain, CloudSnow, CloudSun, Sun } from 'lucide-react';
import { kvGet, kvSet } from '../lib/db';
import { useNow } from '../ui/hooks';
import { useOS } from './store';

interface WeatherData { temp: number; code: number; max: number; min: number; at: number; place: string }

function iconFor(code: number) {
  if (code === 0) return Sun;
  if (code <= 2) return CloudSun;
  if (code === 3) return Cloud;
  if (code <= 48) return CloudFog;
  if (code <= 57) return CloudDrizzle;
  if (code <= 67 || (code >= 80 && code <= 82)) return CloudRain;
  if (code <= 77 || code === 85 || code === 86) return CloudSnow;
  return CloudLightning;
}
const LABEL: Record<number, string> = { 0: 'Clear', 1: 'Mostly clear', 2: 'Partly cloudy', 3: 'Cloudy', 45: 'Fog', 48: 'Fog', 51: 'Drizzle', 61: 'Rain', 63: 'Rain', 65: 'Heavy rain', 80: 'Showers', 95: 'Thunderstorm' };

/** Samsung-style clock + weather widget. Weather from Open-Meteo (no API key), cached 30 min. */
export function ClockWeatherWidget() {
  const now = useNow(1000);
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

  const Icon = w ? iconFor(w.code) : Cloud;
  const hh = now.toLocaleTimeString([], { hour: 'numeric', hour12: !settings.clock24h }).replace(/\s?[AP]M/i, '');
  const mm = now.getMinutes().toString().padStart(2, '0');

  return (
    <div className="mx-5 mt-6 text-white drop-shadow-[0_2px_8px_rgba(0,0,0,.35)]">
      <div className="flex items-end justify-between">
        <div>
          <div className="text-[76px] font-extralight leading-[0.95] tracking-tight tabular-nums">
            {hh}<span className="opacity-80">:</span>{mm}
          </div>
          <div className="mt-2 text-[15px] font-medium opacity-90">
            {now.toLocaleDateString(undefined, { weekday: 'short', day: 'numeric', month: 'long' })}
          </div>
        </div>
        <div className="mb-1 flex flex-col items-end">
          <div className="flex items-center gap-2">
            <Icon size={34} strokeWidth={1.6} />
            <span className="text-[34px] font-light">{w ? `${w.temp}°` : '--°'}</span>
          </div>
          <div className="text-[13px] opacity-85">{settings.weather.name}</div>
          <div className="text-[12px] opacity-70">{w ? `${LABEL[w.code] ?? ''} ${w.max}° / ${w.min}°` : 'No data'}</div>
        </div>
      </div>
    </div>
  );
}
