"use client";

import { useEffect, useRef } from "react";
import L from "leaflet";
import type { House } from "../lib/types";
import "leaflet/dist/leaflet.css";

export type PopupAction = "edit" | "delete" | "toggle-route" | "log-candy";

interface MapViewProps {
  houses: House[];
  route: string[];
  center: { lat: number; lng: number };
  zoom: number;
  onMapClick: (lat: number, lng: number) => void;
  onPopupAction: (action: PopupAction, house: House) => void;
  onGeolocated: (ok: boolean) => void;
}

function houseIcon(house: House): L.DivIcon {
  const bg = house.tealPumpkin ? "#14b8a6" : "#f97316";
  const dots = "●".repeat(house.scareLevel) + "○".repeat(3 - house.scareLevel);
  return L.divIcon({
    className: "totm-div-icon",
    html:
      `<div class="totm-marker" style="background:${bg}" title="${house.label}">` +
      `<span class="totm-marker-emoji">🎃</span>` +
      `<span class="totm-marker-scare">${dots}</span>` +
      `</div>`,
    iconSize: [46, 54],
    iconAnchor: [23, 54],
    popupAnchor: [0, -54],
  });
}

function candyLabel(house: House): string {
  const labels: Record<string, string> = {
    chocolate: "Chocolate",
    gummies: "Gummies",
    chips: "Chips & snacks",
    fruit: "Fruit",
    "non-food": "Non-food treats",
    other: "Other",
  };
  return house.candy.map((c) => labels[c] ?? c).join(", ") || "No candy listed";
}

/** Builds the popup DOM node for a house, wiring its buttons to callbacks. */
function buildPopupContent(
  house: House,
  inRoute: boolean,
  onAction: (action: PopupAction, house: House) => void,
): HTMLElement {
  const el = document.createElement("div");
  el.className = "totm-popup";
  const scare = "🎃".repeat(house.scareLevel) || "Not scary";
  el.innerHTML =
    `<div class="totm-popup-title">${escapeHtml(house.label)}</div>` +
    `<div class="totm-popup-row">${house.tealPumpkin ? "🩵 Teal Pumpkin — allergy-friendly" : "🎃 Standard treats"}</div>` +
    `<div class="totm-popup-row">🍬 ${escapeHtml(candyLabel(house))}</div>` +
    `<div class="totm-popup-row">Scare level: ${scare}</div>` +
    (house.notes
      ? `<div class="totm-popup-notes">${escapeHtml(house.notes)}</div>`
      : "");
  const btnRow = document.createElement("div");
  btnRow.className = "totm-popup-actions";
  const buttons: { label: string; action: PopupAction }[] = [
    { label: inRoute ? "− Remove from route" : "+ Add to route", action: "toggle-route" },
    { label: "🍬 Log candy", action: "log-candy" },
    { label: "✏️ Edit", action: "edit" },
    { label: "🗑️ Delete", action: "delete" },
  ];
  for (const b of buttons) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.textContent = b.label;
    btn.className = "totm-popup-btn";
    btn.addEventListener("click", () => onAction(b.action, house));
    btnRow.appendChild(btn);
  }
  el.appendChild(btnRow);
  return el;
}

function escapeHtml(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export default function MapView({
  houses,
  route,
  center,
  zoom,
  onMapClick,
  onPopupAction,
  onGeolocated,
}: MapViewProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<L.Map | null>(null);
  const markersRef = useRef<Map<string, L.Marker>>(new globalThis.Map());
  const polylineRef = useRef<L.Polyline | null>(null);
  const callbacksRef = useRef({ onMapClick, onPopupAction, onGeolocated });
  useEffect(() => {
    callbacksRef.current = { onMapClick, onPopupAction, onGeolocated };
  });

  // Init the map once.
  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;
    const map = L.map(containerRef.current, {
      zoomControl: true,
      attributionControl: true,
    }).setView([center.lat, center.lng], zoom);
    L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 19,
      attribution:
        '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
    }).addTo(map);
    map.on("click", (e: L.LeafletMouseEvent) => {
      callbacksRef.current.onMapClick(e.latlng.lat, e.latlng.lng);
    });
    mapRef.current = map;
    const markers = markersRef.current;

    // Try geolocation once; failure keeps the default center.
    if (typeof navigator !== "undefined" && navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          map.setView([pos.coords.latitude, pos.coords.longitude], 16);
          callbacksRef.current.onGeolocated(true);
        },
        () => callbacksRef.current.onGeolocated(false),
        { timeout: 8000, maximumAge: 60000 },
      );
    } else {
      callbacksRef.current.onGeolocated(false);
    }

    return () => {
      map.remove();
      mapRef.current = null;
      markers.clear();
      polylineRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Sync markers + popups whenever houses or the route change.
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;
    const seen = new Set<string>();
    for (const house of houses) {
      seen.add(house.id);
      const inRoute = route.includes(house.id);
      let marker = markersRef.current.get(house.id);
      if (!marker) {
        marker = L.marker([house.lat, house.lng], { icon: houseIcon(house) });
        marker.addTo(map);
        markersRef.current.set(house.id, marker);
      } else {
        marker.setLatLng([house.lat, house.lng]);
        marker.setIcon(houseIcon(house));
      }
      marker.unbindPopup();
      marker.bindPopup(() =>
        buildPopupContent(house, inRoute, (a, h) =>
          callbacksRef.current.onPopupAction(a, h),
        ),
      );
    }
    for (const [id, marker] of markersRef.current) {
      if (!seen.has(id)) {
        marker.remove();
        markersRef.current.delete(id);
      }
    }
  }, [houses, route]);

  // Sync the route polyline.
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;
    const byId = new globalThis.Map(houses.map((h) => [h.id, h]));
    const points: L.LatLngExpression[] = route
      .map((id) => byId.get(id))
      .filter((h): h is House => h !== undefined)
      .map((h) => [h.lat, h.lng] as L.LatLngExpression);
    if (polylineRef.current) {
      polylineRef.current.remove();
      polylineRef.current = null;
    }
    if (points.length >= 2) {
      polylineRef.current = L.polyline(points, {
        color: "#a855f7",
        weight: 4,
        dashArray: "8 6",
      }).addTo(map);
    }
  }, [houses, route]);

  return (
    <div
      ref={containerRef}
      className="h-full w-full"
      role="application"
      aria-label="Neighborhood trick-or-treat map"
    />
  );
}
