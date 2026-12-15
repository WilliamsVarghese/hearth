# MediCare AI house and resident update

The existing Hearth H1 robot, Webots controller, React client, command interface, startup scripts and seven scenario names remain in place. The update uses the existing dependencies. [Run and controls](README.md) · [Measurements](EVALUATION.md)

## House and navigation

The west-to-east order is Bedroom, Bedroom 2 and Bathroom above the central corridor, Living room, Dining and Kitchen below it. The bathroom shares an uninterrupted wall with Bedroom 2. Only the south wall has a doorway. The west lounge wall contains the dock. The south lounge entrance leads to the sit-out. Coordinates are in metres with +Y north.

| Space | Approximate clear width × depth | Demo destination (x, y) |
|---|---|---|
| Bedroom | 4.59 × 3.89 | −3.37, 2.49 |
| Bedroom 2 | 4.49 × 3.89 | 1.31, 2.56 |
| Bathroom | 3.64 × 3.89 | 4.43, 2.53 |
| Corridor | 13.04 × 1.94 | −0.30, 0 |
| Living room | 4.74 × 3.89 | −3.65, −3.04 |
| Dining | 4.04 × 3.89 | 0.28, −2.12 |
| Kitchen | 3.94 × 3.89 | 4.52, −2.48 |

The dock is at (−5.56, −1.96). The barrier spans the kitchen–dining opening. A second route enters the kitchen from the corridor. Static collision footprints cover solid furniture and the walls at drive height. Decorative trims, rugs, handles and glazing share their parent surfaces. Webots uses a compact posture-dependent collision box for the resident. The planner uses a separate conservatively inflated footprint. These approximations keep the model light enough for interactive use.

## Activity and monitoring

| Trigger | State flow |
|---|---|
| Walk to a room | IDLE → WALKING → IDLE |
| Sit, then stand | WALKING → SITTING_DOWN → SITTING → STANDING_UP → IDLE |
| Sleep, then wake | WALKING → LYING_DOWN → SLEEPING → WAKING → IDLE |
| Request help | REQUESTING_HELP → IDLE after assistance |
| Fall | FALLING → FALLEN → RECOVERING → IDLE after attended acknowledgement |

A person already on the sofa or bed finishes the supported return to standing before a fall drill. A manual request interrupts walking and gives the robot the current position. A care job pauses automatic scheduling. A manual activity disables the routine until re-enabled. If a passage becomes occupied, the resident can wait for a clear step. Use Reset for a fresh run.

[Seated pose](reports/sit.png) · [Sleeping pose](reports/sleep.png) · [Floor incident](reports/resident.png)

## Modified and added files

All paths below are relative to the Hearth directory.

| Path | Purpose |
|---|---|
| controllers/hearth/house.py | Shared floor plan, furniture, Kerala sit-out, surfaces, dock, barrier, room points, patrol and collision geometry. |
| controllers/hearth/resident.py | New articulated model, gait solver, transitions, movement planning, automatic schedule and fall monitoring. |
| controllers/hearth/navigation.py | Updated search bounds, reusable inflated cells, reachable-cell reuse for alternative goals and range-ray filtering. |
| controllers/hearth/brain.py | Resident commands and telemetry, alert latch, care targeting, obstacle checks, task preemption and resumption. |
| controllers/hearth/hearth.py | Webots joint transforms and collision box, plus extended physics evaluation. |
| controllers/hearth/link.py | Carries the current joint pose and activity across the existing private Webots connection. |
| controllers/hearth/gateway.py | Supplies room and rig metadata, textures and resident controls through the dashboard and MQTT relay. |
| scenarios.json | Resident walking speed, start delay, walk order, daily routine and automatic Home watch. |
| tools/build_world.py | Generates the Webots scene, lighting, cameras, nested joints, materials and collision objects. |
| tools/materials.py | New seeded procedural PNG generator using the Python standard library. |
| worlds/Home.wbt | Regenerated runnable world. Keep its materials folder alongside it. |
| worlds/materials/clay.png, fabric.png, laterite.png, lime.png, stone.png, tile.png, timber.png | New local texture maps used by Webots and Three.js. |
| dashboard/app.jsx | Resident panel, scenario reset, activity status, camera controls and updated fallback plan. |
| dashboard/scene.js | Shared rig with interpolated poses, paths, merged static meshes, lighting, tiled exterior and follow cameras. |
| dashboard/style.css | Responsive activity controls, view tabs and state styling. |
| dashboard/dist/index.html, dashboard/dist/app.js, dashboard/dist/style.css | Updated page title and prebuilt offline application. |
| tests/test_system.py | Current route and priority fixtures, occupied doorway, alternate goals and separation checks during all scenarios. |
| tests/test_resident.py | New geometry, motion and monitoring tests, including assisted arrival after relocation. |
| tools/benchmark.py | Extends Home watch through the daily activities after the robot finishes its patrol. |
| reports/webots.json, reports/preview.md | Measured Webots results and preview timings. |
| reports/home.png, reports/top.png, reports/exterior.png | Live dashboard, plan and exterior captures. |
| reports/sit.png, reports/sleep.png, reports/resident.png | Live Webots activity captures. |
| reports/blocked.png, reports/emergency.png, reports/feed.png | Refreshed detour, alert and Webots camera images. |
| README.md, EVALUATION.md, CHANGES.md | Operation, controls, evaluation, design and this file inventory. |
