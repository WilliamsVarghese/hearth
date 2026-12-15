# MediCare AI · Hearth H1

An articulated resident and a mobile assistance robot share a furnished Kerala home in Webots. The Python controller drives the same daily routine, seven scenarios, task priorities and local MQTT interface in both Webots and the lightweight preview. The React dashboard displays the floor plan, robot telemetry, activity history and emergency controls. All patient events are synthetic. No emergency service is contacted.

![MediCare AI caregiver dashboard](reports/home.png)

[Exterior](reports/exterior.png) · [Overhead plan](reports/top.png) · [Fall response](reports/emergency.png) · [Test results](EVALUATION.md) · [Modified files](CHANGES.md)

## Run it

Use one simulator at a time. Both use http://127.0.0.1:8765 for the dashboard. The browser opens automatically when the controller starts. Leave the terminal or Webots open while using the simulation.

### 1. Basic drive in Python

With Python 3.11–3.13, double-click **Start preview.cmd** on Windows or run the following from the extracted Hearth folder.

```sh
python run.py --scenario "Basic drive"
```

The bundled dashboard runs without Node, internet access or Python dependencies. The preview integrates commanded speeds and computes seven ideal range rays. It uses the same scene, planner and scheduler as the physics run. Camera images and wheel physics require Webots. Without the optional packages the header shows **Local only**. Stop with Ctrl+C.

### 2. Enable MQTT

On Windows the following creates an isolated environment in the project. The two project launchers detect it.

```powershell
python -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r requirements.txt
.\.venv\Scripts\python.exe run.py --scenario "Fall during reminder"
```

On macOS or Linux, use `.venv/bin/python` instead. The Python interpreter used by Webots must also see these packages. Set its Python command to the virtual environment's interpreter in Webots preferences or add the environment's site-packages directory to PYTHONPATH before launch.

### 3. Run the physical simulation

