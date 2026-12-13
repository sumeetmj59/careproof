# CareProof

**Proof the care actually arrived.**

CareProof uses the Telstra network to check that NDIS and aged care workers really visited, stayed with and travelled to the people they are paid to support, before a claim is paid.

🏆 **First prize, Telstra IoT Fest 2026** (Melbourne, 3 December 2026), team *Trust Issues*, built by Sumeet M Jogdanker.

**Live demo:** https://careproof-coral.vercel.app

![CareProof catching a fake GPS clock-in](assets/screenshots/fake-gps-caught.jpg)

---

## The problem

Australia's National Disability Insurance Scheme (NDIS) pays out about **$51.5 billion a year**. The NDIS Minister has said around **8%** of that is lost to fraud and error, which is roughly **$4.1 billion a year**.

A big part of it is care that is paid for but never fully delivered:

- **Workers who never turn up**, but clock in from home with a GPS spoofing app.
- **Workers who clock in, then leave**, and come back to clock out.
- **Invented kilometres** between clients, for trips that never happened.

This is not only about money. When a carer doesn't arrive, a person living with disability can go without food, medication or help, and many cannot complain. From 1 December 2026, the NDIA can ask for evidence before it pays a claim, so there is now a clear moment where proof matters.

## Why today's tools can't solve it

Rostering apps such as ShiftCare take the worker's location from the **phone's own GPS**, usually once at clock-in, within about 1 km. GPS comes from the phone, so a spoofing app can fake it in a few taps. The claim is paid first and fraud, if it is ever found, is found later.

## The idea

Take the location from the **Telstra network** instead of the phone. The network knows where a SIM is connected, and an app on the phone cannot change that.

> An app can fake GPS. It can't fake the Telstra network.

CareProof combines three layers of proof:

| Layer | What it proves | How |
|---|---|---|
| **Network** | The worker is **near** the home (about 1 km) | Telstra Location Verification on the worker's SIM |
| **Home hub** | The worker is **inside** the home (about 10 m) | A small Bluetooth and 4G box in the home, on a Telstra IoT SIM |
| **AI agent** | The worker **stayed** for the shift | Random re-checks all shift, plus outage and connectivity checks so honest workers are never blamed for bad signal |

## How it works

```mermaid
flowchart LR
    A[Shift starts in rostering app] --> B[Location Verification:<br/>is the worker's SIM at the home?]
    B --> C[Home hub hears the worker's phone<br/>over Bluetooth, about 10 m]
    C --> D[AI agent re-checks at random<br/>all shift]
    D -->|check fails| E{Why?}
    E -->|Telstra outage in the suburb| F[Network Availability:<br/>worker protected, not punished]
    E -->|phone or hub dropped off| G[Loss of Connectivity:<br/>flag, check for outage first]
    E -->|worker elsewhere| H[Location Retrieval:<br/>where is the SIM now?]
    D --> I[Travel between clients:<br/>Location Retrieval tracks the real route]
    F --> J[Clock-out: decision]
    G --> J
    H --> J
    I --> J
    J --> K[Paid / Held / Protected<br/>with a plain English evidence pack]
```

The key rule: **one failed signal never holds a claim.** The agent always calls a second source before anything is flagged, which is how it tells a worker who left apart from a network outage.

Full explanation: [docs/how-it-works.md](docs/how-it-works.md)

## Telstra APIs used

All four Telstra IoT Fest network APIs are used, each for a different job:

| API | Question it answers | When CareProof calls it |
|---|---|---|
| **Location Verification** | "Is this SIM within 1 km of the client's home?" (TRUE / FALSE / PARTIAL) | Clock-in, then random checks during the shift |
| **Location Retrieval** | "Where is this SIM right now?" | Only after a failed check, and for travel claims |
| **Network Availability** | "Is there a Telstra outage in this suburb?" | When a check fails, so the worker isn't blamed |
| **IoT Loss of Connectivity** | "Tell me when this SIM drops off the network" | Always on, for the worker's phone and the home hub |

