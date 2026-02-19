import { createContext, useContext, useState, useEffect } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

const SETTINGS_KEY = "zaverr_settings";

export const themes = {
  dark: {
    id: "dark",
    label: "Mörkt",
    background: "#0f0f1a",
    card: "#16162a",
    cardAccent: "#1e1b4b",
    text: "#ffffff",
    textMuted: "#888",
    textSubtle: "#777",
    accent: "#6366f1",
    accentLight: "#a5b4fc",
    accentMuted: "rgba(99,102,241,0.12)",
    border: "rgba(255,255,255,0.05)",
    borderAccent: "rgba(99,102,241,0.22)",
    tabBar: "#0f0f1a",
    tabBarBorder: "rgba(255,255,255,0.04)",
    placeholder: "#555",
    input: "#16162a",
    inputBorder: "rgba(255,255,255,0.07)",
  },
  light: {
    id: "light",
    label: "Ljust",
    background: "#f4f4f8",
    card: "#ffffff",
    cardAccent: "#ede9fe",
    text: "#1a1a2e",
    textMuted: "#777",
    textSubtle: "#999",
    accent: "#6366f1",
    accentLight: "#4f46e5",
    accentMuted: "rgba(99,102,241,0.1)",
    border: "rgba(0,0,0,0.15)",
    borderAccent: "rgba(99,102,241,0.25)",
    tabBar: "#ffffff",
    tabBarBorder: "rgba(0,0,0,0.08)",
    placeholder: "#aaa",
    input: "#f0f0f5",
    inputBorder: "rgba(0,0,0,0.08)",
  },
  nature: {
    id: "nature",
    label: "Natur",
    background: "#1a2315",
    card: "#243020",
    cardAccent: "#2d3d26",
    text: "#e8f0e0",
    textMuted: "#8a9e80",
    textSubtle: "#7a8e70",
    accent: "#6aad50",
    accentLight: "#9dd688",
    accentMuted: "rgba(106,173,80,0.15)",
    border: "rgba(255,255,255,0.06)",
    borderAccent: "rgba(106,173,80,0.25)",
    tabBar: "#1a2315",
    tabBarBorder: "rgba(255,255,255,0.05)",
    placeholder: "#4a5e40",
    input: "#243020",
    inputBorder: "rgba(255,255,255,0.08)",
  },
  beige: {
    id: "beige",
    label: "Beige",
    background: "#f5f0e8",
    card: "#fdf8f0",
    cardAccent: "#ede4d3",
    text: "#2c2416",
    textMuted: "#8a7a65",
    textSubtle: "#a08c75",
    accent: "#a07850",
    accentLight: "#7a5c38",
    accentMuted: "rgba(160,120,80,0.12)",
    border: "rgba(0,0,0,0.07)",
    borderAccent: "rgba(160,120,80,0.25)",
    tabBar: "#fdf8f0",
    tabBarBorder: "rgba(0,0,0,0.06)",
    placeholder: "#b8a898",
    input: "#f0e8da",
    inputBorder: "rgba(0,0,0,0.08)",
  },
};

export const t = {
  home: "Sparat",
  active: "Pågående ",
  howTo: "Hjälp",
  settings: "Inställningar",
  saved: "Du har sparat",
  sofar: "hittills. Bra jobbat! 🎉",
  hideItems: "Dölj varor",
  showItems: "Visa varor",
  savedPurchases: "Avstådda köp",
  addItem: "Lägg till vara",
  addBtn: "+ Lägg till",
  noActive: "Inga aktiva varor",
  noActiveSub: "Lägg till en vara du funderar på att köpa",
  removeItem: "Ta bort vara",
  removeConfirm: "Vill du ta bort",
  removeFromActive: "från pågående?",
  cancel: "Avbryt",
  remove: "Ta bort",
  willSave: "har du sparat",
  willSavePrefix: "Om",
  productName: "Produktnamn *",
  brandStore: "Märke / Butik",
  price: "Pris (SEK) *",
  fillIn: "Fyll i uppgifterna för varan du funderar på att köpa.",
  addImage: "Lägg till bild",
  photoOrGallery: "Foto eller galleri",
  removeImage: "Ta bort bild",
  zaveBtn: "ZAVE",
  chooseImage: "Välj bild",
  takePhoto: "Ta foto",
  chooseFromGallery: "Välj från galleriet",
  cameraPermission: "Appen behöver tillgång till kameran.",
  galleryPermission: "Appen behöver tillgång till ditt galleri.",
  permissionRequired: "Behörighet krävs",
  howItWorks: "Hur fungerar Zaverr?",
  howSubtitle: "Vi gör det roligt att inte shoppa!",
  step1title: "Lägg till en vara",
  step1desc: "Hitta en vara du funderar på att köpa klicka på 'Lägg till'.",
  step2title: "Fyll i uppgifterna",
  step2desc: "Fyll i produktnamn, märke och pris i formuläret.",
  step3title: "Vänta 24 timmar",
  step3desc: "En nedräkning startar. Under denna tid kan du reflektera ordentligt — vill du verkligen ha varan?",
  step4title: "Se dina besparingar",
  step4desc: "Om du håller dig stark läggs priset automatiskt till i dina totala besparingar på startsidan.",
  didYouKnow: "Visste du att...",
  factText: "Om du avstår från ett köp i veckan värt 600 kronor så sparar du 1 800 kr i månaden. Det är nästan 30 000 kronor om året!",
  settingsTitle: "Inställningar",
  theme: "Tema",
};

const SettingsContext = createContext();

export function SettingsProvider({ children }) {
  const [themeId, setThemeId] = useState("dark");
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    AsyncStorage.getItem(SETTINGS_KEY).then((val) => {
      if (val) {
        const s = JSON.parse(val);
        if (s.themeId) setThemeId(s.themeId);
      }
      setLoaded(true);
    });
  }, []);

  useEffect(() => {
    if (!loaded) return;
    AsyncStorage.setItem(SETTINGS_KEY, JSON.stringify({ themeId }));
  }, [themeId, loaded]);

  const theme = themes[themeId];

  return (
    <SettingsContext.Provider value={{ theme, themeId, setThemeId, t }}>
      {children}
    </SettingsContext.Provider>
  );
}

export const useSettings = () => useContext(SettingsContext);