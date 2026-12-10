#!/usr/bin/env bash
# Phase 1 production check (Zoom SMS legal pages). Run in Git Bash / any bash with curl:
#   bash _project-notes/check-live.sh
# Optional: check other hosts, e.g. a preview or local server:
#   bash _project-notes/check-live.sh http://localhost:3000
# For each legal page on each host: HTTP 200, NO redirect (redirects are not followed),
# and every required string present exactly (fixed-string match) in the raw HTML.
# For each homepage: links to both legal pages.

HOSTS=("$@")
[ ${#HOSTS[@]} -eq 0 ] && HOSTS=(https://stcroixelectricinc.com https://saintcroixelectric.com)

PP_STRINGS=(
'St. Croix Electric uses SMS messaging for customer service, appointment scheduling, estimates, invoices, and project communications. Message frequency varies. Message and data rates may apply. Reply STOP to opt out or HELP for assistance.'
'Mobile opt-in information, including phone numbers and SMS consent, will not be shared with third parties for marketing purposes. We use it only to send the messages you asked for.'
'No mobile information will be shared with third parties/affiliates for marketing/promotional purposes. All other categories exclude text messaging originator opt-in data and consent; this information will not be shared with any third parties.'
)
TOS_STRINGS=(
'You agree to receive information messages (appointment reminders, account notifications, etc.) from St Croix Electric, Inc. Message frequency varies. Message and data rates may apply. For help, reply HELP or email us at office@stcroixelectricinc.com. You can opt out at any time by replying STOP.'
'href="/legal/privacy-policy"'
)
HOME_STRINGS=(
'href="/legal/privacy-policy"'
'href="/legal/terms-of-service"'
)

BODY=$(mktemp)
FAIL=0

check() { # url, then required strings
  local url=$1; shift
  local meta code redirect
  meta=$(curl -sS --compressed --max-redirs 0 -o "$BODY" -w '%{http_code} %{redirect_url}' "$url")
  code=${meta%% *}; redirect=${meta#* }
  if [ "$code" = "200" ] && [ -z "$redirect" ]; then
    echo "OK    $url -> 200, no redirect"
  else
    echo "FAIL  $url -> HTTP $code ${redirect:+redirects to $redirect}"; FAIL=1; return
  fi
  local s
  for s in "$@"; do
    if grep -qF -- "$s" "$BODY"; then echo "OK      contains: ${s:0:70}..."
    else echo "FAIL    missing:  ${s:0:70}..."; FAIL=1; fi
  done
}

for h in "${HOSTS[@]}"; do
  check "$h/legal/privacy-policy"   "${PP_STRINGS[@]}"
  check "$h/legal/terms-of-service" "${TOS_STRINGS[@]}"
  check "$h/"                       "${HOME_STRINGS[@]}"
  echo
done

rm -f "$BODY"
[ $FAIL -eq 0 ] && echo "ALL CHECKS PASSED" || echo "SOME CHECKS FAILED"
exit $FAIL
