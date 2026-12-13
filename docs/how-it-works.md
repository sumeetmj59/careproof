# How CareProof works

This page explains CareProof from start to finish, in plain English.

## The people involved

| Who | Role |
|---|---|
| **Participant** | A person living with disability, or an older Australian, who receives care at home |
| **Support worker** | Visits the participant's home and is paid per shift |
| **Provider** | The care company that employs the workers and claims from the NDIS |
| **Care coordinator** | Works for the provider and uses the CareProof app |
| **NDIA** | The agency that runs the NDIS and pays the claims |

## One shift, step by step

### 1. Clock in: is the worker near the home?

The worker starts the shift in their usual rostering app (for example ShiftCare). That triggers CareProof, which asks Telstra's **Location Verification** API:

> "Is this worker's SIM within 1 km of the participant's home?"

Telstra answers **TRUE**, **FALSE** or **PARTIAL**. This comes from the network, not the phone, so a GPS spoofing app can't change it.

### 2. Home hub: is the worker inside?

1 km isn't enough on its own. A worker could be in a café down the street. So each home has a small **home hub**: an off-the-shelf Bluetooth and 4G gateway (for example the Minew MG6) on a Telstra IoT SIM.

- The hub sends out a Bluetooth code that **changes every few minutes**.
- The worker's phone listens for it. Bluetooth only reaches about **10 metres** through walls.
- If the phone hears the right code for that home, the worker is inside.
- Because the code keeps changing, a recording of an old signal doesn't work.

The Bluetooth matching is CareProof's own logic, not a Telstra API. The hub's connection runs on a Telstra IoT SIM.

### 3. During the shift: did the worker stay?

The CareProof agent re-checks **at random**, all shift, so the worker can't predict when the next check is coming. A typical two-hour visit gets about three Location Verification checks.

If a check fails, the agent doesn't jump to a conclusion. It calls a second source first:

| Second check | What it tells us | Result |
|---|---|---|
| **Network Availability** | Is there a Telstra outage in this suburb right now? | If yes, the worker is **protected, not punished** |
| **IoT Loss of Connectivity** | Did the phone or hub just drop off the network? | Flag it, but only after ruling out an outage |
| **Location Retrieval** | Where is the SIM actually? | Evidence of where the worker went |

**Rule: one failed signal never holds a claim.** Two signals have to agree.

### 4. Travel between clients

When a worker claims kilometres between clients, CareProof uses **Location Retrieval** along the route and compares the real distance with the claimed distance. For example: 38 km claimed, 12.4 km seen by the network.

### 5. Clock out: the decision

At the end of the shift each claim gets one of three outcomes:

| Outcome | Meaning |
|---|---|
| **Paid** | All checks agree. The claim goes through normally. |
| **Held** | Two or more signals show the worker wasn't there. The claim is held before payment, with an evidence pack. |
| **Protected** | Checks failed, but a Telstra outage explains it. The worker is not penalised. |

## The evidence pack

Every held claim gets an evidence pack with:

- **What happened**, in one plain English paragraph.
- **Every check, in order**, with the time, what happened and how we know (TRUE in green, FALSE in red).
- **The Telstra network check**: the question asked, the answer, and why it can't be faked.
- **A machine-readable JSON version** for the NDIA's systems.

The coordinator can send the pack to the NDIA, or save it as a PDF.

## Privacy by design

- **Verification comes first.** It only returns yes or no, so CareProof never learns where an honest worker is.
- **Retrieval is used only when needed**: after a failed check, or to confirm a travel claim.
- Checks only run **during paid shifts**, on a work number, with consent.

> Honest workers are verified, not tracked.

## Where the AI fits

Today the agent is **rules-based**: it decides which API to call next and combines the answers using clear rules. That's deliberate, because every decision has to be explainable to the NDIA and to the worker.

The next step is a **risk model** that learns which patterns of signals usually mean fraud, so checks can focus on higher-risk shifts.

## System view

```mermaid
flowchart TB
    subgraph Home
        HUB[Home hub<br/>Bluetooth + Telstra IoT SIM]
    end
    subgraph Worker
        PHONE[Worker's phone<br/>rostering app + Telstra SIM]
    end
    ROSTER[Rostering app<br/>e.g. ShiftCare] -->|shift start / end webhook| AGENT
    PHONE -->|heard hub code| AGENT
    HUB -->|status over 4G| AGENT
    AGENT[CareProof agent] -->|Location Verification| TELSTRA[(Telstra network APIs)]
    AGENT -->|Location Retrieval| TELSTRA
    AGENT -->|Network Availability| TELSTRA
    TELSTRA -->|Loss of Connectivity push| AGENT
    AGENT --> APP[Coordinator app<br/>Paid / Held / Protected]
    APP -->|evidence pack| NDIA[NDIA]
```
