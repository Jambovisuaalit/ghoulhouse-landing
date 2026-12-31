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

## Local multi-session test

From sync/ after npm ci, run OS_ROOT=/path/to/ghoulhouse-os-v1 bash isolated.sh
with the matching OS branch, Node 24, OpenSSL and PostgreSQL initdb and pg_ctl
on PATH as a non-root user. Requires free loopback port 55439. The script starts
a temporary cluster and stops it on exit. No deployed connection strings are needed.

The test runs both migration histories with simulated Supabase auth, cron, vault
and HTTP services, a reconstructed initial leads table and local TLS certificates.
It checks 40 submissions for 20 UUIDs, eight concurrent replays of one UUID,
eight workers, 20 accepted simulated notification requests and full-row rollback
checks on two synthetic baselines. It does not certify hosted infrastructure,
historical production data or actual email delivery.

## Hosted worker

The production Vercel cron invokes /api/internal/lead-sync once per minute.
It requires CRON_SECRET. Without LANDING_SYNC_ENABLED=true it only checks
both connections and grants. Run from the repository root for Supavisor URLs.
The public CA in sync/supabase-ca.crt comes from
https://supabase-downloads.s3-ap-southeast-1.amazonaws.com/prod/ssl/prod-ca-2021.crt
and expires April 26, 2031. Review the official root before rotating it.
Check the lead-sync runtime logs for errors and alerts. To pause delivery,
remove the enable flag and redeploy. Keep the queue to retain pending leads.
