#!/usr/bin/env bash
set -euo pipefail

BASE_URL="${BASE_URL:-http://localhost:3000}"
RUN_ID="$(date +%s)"
TS_OK=$(( (RUN_ID * 1000) - 5000 ))
CREATOR_EMAIL_1="audit.creator1.${RUN_ID}@example.com"
CREATOR_EMAIL_2="audit.creator2.${RUN_ID}@example.com"
CREATOR_PHONE_1="+9198${RUN_ID: -8}"
CREATOR_PHONE_2="+9197${RUN_ID: -8}"

pass() { printf "PASS: %s\n" "$1"; }
fail() { printf "FAIL: %s\n" "$1" >&2; exit 1; }

post_json() {
  local route="$1"
  local origin="$2"
  local body="$3"
  curl -sS -w "\n%{http_code}" -X POST "${BASE_URL}${route}" \
    -H "Origin: ${origin}" \
    -H "Content-Type: application/json" \
    --data-raw "$body"
}

assert_status() {
  local name="$1"
  local expected="$2"
  local response="$3"
  local code
  code="$(printf "%s" "$response" | tail -n1)"
  local body
  body="$(printf "%s" "$response" | sed '$d')"
  if [[ "$code" != "$expected" ]]; then
    fail "${name} (expected HTTP ${expected}, got ${code}): ${body}"
  fi
  pass "${name} (HTTP ${code})"
}

printf "Running API verification against %s\n" "$BASE_URL"

# 1. Wrong Origin -> rejected (403, checked before rate limiter)
res="$(post_json "/api/creators" "https://evil.example" "{\"formStartedAt\":${TS_OK}}")"
assert_status "Wrong Origin rejected" "403" "$res"

# 2. Valid creator payload -> 201 { success: true }
creator_valid="{\"website\":\"\",\"formStartedAt\":${TS_OK},\"fullName\":\"Riya Sharma\",\"email\":\"${CREATOR_EMAIL_1}\",\"phone\":\"${CREATOR_PHONE_1}\",\"city\":\"Mumbai\",\"gender\":\"Female\",\"ageRange\":\"25\\u201334\",\"instagramHandle\":\"@riyasharma\",\"youtubeLink\":\"https://youtube.com/@riya\",\"otherPlatformLinks\":\"\",\"followerRange\":\"10K \\u2013 50K (Micro)\",\"averageEngagement\":\"3% \\u2013 6%\",\"languages\":[\"English\",\"Hindi\"],\"niches\":[\"Beauty\",\"Fashion\"],\"collaborationType\":\"Both\",\"expectedRateRange\":\"\\u20b95,000 \\u2013 \\u20b915,000 (\$65 \\u2013 \$190)\",\"previousCollaborations\":\"Kora Botanics\",\"consent\":true}"
res="$(post_json "/api/creators" "$BASE_URL" "$creator_valid")"
assert_status "Valid creator submission" "201" "$res"
printf "%s" "$res" | grep -q '"success":true' || fail "Creator response missing success:true"

# 3. Missing required field -> 400
creator_missing="{\"website\":\"\",\"formStartedAt\":${TS_OK},\"email\":\"missing.${RUN_ID}@example.com\",\"phone\":\"+919611223344\",\"city\":\"Delhi\",\"ageRange\":\"25\\u201334\",\"instagramHandle\":\"@missing\",\"followerRange\":\"10K \\u2013 50K (Micro)\",\"languages\":[\"English\"],\"niches\":[\"Tech\"],\"collaborationType\":\"Paid\",\"consent\":true}"
res="$(post_json "/api/creators" "$BASE_URL" "$creator_missing")"
assert_status "Missing required field rejected" "400" "$res"

