import React, { useEffect, useRef, useState } from 'react';
import Map, { Source, Layer, Marker, NavigationControl, Popup } from 'react-map-gl/maplibre';
import 'maplibre-gl/dist/maplibre-gl.css';
import type { PlanContentDto, PlanStopApi } from '../../types';
import type { MapRef } from 'react-map-gl/maplibre';
import { getStopsAsLineString } from '../../utils';
import useDarkMode from '@/shared/hooks/useDarkMode';

interface PlanMapProps {
  plan: PlanContentDto;
  onClose?: () => void;
}

export const PlanMap: React.FC<PlanMapProps> = ({ plan, onClose }) => {
  const mapRef = useRef<MapRef>(null);
  const lineString = getStopsAsLineString(plan);
  const { isDarkMode } = useDarkMode();
  const [hoveredStop, setHoveredStop] = useState<PlanStopApi | null>(null);

  const allStops = plan.days
    .flatMap((d) => d.stops)
    .filter((s) => s.lat != null && s.lng != null)
    .sort((a, b) => a.stop_order - b.stop_order);

  const center = plan.map_center ?? { lat: allStops[0]?.lat ?? 0, lng: allStops[0]?.lng ?? 0 };
  const bounds = plan.map_bounds;

  useEffect(() => {
    if (mapRef.current && bounds) {
      mapRef.current.fitBounds(
        [
          [bounds.west, bounds.south],
          [bounds.east, bounds.north],
        ],
        { padding: 60, duration: 1000 },
      );
    }
  }, [plan, bounds]);

  return (
    <div className="relative w-full h-full bg-dashboard-background flex flex-col overflow-hidden rounded-2xl border border-dashboard-outline/15 shadow-xl">
      <div className="absolute top-4 right-4 z-10 flex gap-2">
        <button
          onClick={onClose}
          className="bg-dashboard-surface/90 backdrop-blur-md px-4 py-2 rounded-xl shadow-md border border-dashboard-outline/20 hover:bg-dashboard-outline/10 text-xs font-bold text-dashboard-text-main transition-all"
        >
          Cerrar
        </button>
      </div>

      <div className="w-full h-full">
        <Map
          ref={mapRef}
          initialViewState={{
            longitude: center.lng,
            latitude: center.lat,
            zoom: 12,
          }}
          style={{ width: '100%', height: '100%' }}
          mapStyle="https://tiles.openfreemap.org/styles/liberty"
        >
          <NavigationControl position="bottom-right" />

          <Source id="route" type="geojson" data={lineString}>
            <Layer
              id="route-line"
              type="line"
              paint={{
                'line-color': isDarkMode ? '#22C55E' : '#16A34A',
                'line-width': 4,
                'line-opacity': 0.8,
              }}
            />
          </Source>

          {allStops.map((stop) => (
            <Marker
              key={stop.stop_order}
              longitude={stop.lng!}
              latitude={stop.lat!}
              anchor="bottom"
            >
              <div 
                className="flex flex-col items-center cursor-pointer group"
                onMouseEnter={() => setHoveredStop(stop)}
                onMouseLeave={() => setHoveredStop(null)}
              >
                <div className="bg-dashboard-primary text-white w-7 h-7 rounded-full flex items-center justify-center text-[10px] font-black shadow-lg border-2 border-white dark:border-dashboard-background group-hover:scale-110 transition-transform">
                  {stop.stop_order}
                </div>
                <div className="bg-dashboard-surface/90 backdrop-blur-sm px-2 py-1 rounded-lg border border-dashboard-outline/20 shadow-sm mt-1 text-[9px] font-bold text-dashboard-text-main whitespace-nowrap">
                  {stop.name}
                </div>
              </div>
            </Marker>
          ))}

          {hoveredStop && (
            <Popup
              longitude={hoveredStop.lng!}
              latitude={hoveredStop.lat!}
              closeButton={false}
              closeOnClick={false}
              anchor="bottom"
              offset={40}
              className="z-50 animate-in fade-in zoom-in-95 duration-200"
            >
              <div className="p-0 max-w-[240px] bg-dashboard-surface rounded-xl overflow-hidden border border-dashboard-outline/20 shadow-[0_8px_30px_rgb(0,0,0,0.08)] font-body">
                {hoveredStop.image_url && (
                  <div className="h-28 w-full overflow-hidden">
                    <img 
                      src={hoveredStop.image_url} 
                      alt={hoveredStop.name} 
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}
                <div className="p-4 space-y-2">
                  <div className="space-y-1">
                    <div className="flex items-center justify-between gap-2">
                      <h4 className="text-sm font-semibold text-dashboard-text-main leading-tight truncate">
                        {hoveredStop.name}
                      </h4>
                      {hoveredStop.rating && (
                        <div className="flex items-center gap-0.5 text-[#FFC107]">
                          <span className="material-symbols-outlined text-[12px] fill-1">star</span>
                          <span className="text-[10px] font-bold">{hoveredStop.rating}</span>
                        </div>
                      )}
                    </div>
                    {hoveredStop.category && (
                      <span className="text-[10px] uppercase tracking-[0.1em] text-dashboard-primary font-bold">
                        {hoveredStop.category}
                      </span>
                    )}
                  </div>
                  
                  <p className="text-[11px] leading-relaxed text-dashboard-text-main/70 line-clamp-3">
                    {hoveredStop.description}
                  </p>

                  <div className="flex items-center justify-between pt-3 border-t border-dashboard-outline/5 mt-2">
                    <div className="flex items-center gap-3">
                      <div className="flex items-center gap-1 text-dashboard-text-main/40">
                        <span className="material-symbols-outlined text-[14px]">schedule</span>
                        <span className="text-[10px] font-medium">{hoveredStop.arrival_time}</span>
                      </div>
                      <div className="flex items-center gap-1 text-dashboard-text-main/40">
                        <span className="material-symbols-outlined text-[14px]">timer</span>
                        <span className="text-[10px] font-medium">{hoveredStop.duration_minutes}m</span>
                      </div>
                    </div>
                    {hoveredStop.estimated_price_cop != null && (
                      <span className="text-[11px] font-bold text-dashboard-primary">
                        ${hoveredStop.estimated_price_cop.toLocaleString('es-CO')}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </Popup>
          )}
        </Map>
      </div>
    </div>
  );
};
