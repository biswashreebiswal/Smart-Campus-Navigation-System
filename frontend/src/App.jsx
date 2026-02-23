// src/App.jsx
import React, { useEffect, useRef, useState } from "react";
import { QRCodeCanvas } from "qrcode.react";
import "./styles.css";

/*
 Locations array:
 - name: display name
 - url: the short maps link (opens in Maps when clicked / QR scanned)
 - lat,lng: coordinates used to show the marker on the Leaflet map
 - images: array of image URLs (you provided many; I used them here)
*/
const LOCATIONS = [
  {
    name: "CUTM Basketball Court",
    url: "https://maps.app.goo.gl/SgxaJVRJ8egiqRKV7",
    lat: 20.1747509,
    lng: 85.7064623,
    images: [
      "https://lh3.googleusercontent.com/gps-cs-s/AG0ilSwKsWKaWvTVp75kzhKX1uv-mQ5jrw7iAS8TnUkgvcV2X-Y-d9nIk2h8pm24DlBN0_fnnyZkaPmYMPukh4fnGEGZLUBuplP5DqrokfLRF-mdZVk_LteuOBYnPCXq1eqrcpovO6M=w408-h305-k-no",
      // alternate photo (if available)
    ],
  },
  {
    name: "CUTM Gram Tarang",
    url: "https://maps.app.goo.gl/HU2ntRkYokwUDUvD6",
    lat: 20.1745172,
    lng: 85.707249,
    images: [
      "https://lh3.googleusercontent.com/gps-cs-s/AG0ilSzJegLEVD4-MAIbfKriugUnb-Eo4g90pXS4ReZzETp2pEaBscRbB1PNMd_S4z0f-TqToPIiue4xotB4QVVm2KsrWOny-FNtcgxJ5A6QwbrJETVj31vyciGQwaq8nVlaH2L1F_zQ=w408-h86-k-no",
      "https://lh3.googleusercontent.com/gps-cs-s/AG0ilSxKOoIUgp3ueXRUfq48otGvsYft-80Ztpx_DgIQKXZ9ZZ1lm41KzQ69EMKCzvwm36Pvxn8P-Bd4mSgdpP7yL7ofP9PoFjACNaOZrdhMry9h_VP1ymfnR2NHDQ_juQzA3qgA5psj=w203-h114-k-no",
    ],
  },
  {
    name: "CUTM Garden",
    url: "https://maps.app.goo.gl/FfDNmyC35CeoMh9K8",
    lat: 20.1738789,
    lng: 85.7064791,
    images: [
      "https://lh3.googleusercontent.com/gps-cs-s/AG0ilSw0ZtAzX70V6yGeMOfLz23iZA3cHL0K8UDeLc3L_VP9w8Dv7oZ2ptOjVeSOtvj0gBPlc79ptRVYxaH7CQ-5WaERCkllpNk-7nXFIpVX2UkpaJQv3yI--a3vmEKRKRWd0e0tcG0V=w203-h152-k-no",
      "https://lh3.googleusercontent.com/gps-cs-s/AG0ilSyNCCV5Vn9bdRtUn5bvDJ_KvXmaUhPg2Kw7v_m1yKjniNsokfzBvAozHZ3oQvEP83NLntUnmtMF9N7CnXHmXekYqoO5xaJuqkDzGOyxzRBJCGK7N2GIP-spFax1URzU-w=w408-h724-k-no",
    ],
  },
  {
    name: "CUTM Botanical Garden",
    url: "https://maps.app.goo.gl/z8zWbZ2XJ5ADfJKH9",
    lat: 20.1764305,
    lng: 85.706061,
    images: [
      "https://lh3.googleusercontent.com/gps-cs-s/AG0ilSyNCCV5Vn9bdRtUn5bvDJ_KvXmaUhPg2Kw7v_m1yKjniNsokfzBvAozHZ3oQvEP83NLntUnmtMF9N7CnXHmXekYqoO5xaJuqkDzGOyxzRBJCGK7N2GIP-spFax1URzU-w=w86-h152-k-no",
      "https://lh3.googleusercontent.com/gps-cs-s/AG0ilSw2_InW_begXounamZKxriu8rn9l0mDvd7Qz0kqukFTbc0CGg9CPzWSAtsXtA23Qz2QdDTgcHNxHTsx5Z48NLIC_FvWSxLUuSbveb7afwGbOp8r4xEGUhhiaIlLPVB_K0pxp0HSARLqZ0M=w408-h723-k-no",
    ],
  },
  {
    name: "CUTM Butterfly Garden",
    url: "https://maps.app.goo.gl/co3dyGJxNprRRsWV7",
    lat: 20.1770265,
    lng: 85.707444,
    images: [
      "https://lh3.googleusercontent.com/gps-cs-s/AG0ilSw2_InW_begXounamZKxriu8rn9l0mDvd7Qz0kqukFTbc0CGg9CPzWSAtsXtA23Qz2QdDTgcHNxHTsx5Z48NLIC_FvWSxLUuSbveb7afwGbOp8r4xEGUhhiaIlLPVB_K0pxp0HSARLqZ0M=w224-h397-k-no",
      "https://lh3.googleusercontent.com/gps-cs-s/AG0ilSyMgmSHPhYnpri411dn6uQQ4uTJstpXtb7qjpDRheGoAWluROMgmb8Z5AaDBCpHn7dyPsrXX5qCNfTSvjZbmLI0BDnSEBMfNJkRcaWP7gGIAnbcekNGsd0gtDqBSN-4386Uv7GZ=w408-h306-k-no",
    ],
  },
  {
    name: "CUTM Cricket Field",
    url: "https://maps.app.goo.gl/vZMnw9j3Y8q8x6co7",
    lat: 20.1739,
    lng: 85.7069,
    images: [
      "https://lh3.googleusercontent.com/gps-cs-s/AG0ilSyYNkxx41Oek2u54zyxp-0ybZD7eiQLJgFBhEsgTz4yze-P6l7WxrH2wwrBTkTMahtiKy4mNUQcqtwscBsyQfW8tFZSVHyKCiYgVVF4UiOM8BefnOPQIz9PqjPl_yjiDlAoMuxg=w530-h240-k-no",
    ],
  },
  {
    name: "CUTM Transformer Lab",
    url: "https://maps.app.goo.gl/EXKWYNtYcTcnaUc38",
    lat: 20.173264,
    lng: 85.707436,
    images: [
      "https://lh3.googleusercontent.com/gps-cs-s/AG0ilSziDm0Yl30IjbCF4EnlTYEks0sXQzY5d3pcnmB_V7usdj_MZ6gqtk4oykLfJg_I1SXHow_5FPE6w75xBQp7wdLJUiVJEoGR1JX79KNmiy54viXhNA1eCwNqSdWEVdEc2TRnQJY=w114-h86-k-no",
    ],
  },
  {
    name: "CUTM Marine Studies",
    url: "https://maps.app.goo.gl/TwjuGJ4txAJKxA2A9",
    lat: 20.1732637,
    lng: 85.7074362,
    images: [
      "https://lh3.googleusercontent.com/gps-cs-s/AG0ilSxSjDcqNe_BDrXYt6pwIpd4wFrZIKqkMa7Z3ocjeuKPssWnI8BlyXsoE4ZPIx4-x6PEeBss4uBoNlsUU75TDuDaMXFaZpWphGvEHTMIivbHBfELBMgzySmmCODUf8yiNkqyvXgT=w426-h240-k-no",
    ],
  },
  {
    name: "CUTM Skyrider",
    url: "https://maps.app.goo.gl/KKPopDaeg7ESc1bb8",
    lat: 20.1742,
    lng: 85.7068,
    images: [
      // if you have Skyrider images add them here
    ],
  },
];

