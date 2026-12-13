# Demo walkthrough

About 75 seconds, click by click. Open https://careproof-coral.vercel.app, or run the app locally (see the main README).

The simulated morning plays out over the **first 35 seconds** after the page loads. Refresh, or press **Shift+R**, to start again.

## 1. Home

![Home](../assets/screenshots/home.jpg)

This is the care coordinator's view at Westside Care Co., a fictional NDIS provider. It shows:

- the claims that need a decision
- the money held **before** it's paid
- shifts on the map
- live counts of verified shifts, Telstra checks and outages

## 2. Live map

Click **Live map** in the left menu.

![Live map](../assets/screenshots/live-map.jpg)

- **Green** is verified, **red** is held.
- The **blue circle** is a Telstra outage in Footscray. Lina's checks failed inside it, so she is *protected, not punished*.

## 3. Catch a fake GPS live

In the list on the right, click **Priya Nair**, then click **Fake GPS**.

![Fake GPS caught](../assets/screenshots/fake-gps-caught.jpg)

Her phone still says she's at the client's home, but the Telstra network says her SIM is 2.5 km away. Location Verification returns **FALSE**, and the agent flags it straight away.

Other buttons let you try **Drive away** and the other cases.

## 4. Jake's case and the Telstra API response

Close Priya and click **Jake Turner**. He clocked in fine at 9:30. At 10:02 the hub lost his phone. The agent asked the network twice: 1.1 km away, then Sunshine Plaza.

Scroll down and open **Telstra API response** to see the Location Verification call: his number, a 1 km circle around the client's home, and the answer, FALSE.

![Telstra API response](../assets/screenshots/telstra-api-response.jpg)

## 5. Hold the claim and open the evidence

1. Click **Hold claim**.
2. Click **Evidence packs** in the left menu.
3. Click the top pack, then click **Open report**.

![Evidence report](../assets/screenshots/evidence-report.jpg)

This is what the NDIA receives: plain English for a person, and the same evidence as JSON for their systems. Click **Send to NDIA portal** to send it.

## Tips

- If a worker has no **Fake GPS** button, their shift hasn't started yet. Pick another green worker.
- **Save as PDF** on the report prints a clean copy.
