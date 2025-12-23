// ---------------------------------------------------
// constants.js — FULLY WORKING VERSION
// ---------------------------------------------------

console.log("%c constants.js LOADED ✓ ", "background: green; color: white");

export const INITIAL_CASH = 10000;
export const TICK_INTERVAL = 3000;

export const COMPANIES = [
  { symbol: "TECH", name: "TechNova Inc", sector: "Technology", basePrice: 150, volatility: 0.03 },
  { symbol: "FOOD", name: "FreshBite Corp", sector: "Food & Beverage", basePrice: 45, volatility: 0.02 },
  { symbol: "AUTO", name: "SpeedMotors", sector: "Automotive", basePrice: 220, volatility: 0.04 },
  { symbol: "ENRG", name: "GreenPower Co", sector: "Energy", basePrice: 85, volatility: 0.035 },
  { symbol: "HLTH", name: "MediCare Plus", sector: "Healthcare", basePrice: 180, volatility: 0.025 },
  { symbol: "GAME", name: "PixelPlay Studios", sector: "Gaming", basePrice: 95, volatility: 0.045 },
];

export const NEWS_EVENTS = [
  { company: "TECH", text: "TechNova launches revolutionary AI chip", impact: 0.08 },
  { company: "TECH", text: "TechNova faces production delays", impact: -0.06 },
  { company: "FOOD", text: "FreshBite expands to 500 new locations", impact: 0.05 },
  { company: "FOOD", text: "Food safety concerns hit FreshBite", impact: -0.07 },
  { company: "AUTO", text: "SpeedMotors unveils electric supercar", impact: 0.09 },
  { company: "AUTO", text: "SpeedMotors recalls 10,000 vehicles", impact: -0.08 },
  { company: "ENRG", text: "GreenPower wins $2B government contract", impact: 0.10 },
  { company: "ENRG", text: "GreenPower faces regulatory scrutiny", impact: -0.05 },
  { company: "HLTH", text: "MediCare breakthrough drug approved by FDA", impact: 0.12 },
  { company: "HLTH", text: "MediCare faces patent lawsuit", impact: -0.06 },
  { company: "GAME", text: "PixelPlay game breaks sales records", impact: 0.11 },
  { company: "GAME", text: "PixelPlay delays flagship title", impact: -0.09 },
];
