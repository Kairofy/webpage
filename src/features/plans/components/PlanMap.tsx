import React, { useEffect, useRef } from 'react';
import Map, { Source, Layer, Marker, NavigationControl } from 'react-map-gl/maplibre';
import 'maplibre-gl/dist/maplibre-gl.css';
import type { Plan } from '../types';
import type { MapRef } from 'react-map-gl/maplibre';
import { getStopsAsLineString } from '../../../../mockData';
import useDarkMode from '../../../hooks/useDarkMode';

interface PlanMapProps {
  plan: Plan;
  onClose?: () => void;
}

export const PlanMap: React.FC<PlanMapProps> = ({ plan, onClose }) => {
  const mapRef = useRef<MapRef>(null);
  const lineString = getStopsAsLineString(plan);
  const { isDarkMode } = useDarkMode();
  const isDark = isDarkMode;

  useEffect(() => {
    if (mapRef.current) {
      mapRef.current.fitBounds(
        [
          [plan.mapBounds.west, plan.mapBounds.south],
          [plan.mapBounds.east, plan.mapBounds.north],
        ],
        { padding: 60, duration: 1000 }
      );
    }
  }, [plan]);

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

      <div className={`w-full h-full ${isDark ? 'invert-[0.9] hue-rotate-180 brightness-95 contrast-90' : ''}`}>
        <Map
          ref={mapRef}
          initialViewState={{
            longitude: plan.mapCenter.lng,
            latitude: plan.mapCenter.lat,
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
                'line-color': isDark ? '#22C55E' : '#16A34A', 
                'line-width': 4,
                'line-opacity': 0.8
              }}
            />
          </Source>

          {plan.stops.map((stop) => (
            <Marker
              key={stop.order}
              longitude={stop.coordinates.lng}
              latitude={stop.coordinates.lat}
              anchor="bottom"
            >
              <div className="flex flex-col items-center">
                <div className="bg-dashboard-primary text-white w-7 h-7 rounded-full flex items-center justify-center text-[10px] font-black shadow-lg border-2 border-white dark:border-dashboard-background">
                  {stop.order}
                </div>
                <div className="bg-dashboard-surface/90 backdrop-blur-sm px-2 py-1 rounded-lg border border-dashboard-outline/20 shadow-sm mt-1 text-[9px] font-bold text-dashboard-text-main whitespace-nowrap">
                  {stop.name}
                </div>
              </div>
            </Marker>
          ))}
        </Map>
      </div>
    </div>
  );
};
