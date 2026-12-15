# MediCare AI performance evaluation

All seven scenarios returned to standby with the expected job counts. The robot traveled 115.93 m in 427.41 simulated seconds across the seven runs. All 17 automated tests passed with MQTT enabled. The smallest sampled horizontal separation between the robot centre and the resident's pelvis was **0.929 m**. The nearest static footprint was **0.344 m** from the robot centre.

## Webots runs

Measured on Windows with Webots R2027a and Python 3.13.5. The batch harness steps every 32 ms, uses fast simulation, minimizes the main viewport and leaves both robot cameras active. The recorded wall times cover physics, cameras and Python control. The dashboard and broker ran in a separate interactive check. Each preset ran once with a fresh controller state. The harness allows up to 155 simulated seconds. Home watch stays active for at least 145 seconds so the resident can continue after the robot docks.

| Scenario | Simulated s | Wall s | Travel m | Jobs | Plans | Ray m | Static m | Person m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| Home watch | 145.02 | 14.847 | 30.71 | 1 | 8 | 0.165 | 0.378 | 1.317 |
| Basic drive | 19.49 | 1.679 | 8.89 | 1 | 1 | 0.417 | 0.520 | 1.208 |
| Fall during reminder | 25.66 | 2.798 | 8.89 | 2 | 3 | 0.418 | 0.520 | 1.205 |
| Blocked pathway | 30.21 | 3.140 | 12.14 | 1 | 1 | 0.138 | 0.352 | 0.957 |
| Offline emergency | 28.54 | 2.420 | 4.33 | 2 | 3 | 0.315 | 0.514 | 1.205 |
| Return to charge | 58.14 | 5.568 | 17.61 | 2 | 3 | 0.129 | 0.344 | 0.929 |
| Priority drill | 120.35 | 11.050 | 33.36 | 4 | 7 | 0.132 | 0.347 | 0.957 |

[Raw Webots report](reports/webots.json) includes pose, activity states, step counts with both image buffers, camera cues and the event history, newest first.

* **Ray** is the shortest return from any of the seven forward sensors.
* **Static** is the minimum horizontal distance from the robot centre to a mapped solid or active barrier. The chassis radius is 0.229 m. The measurements leave at least 0.115 m beyond that radius in the tested runs.
* **Person** is centre to pelvis in the floor plane. Neither measure gives the distance to every individual limb or decorative mesh. The tests cover sampled states in a known house. They provide no safety certification.

Home watch recorded walking, sitting down, sitting, standing up, lying down, sleeping, waking and idle states. The other runs recorded requests for help, falls and recovery. The host logged Qt sizing and OpenGL warnings while minimized. Both camera buffers were present in all seven runs and a separate live check displayed [front and rear feeds](reports/feed.png).

## Emergency response

| Drill | Scheduled s | Response started s | Reached resident s | Start to arrival s |
|---|---:|---:|---:|---:|
| Fall during reminder | 3 | 3.01 | 16.45 | 13.44 |
| Offline emergency | 2 | 2.02 | 9.44 | 7.42 |
| Priority drill | 5 | 5.02 | 25.86 | 20.84 |

Each preemption began on the first control tick at or after the simulated wearable signal. These times exclude video inference, network delay and human acknowledgement. The blocked assistance route added 3.25 m to the direct 8.89 m trip. It reached the resident at 27.20 s compared with 16.48 s in Basic drive. The combined drill completed fall response at 48.03 s, recharging at 86.30 s, assistance at 117.28 s and the reminder at 120.35 s.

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

[Preview timings](reports/preview.md) measure fixed 32 ms steps without intentional sleeps. The benchmark includes Python ray casting, walking, planning, scheduling and kinematic integration. It excludes rendering and networking. The 95th percentile across presets ranged from 0.256 to 0.451 ms. The slowest recorded step was 92.664 ms. A large search can still exceed one frame. Reusing the reachable cells from an exhausted search reduced the Priority drill peak from about 573 ms in an earlier run to about 93 ms on this host. This single comparison is sensitive to machine load.

Run the test command in the [README](README.md) to check the following.

* The generated world matches the Python source. Static footprints do not overlap, all defined portals admit a robot-sized path, and a perimeter scan finds one bathroom entrance.
* The resident visits all seven named areas. The feet and arms alternate, transfer poses clear the floor and mattress in sampled forward kinematics, and a low tilted pose can trigger an alert when the slip signal is suppressed.
* The robot responds after relocation and finds fall approaches in every named area with both barrier states. The tests cover blocked goals, sensor braking, occupied door refusal, sampled clearance and scheduled completion.
* An unacknowledged fall holds the robot. Lower priority work resumes after the emergency. Dropping the physics connection preserves the alert and dashboard and clears expired camera images.
* An MQTT subscriber sends a command. Local HTTP alerts remain available during a simulated outage. Reconnection delivers the buffered alert and empties the queue.

A Chromium run against Webots exercised the 3D, overhead, resident, robot, house and camera views. It checked walking, sitting, standing, sleeping, waking, help, fall, acknowledgement, preset selection, reset and pause. A narrow 390 px view was also captured during testing.

The resident is scripted and articulated with kinematic joints. Pose information comes from the simulator. The front camera's aspect-ratio cue can be wrong at oblique angles or under occlusion. The monitoring system uses simulated wearable and joint information. It has no validated clinical detection capability.