export default function App() {
  const [selected, setSelected] = useState("");
  const [filter, setFilter] = useState("");
  const [theme, setTheme] = useState("day"); // 'day' or 'night'
  const mapRef = useRef(null);    // DOM node for the Leaflet map
  const leafletMapRef = useRef(null); // store the L.map instance
  const markerRef = useRef(null);

  // Filtered list
  const filtered = LOCATIONS.filter((l) =>
    l.name.toLowerCase().includes(filter.toLowerCase())
  );

  const selectLocation = (locName) => {
    setSelected(locName);
    // update leaflet marker & zoom
    const loc = LOCATIONS.find((x) => x.name === locName);
    if (!loc) return;
    // wait for L (leaflet) to be ready
    if (window.L && leafletMapRef.current) {
      // remove previous marker
      if (markerRef.current) {
        try { markerRef.current.remove(); } catch (e) {}
      }
      const latlng = [loc.lat, loc.lng];
      markerRef.current = window.L.marker(latlng).addTo(leafletMapRef.current);
      leafletMapRef.current.setView(latlng, 18, { animate: true });
    }
  };

  // init / cleanup Leaflet map
  useEffect(() => {
    // set CSS variables for theme
    document.documentElement.style.setProperty(
      "--bg-overlay",
      theme === "day" ? "rgba(255,255,255,0.15)" : "rgba(0,0,0,0.6)"
    );
    document.documentElement.style.setProperty(
      "--accent",
      theme === "day" ? "#00c853" : "#00e5ff"
    );

    // Initialize Leaflet map if L exists and not already initialized
    if (window.L && !leafletMapRef.current && mapRef.current) {
      const L = window.L;
      leafletMapRef.current = L.map(mapRef.current, {
        center: [20.17475, 85.70646],
        zoom: 15,
        zoomControl: true,
        attributionControl: true,
      });

      // OSM tile layer
      L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
        maxZoom: 19,
        attribution: '© OpenStreetMap contributors'
      }).addTo(leafletMapRef.current);
    }

    return () => {
      // don't destroy on unmount (keeps state while dev live reloads)
    };
  }, [theme]);

  // When user selects via radios, call selectLocation
  useEffect(() => {
    if (selected) selectLocation(selected);
  }, [selected]);

  const selectedObj = LOCATIONS.find((l) => l.name === selected) || null;

  // Directions url builder (opens Google Maps directions — will use lat,lng)
  const directionsUrl = (loc) => {
    if (!loc) return "#";
    return `https://www.google.com/maps/dir/?api=1&destination=${loc.lat},${loc.lng}`;
  };

  return (
    <div className={`app-root ${theme === "night" ? "theme-night" : "theme-day"}`}>
      {/* corner logo */}
      <img
        className="logo"
        src="https://images.shiksha.com/mediadata/images/1615456868phptXMCcT.jpeg"
        alt="Centurion University logo"
      />

      <header className="top-header">
        <div>
          <h1>🎓 Centurion University — Smart QR Map</h1>
          <p className="sub">Select a campus location to generate QR → scan or click to open maps</p>
        </div>

        <div className="controls">
          <label className="searchBox">
            <input
              placeholder="Search locations (e.g., garden, cricket)"
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
            />
          </label>

          <div className="themeToggle">
            <label>
              <input
                type="checkbox"
                checked={theme === "night"}
                onChange={(e) => setTheme(e.target.checked ? "night" : "day")}
              />{" "}
              Night mode
            </label>
          </div>
        </div>
      </header>

      <main className="mainGrid">
        <section className="left">
          <h2>Choose a location</h2>
          <div className="radioList">
            {filtered.map((loc) => (
              <label key={loc.name} className={`radioItem ${selected === loc.name ? "active" : ""}`}>
                <input
                  type="radio"
                  name="loc"
                  value={loc.name}
                  checked={selected === loc.name}
                  onChange={(e) => setSelected(e.target.value)}
                />
                <span className="locName">{loc.name}</span>
              </label>
            ))}
            {filtered.length === 0 && <p className="noResults">No locations match.</p>}
          </div>
        </section>

        <section className="center">
          <div className="qrCard">
            {!selectedObj ? (
              <div className="emptyHint">
                <p>Select a location to generate QR and preview.</p>
              </div>
            ) : (
              <>
                <h3>{selectedObj.name}</h3>

                <div className="qrRow">
                  <div className="qrWrapper">
                    <div className="qrAnimated">
                      <QRCodeCanvas value={selectedObj.url} size={200} />
                    </div>
                    <a className="btnOpen" href={selectedObj.url} target="_blank" rel="noopener noreferrer">
                      Open Maps Link
                    </a>

                    <a className="btnDirections" href={directionsUrl(selectedObj)} target="_blank" rel="noopener noreferrer">
                      Get Directions (Google)
                    </a>
                  </div>

                  <div className="gallery">
                    {selectedObj.images && selectedObj.images.length > 0 ? (
                      selectedObj.images.map((img, i) => (
                        <img key={i} src={img} alt={`${selectedObj.name} ${i+1}`} />
                      ))
                    ) : (
                      <div className="noImage">No images available</div>
                    )}
                  </div>
                </div>

              </>
            )}
          </div>
        </section>

        
      </main>

      <footer className="footer">
        <div>© 2025 Centurion Smart Campus Navigation</div>
      </footer>
    </div>
  );
}
