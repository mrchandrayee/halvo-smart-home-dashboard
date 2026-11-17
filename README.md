# Halvo — Smart Home Control Dashboard

[![Live Demo](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-blue?style=for-the-badge&logo=github)](https://mrchandrayee.github.io/halvo-smart-home-dashboard/)
[![HTML](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org) [![CSS](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org) [![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org)
[![License: MIT](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](./LICENSE)

A responsive, standalone frontend reconstruction of the uploaded 5.33-second screen recording (720 × 1280, 30 fps).

## Run locally
1. Extract `halvo-smart-home-dashboard.zip`.
2. Open `index.html` in Chrome, Safari or Firefox.
3. No npm install, build step, API key or backend is required.

Optional local server:
```bash
python3 -m http.server 8000
```
Then open `http://localhost:8000`.

## UI represented from the recording

**Brand / home:** Halvo · Latch House. Main heading “Good evening, Amara”. Wednesday 4 November · 19:42.

**Overview**
- Household status: 2 of 3 home, 9 devices on, 148 kW now, every door locked.
- Home note: heating holds 21.5° until 22:30, then eases to 17°; dishwasher finishes at 20:20; roof covered 74% of today.
- Scenes: Slow morning, Deep focus, Film night, Dinner party, Away and Lights out.
- Metrics: Drawing now 1,420 W; Used today 15.1 kWh; Solar today 11.3 kWh; Humidity 44%.
- Five room cards and a climate/thermostat widget.

**Rooms**
- Living room, Kitchen, Media room, Studio and Garden lounge.
- Room photo, lights, lamp brightness and color options.
- Climate readings for humidity, CO₂ and PM2.5.
- Energy today card.

**Climate**
- Thermostat, Heating plan and Air quality tabs.
- Whole-house thermostat, target temperature controls, Heat/Eco/Cool/Auto modes, fan speed, Away toggle and room setpoints.

**Other navigation sections**
- Devices, Energy, Security, Automations, Music, Family and Settings.

## Interactions
- Sidebar navigation and mobile sidebar.
- Room selection, room tabs and room cards.
- Activate scenes; switch room lights and devices.
- Adjust thermostat temperature in 0.5° increments.
- Heat/Eco/Cool/Auto mode, fan speed and climate power.
- Heating plan / air quality tabs.
- Energy chart, device actions and security lock state demo.
- Add device, automation and household invitation dialogs.
- Search rooms and sections, light/dark theme, save settings.

## Visible source excerpt

The recording contains a readable 16-line TypeScript/GSAP transition excerpt in a small `src/App.tsx` code panel. The best-effort transcription is included at `src/App.tsx`. It shows the side panel retaining its wide box while its clip edge travels, the main page and handle gliding with the edge, arrow rotation, elements following vertically, and staggered label fade-in. The visible code references `gsap`, `clip`, `left`, `RAIL_D`, `m.on`, `m.main`, `m.handle`, and `m.tops`. Helper implementations and the rest of the original app are not visible, so this is an excerpt, not the complete original source.

The runnable dashboard uses self-contained HTML/CSS/JavaScript and CSS transitions; it does not require GSAP.

## Data / integration note
All room readings, energy values, device states, names, automations and household details are sample/demo values matching the visible UI. Controls update the local interface only. No real smart-home hub, thermostat, lights, locks, sensors, cloud API or IoT devices are connected. Room photos load from Unsplash and require an internet connection; the UI itself runs locally.

## 👨‍💻 Author

**mrchandrayee** · [GitHub](https://github.com/mrchandrayee)

## 📄 License

[MIT License](./LICENSE)