Install [Webots](https://github.com/cyberbotics/webots/releases) and open [worlds/Home.wbt](worlds/Home.wbt). This project was tested with Webots R2027a on Windows and Python 3.13.5. The file uses R2025a syntax and built-in nodes. No PROTO downloads are needed. Keep the sibling controllers and dashboard folders in place.

* On Windows, use **Start Webots.cmd** with a standard installation or set WEBOTS_HOME for a custom installation. The separate **Start Hearth.cmd** beside this project in the original workspace uses the locally staged Webots runtime and Python packages. Use only one launcher at a time.
* These launchers start the dashboard independently. The Python preview runs while Webots loads. A private loopback connection hands the current pose and scene to Webots and receives range data, poses and camera frames. If Webots disconnects, the preview continues with the same tasks, incident history, alerts and MQTT connection. Cameras require an active Webots connection. Press Ctrl+C in the launcher's terminal to stop the session. Opening the world directly instead ties the dashboard lifetime to Webots.
* The default patrol finishes after one circuit. The resident continues the daily routine. Click **Start patrol** on the robot card for another circuit without clearing the activity log.
* Press Play in Webots if paused. In the dashboard, select **Basic drive** and watch the robot travel east to the resident. Select **Cameras** to see the live front and rear images. **3D** supports orbit, zoom and reset. **Top** gives an overhead view.
* The scenario selector starts a fresh run. **Reset** repeats the selected case. The dashboard's Pause freezes the task clock and brakes the drive. Leave Webots itself running for the HTTP command queue to drain. Preview speed cycles through 1×, 2× and 4×. Use Webots' simulation rate controls in physics mode.
* Trigger a fall with **Fall**. A seated or sleeping resident stands first for a floor-level drill. Acknowledge it using the alert card. Acknowledgement records a response and the robot still travels to the resident. The simulated recovery requires arrival, alignment, at least three seconds at the resident, and acknowledgement. The supplied timed fall drills include scripted acknowledgements for unattended testing. Manually triggered incidents otherwise wait for a caregiver.
* Click the pulse icon on the robot card to inspect coordinates, planned routes, distance traveled, completed tasks and minimum range. **View all** expands the current run's last 60 log entries.

![Front and rear Webots cameras](reports/feed.png)

## Demonstrate resident care

1. Select **Home watch**. In **Top**, watch the robot leave the west charging pedestal and the resident move from the kitchen to dining. Use **3D** to orbit or **House** to see the tiled roof and front sit-out.
2. Switch to **Resident**, choose **Bedroom 2** and press **Walk**. The camera follows the person. Wait until the activity reads Idle, then press **Request help**. The resident raises a hand and waits while the robot approaches the new location.
3. When assistance finishes, use **Sit** to walk to the lounge sofa and sit. **Stand** reverses the transfer. **Sleep** routes to the main bed, lifts the legs and turns onto the mattress. **Wake** returns the person to the bedside. Manual activities suspend the schedule. **Routine** resumes it. Switching it off lets the current activity finish.
4. Press **Medicine**, then **Fall**. The emergency takes priority. Try **Robot** for a rendered point of view or **Cameras** for the two Webots sensors. Acknowledge the incident and watch the interrupted work resume. **Reset** restores the current preset, including its timed events.
5. For an automatic tour, reset **Home watch** and leave **Routine** on. Its first cycle includes dining, sitting, a bathroom visit, sleep, waking, the second bedroom and the kitchen. Each pair in the human routine in [scenarios.json](scenarios.json) specifies an action and a dwell time in simulation seconds after arrival. Speed is in metres per second. Keep the routine and walk order nonempty.

![Resident during a fall drill](reports/resident.png)

## Try the seven presets

| Preset | What to observe |
|---|---|
| Home watch | One patrol through the six rooms and corridor while the resident follows a separate schedule. |
| Basic drive | A request for assistance sends the robot straight to the kitchen. |
| Fall during reminder | The fall at 3 s interrupts the reminder. A simulated acknowledgement at 20 s lets the reminder resume. |
| Blocked pathway | A crate closes the direct passage. The robot routes through the corridor to the kitchen’s north opening. |
| Offline emergency | A bedroom fall occurs with MQTT traffic suspended. Intervention starts locally. Events flush on reconnection at 12 s. |
| Return to charge | Low battery interrupts an assistance request, then the robot resumes it after charging. |
| Priority drill | A barrier, outage, low battery, request and fall occur during a reminder. The robot handles the fall, recharges, assists and delivers the reminder. |

![Route around the blocked kitchen doorway](reports/blocked.png)

To customize a run, edit [scenarios.json](scenarios.json) and restart the process. Each preset has a resident room and timestamped events in simulated seconds. For example, add this member to the scenarios object and select it in the browser.

```json
"Evening visit": {
  "resident": "Living room",
  "events": [[0, "medicine"], [1, "offline"], [2, "fall"], [9, "online"]]
}
```

Choose Bedroom, Bedroom 2, Bathroom, Living room, Dining, Kitchen or Corridor. Set "automatic" to true in a preset to start the schedule. Resident commands are `walk` (next in walk_order), `walk:Bedroom 2` (substitute any room name), sit, stand, sleep, wake, idle, routine and manual. Use assist for a help request. Robot and environment commands are `patrol`, `assist`, `medicine`, `fall`, `ack`, `low`, `charge`, `block`, `clear`, `offline` and `online`. Repeated jobs of the same type coalesce. Only one resident and one movable barrier are modeled. A block request is rejected if the robot or resident occupies the doorway. Battery is a percentage, and charge and drain rates are percentage points per simulated second. Keep the charge target above the low threshold and at most 100.

## How the system works

1. **World and drive** — [house.py](controllers/hearth/house.py) defines geometry in metres with positive X east, positive Y north and Z up. The wall centre lines span 13.2 by 10.2 m. A 1.94 m clear corridor connects the two bedrooms and bathroom on the north side with the lounge, dining area and kitchen on the south. The bathroom has one south door with about 1.35 m clear between trims. The solid west partition separates it from Bedroom 2. The front entry opens onto a red-oxide sit-out. Doors are parked open. Webots keeps the interior open to the overhead camera. The dashboard adds the full hipped roof and garden in House view. A Webots Supervisor places the resident and barrier, and reads the robot's simulated pose. [hearth.py](controllers/hearth/hearth.py) drives two motorized wheels of radius 0.09 m and track 0.406 m. Each 32 ms step converts linear and angular speeds into wheel speeds. The two passive supports use a low-friction floor contact.
2. **Navigation** — [navigation.py](controllers/hearth/navigation.py) checks line of sight, then searches an inflated 10 cm occupancy grid with eight-connected A*. It prevents diagonal corner cutting and removes redundant waypoints. Seven forward-facing distance sensors have a 2 m range. The central three slow and brake the robot. An unexpected front return in the approach zone can add a temporary obstacle and force a new plan. No-route conditions stop motion and retry. The preview computes ray intersections analytically. The planner includes the current posture footprint. It searches for a reachable approach around the person, replans when the person moves and waits for transfers. The walking resident independently checks the next step against the robot and can wait for clearance.
3. **Task policy** — [brain.py](controllers/hearth/brain.py) selects the first pending job in the order fall, charge, assistance, medicine, patrol. A higher priority event preempts the current task on the next controller tick. Paused jobs remain pending. The policy and A* are deterministic, explainable AI techniques. No trained model is required.
4. **Perception and response** — [resident.py](controllers/hearth/resident.py) controls the nested joint hierarchy. Walking uses a stride phase tied to distance, alternating arm swing and a two-link leg solver. Idle breathing, supported transfers, a help gesture, a controlled collapse and recovery share this rig. The simulated wearable signals a slip immediately. A second check looks for low hip height and trunk tilt in the joint state. Both feed one latched alert. A Webots recognition object gives the front camera a projected bounding box. Its aspect ratio provides a rough posture cue when visible. This cue can be wrong with partial views and never gates an emergency. Medicine and assistance are represented by arrival, a timed interaction and a log entry. There is no medicine dispensing, physical lifting, speech system or clinical fall prediction.
5. **Messaging** — [gateway.py](controllers/hearth/gateway.py) serves the prebuilt React client, handles local commands and publishes MQTT data. The browser polls the local controller independently of the broker, so local alerts remain visible during a simulated outage. The connection indicator uses receipt of the current session's state via MQTT. The simulated outage suppresses publishing and ignores incoming MQTT commands. It does not alter the computer's network. Up to 256 event records are buffered in memory for replay. Real disconnections use Paho's reconnect loop. An application restart discards the buffer.
6. **Dashboard** — [app.jsx](dashboard/app.jsx) and [scene.js](dashboard/scene.js) use React and Three.js to render the shared scene, planned path and robot telemetry. The two Webots cameras are served as BMP images on loopback. A browser without WebGL can show a basic SVG plan.

## MQTT interface

An embedded aMQTT broker binds only to 127.0.0.1 on TCP port 18883 by default. For a local Mosquitto broker, set HEARTH_MQTT to `external` and HEARTH_MQTT_PORT to its port before starting the simulator. This is an anonymous, unencrypted local demonstration. Do not expose it to a network or load real patient data.

| Topic | Payload | Delivery |
|---|---|---|
| `hearth/home/state` | JSON snapshot including t, pose [x, y, yaw radians], room, battery, active, queue, path, ranges, history, offline, fallen, acked, resident, person, activity, automatic, rig, destination, humanPath, waiting and session | QoS 0, up to about 8 Hz |
| `hearth/home/event` | JSON with session, scenario, id, at, kind and text | QoS 1 |
| `hearth/home/alert` | The fall alert record, with original simulated timestamp and location in text | QoS 1 |
| `hearth/home/command` | JSON containing a single action, for example `{"action":"assist"}` | Subscribe at QoS 1, retained commands ignored |

Messages are non-retained. Deduplicate QoS 1 messages with the session and event id. An example with Mosquitto clients in PowerShell follows.

```powershell
mosquitto_sub -h 127.0.0.1 -p 18883 -t 'hearth/home/alert' -v
# In another terminal
mosquitto_pub -h 127.0.0.1 -p 18883 -t 'hearth/home/command' -m '{"action":"fall"}'
```

For the HTTP API use GET /layout, GET /state or POST /command with JSON content type and an action. Local controls additionally accept scenario names, pause, resume and preview speed. Front and rear images are available at /front and /rear in Webots. HEARTH_PORT overrides 8765. HEARTH_BROWSER=0 suppresses automatic browser launch. HEARTH_SCENARIO sets a startup preset. HEARTH_MQTT=off disables the broker and client.

## Build, test and evaluate

Run these commands in the project directory using a Python interpreter with the requirements installed. The MQTT integration test skips when packages are absent. The rest use the standard library.

```sh
python -m unittest discover -s tests -v
python tools/benchmark.py
python tools/build_world.py
```

The final command regenerates Home.wbt and its seven local 256 px material maps from Python. Edit geometry in house.py or the world builder, since direct edits to the generated world will be overwritten. To rebuild the checked-in dashboard, use Node 22 and npm.

```sh
cd dashboard
npm ci
npm run build
```

See [Performance evaluation](EVALUATION.md) for measured results and Webots batch instructions. [Dashboard license notices](dashboard/NOTICES.txt) cover bundled dependencies. The original project code is [MIT licensed](LICENSE).

## Troubleshooting

* If a port is already in use, stop the other preview or Webots controller before restarting. If MQTT packages are absent, the local dashboard continues to work. Check the Webots Python interpreter if only preview MQTT connects.
* If the browser does not open, use the exact loopback URL printed by the controller. Opening index.html directly omits the server and live data.
* If the viewport has graphics issues on Windows, use the Python preview or run Webots with `--minimize --no-rendering` and use the dashboard. Batch testing here also used QT_QPA_PLATFORM=windows:fontengine=freetype.
* Simulation history is in memory. Resetting the scenario starts a new history. Fall acknowledgement is part of this educational simulation only.
