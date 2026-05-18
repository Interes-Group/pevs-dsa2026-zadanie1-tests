## Test Scenarios for SENTINEL

### 🆘 Help
1. **Print help** — Run `./sentinel --help`, verify output contains "Help" / "help" / "HELP"

---

### 📟 `new` command — Device creation
2. **Create valid device** — Run `./sentinel new --name iPhone --ip 192.168.1.10`, verify success message is shown and `zariadenia.txt` contains the IP and name
3. **Create second valid device** — Run `./sentinel new --name PC --ip 192.168.1.11`, verify both entries exist in `zariadenia.txt`
5. **Duplicate IP rejected** — Create device with IP `192.168.1.10`, then try again with the same IP; verify error message is shown and only one entry exists in the file
6. **Missing `--name` argument** — Run `./sentinel new --ip 192.168.1.10` without `--name`; verify error message is shown
7. **Missing `--ip` argument** — Run `./sentinel new --name iPhone` without `--ip`; verify error message is shown
8. **Both arguments missing** — Run `./sentinel new` with no arguments; verify error message is shown

---

### 📋 `list` command — Device listing
9. **List with no devices** — Run `./sentinel list` with empty `zariadenia.txt`; verify output indicates no devices (or empty list)
10. **List with one device** — Pre-populate one device, run `./sentinel list`, verify IP and name are visible
11. **List with multiple devices** — Pre-populate 3 devices, run `./sentinel list`, verify all IPs and names appear in output and are visually separated

---

### ➕ `add` command — Incident creation
12. **Add incident with known IP and explicit type** — Run `./sentinel add --ip 192.168.1.10 --type ddos`; verify success message and entry in `incidenty.txt`
13. **Add incident without type (default `unknown`)** — Run `./sentinel add --ip 192.168.1.10`; verify `unknown` type is stored
14. **Add incident with each valid type** — Run `add` with each of: `ddos`, `sql_injection`, `xss`, `brute_force`, `broken_auth`, `unknown`; verify each is accepted and stored
15. **Add incident to unknown IP** — Run `./sentinel add --ip 99.99.99.99 --type ddos` where device doesn't exist; verify error message
16. **Missing `--ip` argument for add** — Run `./sentinel add --type ddos` without IP; verify error message
17. **Incident increments device counter** — Add an incident to a device, then run `./sentinel list`; verify the device's incident count has increased by 1

---

### 🔧 `fix` command — Resolve incident
18. **Fix with empty queue** — Run `./sentinel fix` when `incidenty.txt` is empty; verify program outputs that queue is empty
19. **Fix resolves first incident (Y input)** — Add one incident, run `./sentinel fix`, provide `Y` as input; verify incident is removed from `incidenty.txt`
20. **Fix does not remove incident (N input)** — Add one incident, run `./sentinel fix`, provide `N` as input; verify incident remains in `incidenty.txt`
21. **Fix with invalid input re-prompts** — Run `./sentinel fix`, enter an invalid input (e.g. `X`); verify error message and the prompt is shown again
22. **Fix displays incident and device details** — Run `./sentinel fix` with a queued incident; verify output contains IP address, incident type, and timestamp

---

### 🔢 `count` command — Incident queue count
23. **Count with empty queue** — Run `./sentinel count` with empty `incidenty.txt`; verify output is `0`
24. **Count with multiple incidents** — Add 3 incidents, run `./sentinel count`; verify output shows `3`

---

### 📁 File persistence
25. **Files created on first run** — Delete both `zariadenia.txt` and `incidenty.txt`, run any command; verify both files are created automatically