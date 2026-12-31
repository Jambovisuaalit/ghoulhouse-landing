# Landing dispatch candidate — NO-GO

Use Node 24, npm ci and OS_ROOT=/path/to/ghoulhouse-os-v1 node acceptance.mjs
from this directory with OS branch feat/landing-lead-sync-v1.
Tests use two disposable PGlite databases, the OS intake table definition,
stub dependencies, a reduced leads table and 5,239 synthetic baseline records.
They simulate worker loss and replay. Live TLS, concurrent sessions, full migration
history, notification delivery and production data are outside this harness.

Only in isolation after OS setup, apply outbox.sql as trusted owner.
Only new ghoulhouse.fi inserts enqueue. An enqueue failure rolls back the insert.
Review this availability tradeoff and retention of pending personal data before rollout.
Use dedicated logins with only landing_dispatch and landing_receiver membership
respectively. Provide LANDING_DISPATCH_URL and OS_RECEIVER_URL as secret
postgresql:// login URLs without query parameters and with trusted TLS certificates.
For an isolated scheduled run use LANDING_SYNC_ENABLED=true node worker.mjs
every minute. Monitor missed runs, nonzero exits and aggregate alerts. No schedule
is installed. Inspect persistent failures privately and restore connectivity or correct
configuration. Never discard pending rows. Retries continue with capped hourly delay.
Stop the scheduler to pause while retaining the queue. No customer messaging.
