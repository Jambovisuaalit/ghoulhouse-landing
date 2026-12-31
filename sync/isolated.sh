#!/usr/bin/env bash
# Run from sync/ with PostgreSQL tools on PATH and Node 24.
set -euo pipefail
export OS_ROOT="${OS_ROOT:-../../os-v1}"
export TEST_SOCKET="$(mktemp -d /tmp/lead-sync.XXXXXXXX)"
data="$TEST_SOCKET/data"
initdb -D "$data" -U postgres --auth-local=trust --auth-host=scram-sha-256 >/dev/null
openssl req -x509 -nodes -newkey rsa:2048 -keyout "$data/server.key" \
  -out "$data/server.crt" -subj /CN=localhost -addext subjectAltName=IP:127.0.0.1 -days 1 2>/dev/null
chmod 600 "$data/server.key"
printf "ssl=on\nport=55439\nlisten_addresses='127.0.0.1'\nunix_socket_directories='%s'\n" "$TEST_SOCKET" >> "$data/postgresql.conf"
pg_ctl -D "$data" -l "$TEST_SOCKET/server.log" start
cleanup() {
  pg_ctl -D "$data" stop && rm -rf -- "$TEST_SOCKET"
}
trap cleanup EXIT
touch "$TEST_SOCKET/fresh-cluster"
node isolated.mjs