Verification is a yes or no question, so honest workers are **verified, not tracked**. CareProof only asks *where* someone is once a check has already failed.

Request and response examples: [docs/telstra-apis.md](docs/telstra-apis.md)

## The demo app

The app is what a provider's care coordinator sees. It runs a simulated morning of 13 shifts in Melbourne's west and shows each kind of case:

| Worker | What happens | Outcome |
|---|---|---|
| Priya Nair | Press **Fake GPS**: phone says she's at the home, network says 2.5 km away | Flagged live |
| Jake Turner | Clocked in fine, hub lost his phone at 10:02, network found him at Sunshine Plaza | Claim held |
| Sam Kelly | App says Yarraville, network says Altona North | Claim held |
| Noah Lee | Near the home, but the hub never heard his phone | Claim held |
| Tom Reid | Claimed 38 km of travel, the network saw 12.4 km | Travel claim reviewed |
| Mia Duong | SIM moved to a new handset 2 hours before the shift | Reviewed |
| Lina | Checks failed during a Telstra outage in Footscray | **Protected, not punished** |

Every held claim gets an **evidence pack**: a plain English report for a person at the NDIA, plus the same evidence as JSON for their systems.

![Evidence report](assets/screenshots/evidence-report.jpg)

**Honest note:** the Telstra sandbox has no real SIMs, so the workers are simulated. Every check uses the **real Telstra sandbox request and response formats**. In a pilot, the same calls would run against real SIMs.

Click-by-click walkthrough: [docs/demo-walkthrough.md](docs/demo-walkthrough.md)

## Cost and impact

| Per home, per month | Cost |
|---|---|
| Telstra IoT Data SIM (5 MB), published price | $4.95 |
| Home hub (Minew MG6, $180.88, bought once, spread over 3 years) | $5.02 |
| Telstra API calls (60 a month at 10c, **our estimate**) | $6.00 |
| **Total** | **$15.97** |

At 300,000 homes that is about **$57M a year**. If CareProof stops just **10%** of the $4.1B lost each year, it saves about **$412M a year**, around 7 times its cost. It pays for itself at **1.4%**.

Full model and assumptions: [docs/cost-and-impact.md](docs/cost-and-impact.md)

## Run it yourself

No build step and no API keys are needed.

```bash
git clone https://github.com/sumeetmj59/careproof.git
cd careproof/app
python3 -m http.server 8000
```

Then open http://localhost:8000. The simulated shifts play out over the first 35 seconds. Press **Shift+R** to restart the simulation.

## What's in this repo

```
careproof/
├── app/
│   ├── index.html        The CareProof app (single file: UI, simulation, map)
│   └── report.js         The plain English evidence report
├── pitch/
│   ├── CareProof-pitch-deck.pptx   The winning pitch deck
│   ├── CareProof-pitch-deck.pdf    Same deck as PDF
│   └── CareProof-pitch-script.pdf  The 7 minute pitch script
├── docs/
│   ├── how-it-works.md
│   ├── telstra-apis.md
│   ├── cost-and-impact.md
│   ├── demo-walkthrough.md
│   ├── faq.md
│   └── limitations-and-roadmap.md
└── assets/               Screenshots and deck overview
```

## Limitations

Being clear about what this is and isn't:

- It is a **working prototype on simulated data**, not a production system.
- API prices are **estimates**: Telstra hasn't published them.
- The home hub proves the **phone** is inside, not the person. Random checks reduce this gap, and a participant wearable is the next step.
- iPhone background Bluetooth detection needs real-world testing in a pilot.

More detail: [docs/limitations-and-roadmap.md](docs/limitations-and-roadmap.md)

## Credits

Built solo by **Sumeet M Jogdanker** for Telstra IoT Fest 2026, run by Telstra with Cisco and hosted at muru-D, Melbourne.

Map tiles © Esri, HERE, Garmin and OpenStreetMap contributors, via Leaflet.

© 2026 Sumeet M Jogdanker. All rights reserved. See [LICENSE](LICENSE).
