## Daily Clues
- `/api/daily_puzzle/id/:id`
- `/api/daily_puzzle/date/:date`
- `/api/daily_puzzle/today?tz=:tz` (example values for `tz`: `Europe/Berlin`, `Pacific/Kiritimati`, `Pacific/Tahiti`)
- `/api/daily_puzzle/par/:date`

When solving a daily puzzle while logged in, it sends a POST to `/api/daily_solves` with a JSON payload, e.g.:
```json
{"user_id":"<uuid>","puzzle_date":"2026-05-25","date_solved":"2026-05-25","hints_used":0,"letters_revealed":0}
```
Alongside the supabase auth token cookie.

## Minis
- `/api/v2/minis?filter=ALL&limit=7&includeSolves=false`
- `/api/v2/minis/featured-clue`

## Puzzles (combined feed of daily clues and minis)
- `/api/v2/puzzles?type=:type&tz=:tz&limit=20&filter=all&sort=newest` (`tz` as above. `type` can be `minis`, `clues`, or `for_you` for both.)

## Courses
- `/api/course/progress`

## Donations to Alzheimer Research
- `/api/v2/donations`

## Account Stuff
- GET `https://pubnjtzifbxpdxwnmvhm.supabase.co/auth/v1/user`
- POST `https://pubnjtzifbxpdxwnmvhm.supabase.co/rest/v1/rpc/calculate_streak`
- GET `https://pubnjtzifbxpdxwnmvhm.supabase.co/rest/v1/daily_solves?select=*,daily_puzzles(par)&puzzle_date=gte.2026-05-19&puzzle_date=lte.2026-05-25&order=puzzle_date.asc`
