# Telstra APIs in CareProof

CareProof uses the four network APIs from Telstra IoT Fest 2026. The examples below follow the **Telstra sandbox request and response formats** used to build the demo. The sandbox returns test responses and has no real SIMs, so the demo replays these formats on simulated workers.

> Never put a Client ID, Client Secret or access token in code, screenshots or documents. Sandbox tokens expire after 60 minutes.

## At a glance

| API | Question | Returns | Used for |
|---|---|---|---|
| Location Verification | Is this SIM inside this area? | TRUE / FALSE / PARTIAL | Clock-in and random checks |
| Location Retrieval | Where is this SIM? | An area (circle) on the map | After a failed check, and travel claims |
| Network Availability | Is there an outage here? | Past, current and planned outages for a suburb | Protecting workers from bad signal |
| IoT Loss of Connectivity | Tell me when this SIM drops off | Push notifications | Worker phones and home hubs |

### Verification vs Retrieval

- **Verification** is like asking "Are you at the client's house?" You only get yes or no.
- **Retrieval** is like asking "Where are you right now?" You get the actual area.

CareProof asks the yes or no question first and only asks *where* when a check has already failed. That keeps honest workers private.

---

## 1. Location Verification (CAMARA Location Verification)

`POST /location-verification/verify`

**Request**
```json
{
  "device": { "phoneNumber": "+61412345678" },
  "area": {
    "areaType": "CIRCLE",
    "center": { "latitude": -37.8136, "longitude": 144.9631 },
    "radius": 1000
  }
}
```

**Response**
```json
{
  "verificationResult": "FALSE",
  "lastLocationTime": "2026-11-27T00:25:55.296Z"
}
```

- The radius must be at least 1,000 metres and the centre must be in Australia.
- **In CareProof:** TRUE means verified (green), PARTIAL means borderline (yellow), FALSE starts the follow-up checks (red).

## 2. Location Retrieval (CAMARA Location Retrieval)

`POST /location-retrieval/retrieve`

**Request**
```json
{ "device": { "phoneNumber": "+61412345678" } }
```

**Response**
```json
{
  "lastLocationTime": "2026-11-27T00:41:06.296Z",
  "area": {
    "areaType": "CIRCLE",
    "center": { "latitude": -37.8136, "longitude": 144.9631 },
    "radius": 800
  }
}
```

- **In CareProof:** after a failed check, this shows where the worker actually went (for example Sunshine Plaza). For travel claims, CareProof samples the route and adds up the distance between points, using the radius as an error margin.

## 3. Network Availability

`GET /network-availability/v1/status?suburb=footscray&state=VIC&postcode=3011`

**Response (current outage)**
```json
{
  "status": 200,
  "current": [{
    "state": "VIC",
    "suburb": "footscray",
    "postcode": "3011",
    "start_timestamp": "2026-11-27 09:59:25 Australia/Melbourne",
    "end_timestamp": "2026-11-27 14:29:40 Australia/Melbourne",
    "root_cause": "Telstra Network (Hardware/Software/Config)",
    "description": "Customers may experience difficulties making and receiving calls or using data via their mobile service",
    "technology": "4G"
  }],
  "past": [], "near_future": [], "far_future": []
}
```

- **In CareProof:** a current outage means a failed check is **not the worker's fault**, so the shift is marked *Protected*. A planned outage can warn the coordinator before the shift.

## 4. IoT Loss of Connectivity

`POST /loss-of-connectivity/v0/subscriptions`

**Request**
```json
{
  "monitoringType": "LOSS_OF_CONNECTIVITY",
  "subscriptions": [{
    "msisdn": ["61412345678"],
    "notificationDestination": "https://example.com/notifications"
  }]
}
```

- Phone numbers here have **no plus sign**.
- Telstra **pushes** an event to `notificationDestination` when the SIM drops off the network. The sandbox doesn't send real push events, so the demo simulates them in the same format.
- **In CareProof:** subscribe the worker's phone at shift start and remove the subscription at shift end. The home hub's SIM stays subscribed, so an unplugged hub is noticed straight away.

---

## How many calls per visit

| API | Calls per 2 hour visit | Calls per month (12 visits) |
|---|---|---|
| Location Verification | 3 | 36 |
| Location Retrieval | 1 | 12 |
| Network Availability | 1 | 12 |
| Loss of Connectivity | 0 (push alerts) | set up once |
| **Total** | **5** | **60** |

At an estimated 10 cents a call, that's about 50 cents to protect a $140 visit.

## Extra signal shown in the demo

One demo case (Mia Duong) shows a SIM moved to a new handset just before a shift. That uses the **SIM Swap** API, which was available in the sandbox but isn't one of the four hackathon APIs. It shows how further network signals can be added later.
