# FAQ

**Is this real, or a mock-up?**
It's a working prototype on simulated workers. Every Telstra check uses the real Telstra sandbox request and response formats. The sandbox has no real SIMs, so in a pilot the same calls would run against real SIMs.

**Why can't a provider just build this with GPS?**
GPS comes from the phone, so a spoofing app can fake it. Only Telstra can locate a SIM on its own network, and the phone can't change that.

**Isn't this surveillance?**
CareProof asks a yes or no question first ("is the worker at the home?"), so it never learns where an honest worker is. It only asks *where* after a failed check or for a travel claim. Checks only run during paid shifts, on a work number, with consent. And the outage check exists to **protect** workers.

**What if the phone is switched off or loses signal?**
The network can't find it, and that is a signal in itself. Loss of Connectivity flags it, then Network Availability checks for an outage nearby. If there's an outage, the worker is protected. If not, the claim goes to review. One failed signal never holds a claim on its own.

**What about outings, like shopping with the participant?**
The roster sets the outing location and CareProof checks against that. The next step is a participant wearable that shows the worker and participant are together anywhere.

**What if the worker is on Optus or Vodafone?**
The pilot uses Telstra workers. The same CAMARA standard APIs are reaching other networks through Aduna as they join.

**Who pays?**
The NDIA, about $57M a year at national scale, to save up to about $412M a year at 10%. Providers plug it into their rostering app. Telstra earns the SIM and API revenue. Participants pay nothing.

**Does Telstra make the home hub?**
No. The hub is an off-the-shelf Bluetooth and 4G gateway, such as the Minew MG6. Telstra supplies the IoT SIM inside it. Our proposal is that Telstra could supply the hub and SIM together as one bundle.

**Does the hub prove the worker is there?**
It proves the worker's **phone** is inside the home. Random checks during the shift reduce that gap, and a participant wearable is the next step.

**Would CareProof have saved Ann Marie Smith?**
Not on its own. Her carer was present but neglectful. But nobody checks that funded care really happens, and CareProof is that check, starting with whether the worker is there at all.

**What does an API call cost?**
Telstra hasn't published prices, so 10 cents a call is our estimate. If the real price is lower, the cost goes down.