# 4. Empty optional avg_engagement -> 201 (must pass)
creator_empty_eng="{\"website\":\"\",\"formStartedAt\":${TS_OK},\"fullName\":\"Kabir Nair\",\"email\":\"${CREATOR_EMAIL_2}\",\"phone\":\"${CREATOR_PHONE_2}\",\"city\":\"Bengaluru\",\"gender\":\"\",\"ageRange\":\"18\\u201324\",\"instagramHandle\":\"@kabirnair\",\"youtubeLink\":\"\",\"otherPlatformLinks\":\"\",\"followerRange\":\"1K \\u2013 10K (Nano)\",\"averageEngagement\":\"\",\"languages\":[\"English\"],\"niches\":[\"Food\"],\"collaborationType\":\"Barter\",\"expectedRateRange\":\"\",\"previousCollaborations\":\"\",\"consent\":true}"
res="$(post_json "/api/creators" "$BASE_URL" "$creator_empty_eng")"
assert_status "Empty optional engagement accepted" "201" "$res"
printf "%s" "$res" | grep -q '"success":true' || fail "Empty engagement response missing success:true"

# 5. Duplicate email on /api/creators -> 409 friendly error
creator_dup="{\"website\":\"\",\"formStartedAt\":${TS_OK},\"fullName\":\"Riya Copy\",\"email\":\"${CREATOR_EMAIL_1}\",\"phone\":\"+919500112233\",\"city\":\"Mumbai\",\"ageRange\":\"25\\u201334\",\"instagramHandle\":\"@riyacopy\",\"followerRange\":\"10K \\u2013 50K (Micro)\",\"languages\":[\"English\"],\"niches\":[\"Beauty\"],\"collaborationType\":\"Paid\",\"consent\":true}"
res="$(post_json "/api/creators" "$BASE_URL" "$creator_dup")"
assert_status "Duplicate email returns 409" "409" "$res"
printf "%s" "$res" | grep -q "You have already registered with us" || fail "Missing friendly duplicate message"

# 6. Honeypot filled -> 200 silent success (nothing saved)
creator_honeypot="{\"website\":\"https://spam-bot.invalid\",\"formStartedAt\":${TS_OK},\"fullName\":\"Spam Bot\",\"email\":\"bot.${RUN_ID}@example.com\",\"phone\":\"+919400112233\",\"city\":\"Delhi\",\"ageRange\":\"25\\u201334\",\"instagramHandle\":\"@spambot\",\"followerRange\":\"10K \\u2013 50K (Micro)\",\"languages\":[\"English\"],\"niches\":[\"Tech\"],\"collaborationType\":\"Paid\",\"consent\":true}"
res="$(post_json "/api/creators" "$BASE_URL" "$creator_honeypot")"
assert_status "Honeypot filled returns silent success" "200" "$res"
printf "%s" "$res" | grep -q '"success":true' || fail "Honeypot response missing success:true"

# 7. Valid brand enquiry -> 201
brand_valid="{\"website\":\"\",\"formStartedAt\":${TS_OK},\"companyName\":\"Kora Botanics\",\"contactPerson\":\"Asha Mehta\",\"email\":\"asha.${RUN_ID}@example.com\",\"phone\":\"+919322114455\",\"budgetRange\":\"Barter / Product Seeding Only\",\"preferredPlatforms\":[\"Instagram Reels & Stories\"],\"message\":\"Looking for 25 vetted skincare creators next month.\"}"
res="$(post_json "/api/brands" "$BASE_URL" "$brand_valid")"
assert_status "Valid brand enquiry submission" "201" "$res"

# 8. Valid contact message + rapid repeat requests -> 429 rate limited
contact_valid="{\"website\":\"\",\"formStartedAt\":${TS_OK},\"name\":\"Dev Kapoor\",\"email\":\"dev.${RUN_ID}@example.com\",\"phone\":\"\",\"subject\":\"Press query\",\"message\":\"Checking API persistence and rate limiting.\"}"
res="$(post_json "/api/contact" "$BASE_URL" "$contact_valid")"
assert_status "Valid contact submission" "201" "$res"

rate_limited=false
for _ in 1 2 3 4 5 6; do
  res="$(post_json "/api/contact" "$BASE_URL" "$contact_valid")"
  code="$(printf "%s" "$res" | tail -n1)"
  if [[ "$code" == "429" ]]; then
    rate_limited=true
    break
  fi
done
if [[ "$rate_limited" != "true" ]]; then
  fail "Rapid repeated requests were not rate limited (expected 429)"
fi
pass "Rapid requests rate limited (HTTP 429)"

printf "All API security and persistence checks passed.\n"
