# Performance evaluation

## Results at a glance

All seven bundled Webots scenarios returned to standby. Across the separate runs the robot covered 93.85 m in 300.99 simulated seconds. All ten automated tests passed with the MQTT packages installed. The controller uses a 32 ms simulation step. The worst recorded preview computation took 52.8 ms, so a planning step can exceed a real-time frame budget.

## Webots runs

Measured with Webots R2027a, Python 3.13.5 and Windows. The batch runs used fast simulation, minimized display, main viewport rendering disabled, and both robot cameras enabled. The test harness bypasses the dashboard and MQTT so the elapsed times cover physics, cameras and Python control. Each case resets robot pose, velocity, tasks, battery and scene state. The batch runs each preset once and stops it at completion or after 150 simulated seconds.

| Scenario | Simulated s | Wall s | Distance m | Completed jobs | Plans | Minimum ray m |
|---|---:|---:|---:|---:|---:|---:|
| Home watch | 44.29 | 2.750 | 20.19 | 1 | 6 | 0.191 |
| Basic drive | 14.75 | 0.849 | 6.27 | 1 | 1 | 0.565 |
| Fall during reminder | 23.04 | 1.312 | 6.26 | 2 | 2 | 0.565 |
| Blocked pathway | 27.90 | 1.533 | 10.95 | 1 | 1 | 0.194 |
| Offline emergency | 25.06 | 1.371 | 5.27 | 2 | 2 | 0.312 |
| Return to charge | 45.89 | 3.012 | 11.73 | 2 | 3 | 0.220 |
| Priority drill | 120.06 | 6.936 | 33.18 | 4 | 6 | 0.177 |

[Raw Webots output](reports/webots.json) contains poses, plan counts, step counts with image buffers and timestamped activity, newest first. Numbers are rounded. Minimum ray is the smallest return from the seven forward beams, measured from each sensor. It cannot establish clearance around the whole chassis. No exhaustive collision or clinical validation was performed. The host produced Qt sizing and OpenGL warnings in the minimized desktop environment. The controller completed, and a separate live run verified both camera feeds in the browser.

### Response timing

| Drill | Fall scheduled at s | Response started at s | Resident reached at s | Start to arrival s |
|---|---:|---:|---:|---:|
| Fall during reminder | 3 | 3.01 | 11.65 | 8.64 |
| Offline emergency | 2 | 2.02 | 13.47 | 11.45 |
| Priority drill | 5 | 5.02 | 28.38 | 23.36 |

All three scripted emergency signals preempted lower-priority work in the first simulation tick at or after the event. This measures the time from a known simulated event. It excludes detection from raw video, remote network latency and time for a person to respond.

The blocked route took 10.95 m compared with 6.27 m directly. From the assistance request to arrival, the blocked run took about 23.9 s compared with 11.7 s directly. The detour added roughly 4.7 m and 12.2 s. During the combined priority drill, the fall was acknowledged at 48.03 s, charging finished at 88.67 s, assistance finished at 117.02 s and the reminder finished at 120.06 s.

### Reproduce with Webots

Start with Webots closed. The following PowerShell example assumes the standard Windows install path. Adjust it for another installation. This mode automatically ends the Webots process, writes a report and does not open the dashboard. Run it in a separate terminal from interactive runs.

```powershell
$env:HEARTH_TEST = "1"
$env:HEARTH_REPORT = Join-Path (Get-Location) "new-webots-report.json"
$env:QT_QPA_PLATFORM = "windows:fontengine=freetype"
$env:QT_SCALE_FACTOR = "1"
$env:QT_ENABLE_HIGHDPI_SCALING = "0"
& "C:\Program Files\Webots\msys64\ucrt64\bin\webots.exe" --batch --mode=fast --minimize --no-rendering --stdout --stderr worlds/Home.wbt
Remove-Item Env:HEARTH_TEST
```

Inspect the report for all seven cases, their completion counts and terminal states. Physics results may differ slightly across platforms. The included outcomes describe these particular runs.

## Preview and integration checks

[Preview timings](reports/preview.md) come from `python tools/benchmark.py` using 32 ms fixed steps without intentional sleeps. The measurements include Python ray casting, planning, scheduling and kinematic integration. They exclude browser rendering and networking. Across scenarios the measured 95th percentile was 0.80–1.14 ms per step. Replanning on a blocked path caused the largest outliers. Reusing pre-inflated static grid cells and budgeting search expansions per tick would be reasonable improvements for a strict real-time target.

`python -m unittest discover -s tests -v` verifies all of the following.

* Generated world equality and routes to all four rooms with both barrier states.
* Emergency preemption, acknowledgement hold, resumption and operation during an outage.
* Range-triggered braking and replanning, plus refusal to place the barrier on the robot.
* Completion counts for the supplied schedules.
* A simulated physics client disconnects during a fall. The independent dashboard retains the active incident and scenario, continues in preview mode, drops expired camera frames and accepts an acknowledgement over HTTP.
* A second MQTT client sends a command through an embedded broker. During simulated network loss, the HTTP dashboard still reports the fall and the subscriber receives no alert. Recovery delivers the buffered alert and drains the queue.

A separate Chromium test exercised scenario selection, pausing, acknowledgement and responsive layouts. A live Webots session supplied the [camera view](reports/feed.png), [detour](reports/blocked.png) and [emergency](reports/emergency.png) captures. These checks verify the demonstration workflow. The resident is scripted, the map and robot pose are known, posture classification is heuristic, and the battery model uses simplified rates. The results should not be generalized to an occupied home.
