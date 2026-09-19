#!/usr/bin/env node

const apiKey = process.env.POSTHOG_PERSONAL_API_KEY;
const projectId = process.env.POSTHOG_PROJECT_ID || '93989';
const maxAgeHours = Number(process.env.ANALYTICS_MAX_AGE_HOURS || 36);

if (!apiKey) {
  console.error('POSTHOG_PERSONAL_API_KEY is required.');
  process.exit(2);
}

const response = await fetch(`https://eu.posthog.com/api/projects/${projectId}/query/`, {
  method: 'POST',
  headers: {
    Authorization: `Bearer ${apiKey}`,
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    query: {
      kind: 'HogQLQuery',
      query: "SELECT max(timestamp) FROM events WHERE event = '$pageview' AND properties.$host = 'www.osteoalsen.de'",
    },
  }),
});

if (!response.ok) {
  console.error(`PostHog health query failed (${response.status}).`);
  process.exit(2);
}

const payload = await response.json();
const lastEvent = payload.results?.[0]?.[0];
if (!lastEvent) {
  console.error('No production pageview found in PostHog.');
  process.exit(1);
}

const ageHours = (Date.now() - new Date(lastEvent).getTime()) / 3_600_000;
console.log(`Last production pageview: ${lastEvent} (${ageHours.toFixed(1)} hours ago)`);
if (!Number.isFinite(ageHours) || ageHours > maxAgeHours) {
  console.error(`Analytics is stale; expected a pageview within ${maxAgeHours} hours.`);
  process.exit(1);
}
