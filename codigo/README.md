# 1300Rally

Choose from eight Dacias and 25 liveries. Drive a time trial or run all five stages for a combined time over 16.84 km. The routes through Bâlea, Păltiniș, Mărișel, Cheile Bicazului and Dobrogea are original courses inspired by Romanian roads. The stages use visual pace notes. Settings and best times are stored locally when the browser permits storage.

## Play on your computer

Use a desktop browser with WebGL 2 and hardware acceleration. Your computer runs the driving simulation at 120 Hz, renders the scene and mixes the sound. The game only needs a static file server.

From a checkout with Node.js 22.12 or newer, run `npm ci` and `npm run dev`, then open the local address printed by Vite. Choose **Time trial** and **Start stage**. Use **WASD** or the arrow keys to drive and **C** to change camera.

For offline play, run `npm run portable` and open `release/1300Rally.html`. This single file includes the game, fonts and scenery. The build also writes `release/Dacia Rally.html` for existing links and local saves. The development server, hosted game and offline file have separate browser storage.

If a graphics or loading error appears, **Start light mode** keeps your saved graphics settings and car choice intact. This starts the original Dacia on the studio floor, limits the garage cache to one car, skips multisampling and starts at Low detail. Use **Restore standard graphics** on the title screen to leave light mode. To serve the built game locally, run `npm run build` then `npm run preview` and open the printed localhost address.

The opening movie brings the selected car to the timing line before the countdown. The finish replays the last part of the actual run in slow motion and follows the car as it brakes past the line. Classification is already final at the crossing. Choose both movies, finish only or off under Settings → Stage movies. Restart goes straight to the countdown.

## License and contributions

Fork this repository to make changes. Open a pull request if you want to propose a change to the main game. Include the results of `npm test` and a screenshot or short clip for visual changes.

The code uses the [MIT license](LICENSE). Original assets are available under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), including for commercial use with credit. See the [asset guide](ASSETS.md) for a sample credit and the separate terms for third-party material.

## Controls

Each countdown highlights the camera, restart and road recovery keys in gold. The guide stays visible while you wait at the line and fades as you drive away. It follows your keyboard or gamepad input and shows the shift keys in manual mode. For the full list during a stage, press **Esc** and choose **Controls**.

| Action | Keyboard |
|---|---|
| Menus | Arrows and Enter |
| Skip a stage movie | Enter, Space or Esc |
| Throttle, brake, steer | W, S, A, D or arrow keys |
| Reverse in automatic | Hold the brake at a stop |
| Handbrake | Space |
| Shift down or up in manual | Q or E |
| Cycle cockpit, hood, chase and over the shoulder | C |
| Select a camera directly | 1, 2, 3, 4 |
| Hold to look back | X or right stick down |
| Show or hide gloved hands in the driver’s-eye view | G |
| Cycle automatic, fast and off for the wipers | V |
| Switch the rally lamps | L |
| Recover with a five-second penalty | Backspace |
| Restart stage | R |
| Pause or go back | Esc |
| Toggle HUD, sound or fullscreen | H, M or F |
| Save the rendered view without menus or HUD | K |
| Instant replay or stage replay | T |
| Create a clip during replay | V |
| Cycle live comparison, ghost and off | B |
| Freeze a run and compose a photograph | O |

Hold the throttle during the countdown to bring up the revs. The clutch takes up the load on GO. A gentler start helps on wet gravel. All cars use a simulated clutch and flywheel. The R100 has a limited-slip front differential.

Standard gamepads use the left stick for steering, triggers for throttle and brake, bottom face button for the handbrake and shoulder buttons for shifts. Press the left or right stick for wipers or lamps. On supported pads **Controller vibration** adjusts road chatter, tyre slip, bumps and impacts. Set it to 0% to disable it.

In El Circunvalódromo, steering wheels are set up once under **Settings → Steering wheel & pedals**. The handbrake can be a button or an axis, also on a separate USB device, and an axis brakes in proportion. Steering, pedals and buttons use the Gamepad API, so any brand that the browser lists works. **Force Feedback** uses WebHID in Chrome, Edge or Opera on a computer and drives the Logitech Driving Force GT, G25, G27, G29 and G923 for PlayStation directly (`src/forceWheel.js`), the G920 and the G923 for Xbox through HID++ (`src/hidppWheel.js`, with Logitech G HUB installed to leave Xbox mode), and Moza, PXN, Simucube, VRS, Cammus and Asetek wheels through the USB standard for force feedback (`src/pidWheel.js`). Strong bases only get part of their torque. The motor follows the self-aligning torque from the tyre model. It stays off until a short test has shown which way the wheel turns.

**Pace notes** show the direction and the tightest part of the bend, from 1 (tight) to 6 (fast). **Tightens** means the radius decreases towards the exit. **Opens** means it increases. A blue **Water** warning marks a major flow across the line. Brake before turning and keep the steering smooth through the water. A second arrow lets you plan the line through linked bends. Inspect the elevation graph before starting to see where each turn falls on the climb or descent.

**Timing** compares your time at each point on the road to your fastest run in this car. Set a new stage record to save a compact driving line locally. Press **B** for a translucent car following that line. It fades as you catch it and stays out of photographs and replays. Press **B** again to turn off comparisons. Earlier best times with no saved line still appear at the splits.

The finish table compares individual sectors against your previous best stage. In a full rally, **S** switches between the sectors and the individual legs of your best complete rally. **K** saves the photograph of your car crossing the line.

**Replay** uses the actual steering, pedals, shifts and suspension solver. Press **T** after a second of driving to watch the last 15 seconds, or choose **Stage replay** at the finish to watch the whole run. The slider can seek anywhere in the current stage, up to 30 minutes. Replay stays in memory until you start another run or leave the stage.

Gold triangles mark highlights such as a slide, a splash or a roof rack breaking away. Choose one or press **J / L** for the previous or next moment. During playback you see the approach. Pause first to land on the exact frame for a photo.

Use **Space** to play or pause, **← / →** to seek five seconds and **Shift + ← / →** to step by 1/120 second. **↑ / ↓** changes playback speed, **R** starts the replay over, **1–4** select an onboard or chase camera, and **5** goes back to the director. **O** opens Photo mode at this instant. **Esc** returns to the previous screen. After an instant replay, **P** takes you straight back to driving.

### Save a clip

Pause a replay and choose a moment with **J / L**. Pick a camera with **1–5**, set the playback speed with **↑ / ↓**, then press **V**. Choose **5, 10 or 15 seconds** and **720p or 1080p**. If less footage is available, **Full** uses what you recorded. The selected frame normally falls two fifths of the way through the clip. At a stage boundary the window shifts to keep that frame in shot.

Select **Create clip** and keep the tab visible. The game renders 30 frames per second of footage, so a busy scene can take longer to export than to watch. Press **Esc** to cancel. Once the preview appears, use **Space** to play it, **Save video** to download it or **Esc** to go back to the same moment. Your active run stays paused.

The export uses the game audio mix, respects mute and leaves out the HUD. Processing is local, with no microphone, screen capture or upload. On a browser with WebCodecs and compatible encoders, the game chooses MP4 (H.264 and AAC) or WebM (VP9 or VP8 and Opus). When audio encoding is unavailable, try switching **Game audio** off. On unsupported browsers, **K** still saves a frame.

## Cars

In **Time trial** or **Full rally**, press **Q / E**, tap the shoulder buttons on a gamepad or click the arrows beside the livery name. Compare designs on the same road without losing the corner you were looking at. Starting a run uses the car you see in the preview. Click the car name above Start to change model or inspect it in the garage.

Select **Garage** or click the car name on the stage screen. Use **↑ / ↓** to compare cars at the current viewing angle. Each model records its own stage times, full rallies and best runs in this browser.

- **1300 · 54 PS** uses the original four-speed drivetrain.
- **R100 · 100 hp** is an original 1.6-litre competition tune with a light flywheel, plate differential, close five-speed gearset, 33/8 final drive and wider tyres.
- **Gordini · 113 PS** is a fictional Dacia conversion using the Renault 12 Gordini 807-20 road engine as its reference. [Renault's museum](https://theoriginals.renault.com/en/r12-gordini) lists 1,565 cc and 113 PS at 6,250 rpm. The [period specification](https://www.guide-autosport.com/guide/renault-12-gordini.php) gives 140 Nm at 4,500 rpm. The five-speed box uses the standard tooth counts and 34/9 final drive on [page 9 of FIA form 630](https://historicdb.fia.com/sites/default/files/car_attachment/1601036402/homologation_form_number_630_group_4.pdf#page=9). The R100 uses the alternate gears on that page. The two house builds use modelled torque between the published points, original suspension tuning and synthesized four-cylinder induction with mixed recordings.
- **1300 Break · 54 PS** shares the 1,289 cc engine and four-speed gearbox with the saloon. The estate carries more weight aft, has firmer rear springs and more drag. Its eight entries share one set of times and ghosts, separate from the saloons.
- **1410 Sport · 65 PS** is a two-door, front-drive coupé with a 1,397 cc engine and five gears. Choose Galben (88), Brașov (14) or Sprint (25). Try the close changes of direction at Bicaz.
- **1100 S · 53 PS DIN estimate** puts the 1,108 cc engine behind the rear axle. Four gears drive the rear wheels. Brake in a straight line and ease back onto the throttle as the car turns. Portocaliu (71) carries four lamps. Argedava (16) and Vulturul (33) add a pair of low driving lights.
- **1304 Papuc 4×4 · 68 PS** has the 1,557 cc petrol engine, five gears, a single cab and an empty steel bed. Choose Verde forestier (02), Asistență (44) or Bucegi (52). In the garage, open **Tailgate** and press **H** to drop or close the rear panel.
- **1304 R · 133 PS** is a fictional rally raid conversion of the Papuc. Choose Jar (93), Viscol (36) or Corb (58). All three share a separate record class. Open the garage tailgate to see the twin wheel carriers. Inside, five shift lights come on from 4,900 to 6,760 rpm. The co-driver’s display shows kilometres and coolant temperature.

The standard Papuc runs in rear drive. The game handles the front coupling for you. Watch the **4×2 / 4×4** indicator on gravel or in standing water. Below 34 km/h, if the axles are turning at similar speeds and grip is low, the driver engages the front axle. Ease off if a spinning rear wheel prevents engagement. The coupling releases at 40 km/h or when you pull the handbrake. These thresholds model a driver's actions in a part-time system.

The 1304 R drives all four wheels through limited-slip differentials at the front, centre and rear. Pulling the hydraulic handbrake disconnects the rear driveline, leaving the fronts under power. Release it to couple the axles again. The taller tyres, wider track, longer suspension travel and weight of the two spares change how it lands and how quickly it rotates.

On the original 1300, press **L** or select a swatch to choose Carpathian ivory (17), Tour yellow (11) or Carmin 1970 (70). Tour yellow takes inspiration from a [1978 Tour d’Europe entry](https://piataauto.md/Stiri/2023/01/Istoria-uitata-a-raliului-Tour-de-Europe-din-1978-in-care-Dacia-1300-a-concurat-pentru-prima-data-intr-o-mare-cursa-continentala/). The Romanian rally graphics and plate are original. All three entries share the same mechanical specification and record book.

Choose **Garage → Break**, then use **Q / E** to move between entries or **L** to advance. The five competition and support designs are Uzina Pitești (73), Salvamont (04), Carpați (31), Fulger (9) and Delta Dunării (24). Poșta (62), Portocaliu 1976 (76) and Vișiniu (78) have the road lamps. The graphics, competition numbers and registrations are original designs. Racks, skis, cases, parcels and other luggage are decorative. They have no effect on stage times or the mass model.

On the Salvamont and Carpați cars, the rack moves on its rubber mounts over bumps. A scrape on the bank can twist the stays, and a hard roof impact can tear the whole basket loose. The rack stays where it falls during a recovery. Restarting or beginning a new stage refits it. The eight finishes share the same handling and records even if a car loses the load.

Choose **Load bay** to raise the hatch. Press **H** or use the hatch control to close or reopen it. Drag to rotate, scroll to zoom and pan with **← / →**. Press **Q / E** or click the arrows beside the livery name to compare loads without moving the camera. Zooming in follows the opening down to the load floor. Inspect the foot pump and gauge in Fulger, the throwing ring in Delta Dunării, the tied parcels in Poșta or the coiled rope in the two mountain cars. Portocaliu 1976 shows the bare loading space.

The hatch has a separate latch and glass. A strike can break a rear quarter window independently of the adjacent door or pop the hatch. Use **Rear** or **Rear ¾** to see it closed.

Press **4** for a view between the two helmets. The notebook uses S for stânga (left) and D for dreapta (right). The first number is the same corner grade you see on the HUD. The second is the straight after that bend in metres, rounded to the nearest 5 m. The navigator turns the pages as you drive. Press **1** to return to the driver's eye. Restarting keeps the selected camera.

Open **Garage → Interior** for a close look at the cabin based on the owner's reference photo. Drag to look around or scroll to zoom. **Settings → Camera motion** controls the strength of the shake. At zero, tyre and suspension movement still affect the car. The 194 potholes repeat at fixed locations, so you can learn to avoid them. Each wheel contact can produce a separate suspension knock.

Open **Garage → Rear ¾** to see the boot lid, registration recess, fuel cap, lamp clusters and bumper from the angle of the owner's rear photograph. Press L to switch liveries and scroll to zoom. The clear lamps below the tail lights illuminate when you engage reverse.

**Settings → Graphics** defaults to **Auto** for new players. It starts at High and aims for 60 fps. If the browser falls behind, the game first relies on temporal antialiasing and can then lower the scenery resolution. The cabin, instruments and UI stay at full output resolution. Saved presets stay in effect. Choose **High** for fixed render quality or photos. The simulation always runs at 120 Hz.

Auto and High use per-pixel motion blur, depth-based contact shadows, moving banks of mist and reflections on wet roads where the graphics hardware supports floating point render targets. Look for sun breaking through the rain on the final approach to Păltiniș. Weather and traction are repeatable between runs. Medium keeps local reflections in the Dacia and skips the more expensive race effects. Low also turns off dynamic shadow maps. Use **Settings → Motion blur** to adjust the shutter independently of camera motion. Press I to check the frame rate and the current scenery resolution on Auto.

Terrain tiles share their edge vertices even where the mountains switch to a coarser mesh. This also applies to the low-detail slopes seen in water. Trees blend from individual branches into distant silhouettes as the car moves. Grass, wildflowers and sunflower rows recede plant by plant. Directional shadows fade into the broader shade of the canopy.

The cockpit and shoulder cameras have two live rear views. The Papuc’s tall door mirror shows more of the bed side and verge. The centre mirror looks through the actual rear glass of the current car. Rain and wheel spray bead on the driver’s door mirror. A side impact can bend the mount, tip the reflected view or fracture the silvered glass. Roadside service can realign the mirror. Both mirrors refresh on cuts and alternate frames in motion. The renderer simplifies distant foliage in these small views.

Hold **X** or pull the right stick down to look behind you while driving. The two interior views look over the back seat through the rear window. In the Break you can see your cargo, rain on the glass and any damage to the hatch. Hood view looks backwards from the deck and chase view moves ahead of the car. Release to return to the same driving camera.

## Stage selection

The photographs for all five stages come from the game and match the livery selected in the garage. Move the pointer across the elevation profile to see the distance, corner and slope at any point on the map. Tab to the profile for keyboard inspection. Left and right move 10 metres, up and down move 100 metres. Home and End go to the start and finish. You can inspect any stage in Full Rally. The event always starts at Bâlea.

Small groups watch from the start, the finish and selected bends. Some wave, others follow the car through a camera. They move out of danger if the car slides towards them, even in reverse or during a roll. The escape paths stay in the stage replay. Spectators cannot be hit and never slow or damage the car.

## Damage and service

Impacts can crease the bonnet or boot, crush a lamp, puncture a tyre, bend the steering, damage a damper or cause a coolant leak. Tyre pressure, wheel geometry, coolant temperature and engine power continue to change as you drive. Watch the dashboard warning and pull up the condition report with **Esc**. The report lists each repair and its cost in seconds. Taking service fixes the mechanical faults and returns the car to the road. Dented panels remain visible.

The 1100 S has the engine and radiator in the tail. The camera mix follows the rear-mounted intake, while the exhaust still points aft. A ruptured cooling pack releases a short spray of pressurised coolant from the damaged side, then vents as it heats up. Empty and submerged radiators cannot make steam. A repair seals the leak, even when a crease remains.

A hard impact can tear one end of a bumper off its mount, bend the suspension into the arch or release the bonnet or boot latch. The loose pieces bounce on rough ground. Side and rear glass fracture independently. Service secures the mounts and replaces damaged glass. The frame, radiator support and outer pressings fold around the impact. Rewinding the replay restores the panel and glass state at that instant.

A torn brake hose, damaged steering rack or bent suspension can pull the car to one side. Low oil pressure or overheating under sustained load can seize the engine. A collapsed suspension, failed transmission, destroyed engine or structural failure ends the attempt. The engine cuts out and the car coasts to a stop. The retirement screen identifies the fault. Replay, photo mode and restart remain available, but a retired run cannot be scored or repaired.

A scrape can bend a rail. A harder impact across an exposed span can tear it open on the Bâlea climb. A steep drop puts the car into a three-dimensional tumble, with automatic recovery on landing or after 6.5 seconds. Gallery and waterfall anchors stay in place. Signs, fence panels, gates and bales can break loose. Larger trees, boulders and buildings can stop the car. Replays restore the state of the road and loose debris as you scrub back and forth.

On the Păltiniș and Cheile Bicazului bridges, the steel rails and intermediate posts can break separately. The abutments stay fixed. If a car goes over, the wheels still on the deck support it until they leave the kerb. In the river, drag, current and buoyancy act at separate points on the body. The Break has two extra displacement samples under the extended roof. A quick splash drains away. Keeping a running engine’s air intake submerged can end the run. The retirement photo and replay preserve the stranded car. These effects use the surveyed channel and a simplified estimate of air trapped in the body.

Recovering with Backspace costs five seconds and leaves the damage intact. A full rally carries unrepaired damage and tyre wear forward to the next start. Restarting a stage restores the car to its condition at the start of that stage. The damage thresholds and repair times are gameplay estimates.

## Photo mode

Press **O** during a stage or select **Photo mode** from Pause. The clock stops. The five cameras check the sightline against the hills, trees and buildings. Drag to orbit, scroll to move closer, and hold Shift while dragging to reframe. The keyboard equivalents are WASD, Q and E, and Shift with WASD. Press C or 1–5 to change viewpoint. Use the on-screen arrows or navigate the controls with up and down and adjust with left and right.

Use a slower shutter to blur passing scenery or select Freeze to stop wheel motion. A wide aperture softens the background. The gold line tracks the exposure as the camera averages 41 samples. The camera uses a single view on graphics hardware without floating point colour buffers. H hides the controls, R resets the composition and K saves a clean JPEG at the current rendering dimensions. Esc returns to Pause. P resumes the drive. The previous graphics preset is restored on exit.

## Development

Use Node.js 22.12 or newer. Run `npm ci` and `npm run dev` from the project directory. Follow the local URL printed by Vite.

- `npm test` exercises the car geometry, route and driving logic.
- `npm run build` creates a static website in `dist/` for a domain root or a project subdirectory.
- `npm run portable` rebuilds the offline HTML file from source.

For Cloudflare Pages, connect your fork, use `main` for production, select the repository root, set the build command to `npm run build` and publish `dist`. Use Node.js 24. Only the files inside `dist/` go to the web host. The larger offline file stays in `release/`.

For a visual check, open `/tools/drive.html` on the development server. Press 1–5 to change stages, C for cameras, S for a four-point survey, B for a short performance check, G for a fixed rolling start, Space to drive, J to cycle through exterior details and H for a clear view. Append `?paint=tour` to see the yellow entry. Press P to measure individual passes or Y to compare the cabin view against a full scene render. This page leaves player records alone.

Register new cars in `src/cars/index.js`. Each needs a unique results ID, a dynamics profile, camera and lighting settings, and cockpit and exterior factories. The title, garage and chase view use the same exterior.

The 1300 Break shares its engine recordings with the standard saloon. The open load bay adds a pair of broad resonances near 61 and 127 Hz and short stereo reflections to engine and road sounds. These are estimates based on the 3D cabin dimensions, informed by [vehicle interior cavity research](https://cdn.mediavalet.com/usva/roush/--HHbNQdD0uJED_AFqazIA/-ZCJLpegHEuv-aov-CXbbw/Original/CAEInteriorCavityModelVal.pdf), without acoustic measurements of a period Dacia. A loose tailgate admits wind and dampens the resonances. The rear suspension and latch motion trigger the trim rattle and closing sounds. The rain recording stays on a separate channel.

River entry uses layered effects generated with Sound, triggered by the first sections of bodywork to hit the water. Running water follows the channel around the listener. Coolant pressure, temperature and submersion control the sound and visible plume from a split radiator.

OpenAI Sound supplied 28 generated effects. The in-game mix uses 73 cues edited from those sources, all in one local 24 kHz PCM bank. The engine sounds are interpretations. Eleven loops follow the firing rate of the four-cylinder engines, with throttle and transmission load controlling the balance of intake, exhaust and valve noise. Gear whine follows the driven axle through wheelspin and lockup. The stereo roof rain keeps its pitch and bypasses the vehicle compressor. Gravel and spray follow contact at each wheel arch. Settings provides separate engine, tyre and weather levels. The same mix runs in replays and exported clips. See [audio credits](public/audio/credits.txt).

The simulation runs at 120 Hz. Four contact patches sample the same road, depressions and water levels used by the scenery. Each wheel has its own load, speed, steering angle and combined longitudinal and lateral grip. The handbrake acts on the rear wheels. The sprung body responds to axle travel and weight transfer. Beyond the shoulder, all four tyres sample the surrounding ground. Momentum carries the car over the verge and you can steer back wherever the ground allows. To finish a stage, drive between the timing posts. Tyre and suspension parameters are driving approximations.

### Running gear

The 120 Hz simulation resolves seven vertical degrees of freedom in four substeps. Each spring acts between its wheel and its moving body mount. The front wishbones move independently. The 1300's rear beam tilts as a unit. The 1100 S has independent rear swing axles and discs at all four corners. The pickup has a driven live rear axle on leaf springs. Its two propshaft sections, pinion and spring shackles move with the rear hubs. The dampers have separate bump and rebound curves. A tyre has to travel to build cornering force. Airborne wheels cannot generate traction. Heat in each tyre, disc and drum follows the work done there and dissipates in air and water. Rack effort varies with pneumatic trail, scrub radius, wheel load and slip. The 1300 uses 3½ turns lock to lock. The R100 and Gordini have quicker steering.

[FIA form 5496, pages 2, 4 and 11](https://historicdb.fia.com/sites/default/files/car_attachment/1601048701/homologation_form_number_5496_group_a_0.pdf#page=2) gives the 860 kg Dacia with spare wheel and no fuel, the 50 L tank, suspension layout and component photos. The [Renault 12 technical review](https://www.todomecanica.com/component/k2/download/1912_f22b45121d2404b65014284e1fbc5071.html) lists 525 kg front and 375 kg rear in running order for the related saloon, a 20 to 1 rack and 3½ turns. Its axle split provides the baseline estimate. The simulated Dacia starts each stage with 18 L and two occupants totalling 150 kg. Component positions and masses determine loaded balance, centre of gravity and yaw inertia. Fuel use updates them in motion. Engine installation masses, spring and damping rates, thermal response, and individual tyre curves are estimates. Earlier personal bests stay in browser storage under their original physics versions.

### Wet stages

On Bâlea the water near 59 m reaches the right tyres first. A deeper pool near 149 m covers both wheel tracks. Carrying speed into this bend can make the front wash wide. Braking and adding steering at the same time competes for the remaining grip. The force on a single side pulls the car towards that puddle. Each wheel displaces water and the trailing wheel can follow the cleared strip until it refills. Tyre noise, stereo splashes, spray and the replay follow the wheel contacts.

A shared road survey supplies water coverage in the shader and standing depth in the simulation. The simulation computes the load supported by water from depth, surface, wheel load and ground speed. Grip returns over several steps. These are game tuning choices informed by [NHTSA’s wet-road tyre study](https://www.nhtsa.gov/sites/nhtsa.gov/files/nadssae_paper2006010559.pdf#page=3) and [the Berkeley tyre friction study](https://horowitz.me.berkeley.edu/Publications_files/All_papers_numbered/116c_Clays_Tire_friction_ACC01.pdf#page=2). The values are estimates for this game.

High, Auto and Medium update the road reflection every frame. Low uses environmental lighting. Physics runs identically at all settings. Bâlea, Păltiniș and the full rally keep the previous times in browser storage under their original keys and start new comparisons for the revised handling. Mărișel keeps its existing best time.

To check the reflection in motion, open [the Bâlea test bend](/tools/drive.html?stage=balea&s=131&speed=21&frames=52&cam=2&paint=ruby) on the development server and press **W**. It compares the mirror and main camera on the shared tangent plane. Press **G** to repeat the run without the diagnostic.

Use `node tools/telemetry.mjs --bench --break` for the estate acceleration and braking checks. Run `node tools/telemetry.mjs` for acceleration and stopping distances on level surfaces, then five deterministic drives. To change the test driver's target speed, pass metres per second as the first argument.

### Workshop

The open garage uses the [Empty Workshop](https://polyhaven.com/a/empty_workshop) panorama by Sergej Majboroda (CC0) for illumination, reflections and the view beyond the concrete floor. The front, side and rear elevations keep a neutral background for checking proportions. Engine and load bay views have separate latch sounds. The road audio slider and mute control apply to both.

Garage → Engine opens the rear engine lid on the 1100 S and the bonnet on the front-engine cars. Use **H** to lower and raise it. Hold W to rev in neutral. Switching the livery preserves engine speed. The engine mounts respond to crank motion, the pump fan turns with the engine and the rev limit follows the selected car. Garage → Underside shows the driveline, steering links and suspension through their operating range. Hold A or D to turn the steering. Hold S in this view to cycle the four test pads. Drag to turn, scroll to zoom and use the left and right arrows to move along the car. The readout shows the calculated static axle loads with crew and 18 litres of fuel. Loads are rounded separately.

The parts are original, hand-built approximations. The [1969 standard specification](https://lege5.ro/Gratuit/g44dcnjz/hotararea-nr-2368-1969-privind-stabilirea-preturilor-cu-amanuntul-la-autoturismul-de-oras-dacia-1300-standard?pid=8593887), RAR Botoșani [underbody](https://www.botosaneanul.ro/assets/uploads/media-uploader/pozearticole/2/340934.jpg) and [engine photographs](https://www.botosaneanul.ro/assets/uploads/media-uploader/pozearticole/2/340935.jpg), [FIA 5496, pages 11–13](https://historicdb.fia.com/sites/default/files/car_attachment/1601048701/homologation_form_number_5496_group_a_0.pdf#page=11) and [Artcurial’s 1971 R12 Gordini](https://www.artcurial.com/ventes/2138/lots/124-a) guided placement. The R100 has open intake trumpets and a sump shield. The Gordini swap uses two twin-choke carburettors with filters. These builds include estimated routing, mounting clearances, weights, trim and paint. The garage uses a free-rev torque estimate and the same ride solver and steering rack as the road.

## Car references

Use **Garage → Side** for a perspective-free profile. The model was hand-built in Three.js using the wheel centres to scale a [1973 Motor side photograph](https://f.magazynauto.pl/magazynauto_prod_2023_01/16737320324ef8a1-dacia-1300-bok-lewy.jpg). The [road test](https://magazynauto.pl/wiadomosci/ocena-testowa-motoru-dacia-1300,aid,2781) and [dimensioned drawing](https://f.magazynauto.pl/magazynauto_prod_2023_01/1673732037111a69-dacia-1300-przekroje-z-wymiarami.jpg) informed the pillars, rising roof and boot. The [FIA homologation sheet](https://historicdb.fia.com/sites/default/files/car_attachment/1601048701/homologation_form_number_5496_group_a_0.pdf#page=2) supplied dimensions including the 2,441 mm wheelbase and 1,312 mm track. The rally trim, livery, tyres and driving setup are interpretations.

The Break has separate rear pressings, cargo floor, quarter windows, opening rear door, vertical lamp stacks and a left-side filler. The reference was the [preserved 1976 estate](https://daciarosie.ro/colectie/dacia76/), including its documented original orange colour. [AutoCentrum](https://www.autocentrum.pl/dane-techniczne/dacia/1300/kombi/silnik-benzynowy-1.3-54km-1969-1979/) lists 4,400 × 1,636 × 1,455 mm and 960 kg. The game treats that as full-tank mass before the crew. The [service manual](https://ro.scribd.com/doc/218886675/DACIA-1300-Service-manual-A-Generalitati) gives a related estate’s 520/425 kg axle weights and 1,935 mm open height. We used that distribution as a guide. With two 75 kg occupants and 18 L of fuel, the solver starts at 1,086 kg, 56.4% over the front axle. Mass placements, suspension rates and drag are estimates.

The Carmin 1970 finish has pressed steel wheels, chrome caps, a single door mirror and the two main headlamps. The 12 replica views informed the window openings, door proportions, wheel arches and front and rear trim. The yellow full-size car supplied a second check on the rear panel. The simulation uses the same rally powertrain and handling for all three finishes.

The door skins, bonnet and headlamp lens profiles incorporate cross-sections of [Renault 12 by boitaloran](https://sketchfab.com/3d-models/renault-12-f8c26a68a3dd45b492d6d9a33cda6fcd) under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), obtained via the [Objaverse database](https://huggingface.co/datasets/allenai/objaverse) ([ODC-By](https://opendatacommons.org/licenses/by/1-0/)). The samples in [stampings.js](src/cars/dacia1300/stampings.js) were scaled to the axles, resampled, smoothed and fitted to the Dacia. The game builds its surfaces locally and does not need the donor mesh or the reference photographs.

### Sport, 1100 S and Papuc references

All three have original body surfaces, instruments, running gear and liveries. The model years name the configurations portrayed in the game. Power and dimensions anchor the models. The intermediate torque curves, tyre and suspension values, parts placement, wear, colours and competition equipment are interpretations. The weight in the garage includes the crew and stage fuel.

- **1410 Sport (1988)** uses the [long-door example in the Dacia Roșie collection](https://daciarosie.ro/colectie/sport/) for the roof, side glass, trim and cockpit. The [Retromobil account](https://daciaclasic.ro/2015/02/25/o-prima-dacia-sport-a-devenit-vehicul-istoric/) and [technical profile in Ziua Cargo](https://www.ziuacargo.ro/articole/dacia-sport-176370.html/) informed the engine and five-speed option. The body follows the shortened floor described in the Ziua Cargo article, 200 mm out of the saloon's wheelbase and 4.15 m overall. The [1988 1410 Sport data](https://www.automobile-catalog.com/car/1988/52670/dacia_1410_sport.html) gives the same 2.24 m. The 2.44 m printed in the article's own table is the saloon figure. Published heights range from 1.295 to 1.37 m, and the model stands 1.35 m tall as measured from side photographs. Times set on the earlier 2.44 m car stay in storage under their own class.
- **1100 S (1971)** takes its body, clamshell front lid, lamps and engine cover from [photographs of surviving cars](https://commons.wikimedia.org/wiki/Category:Dacia_1100S) and uses the [period sporting specification](https://romaniancar.com/dacia-1100-s/), [1100 dimensions](https://www.automarket.ro/stiri/dacia-40-povestea-daciei-1100-14161.html), [Retromobil history](https://daciaclasic.ro/istoric-3/) and [preserved 1100 interior](https://daciarosie.ro/colectie/dacia1100/). [Romanian Car](https://romaniancar.com/en/dacia-1100-s/) identifies the competition engine as the 688-09. The related [8 S engine data](https://www.automobile-catalog.com/car/1969/2923970/renault_8_s.html) lists 60 gross and 53 PS net. The game uses 53 PS and 81 Nm as an installed-engine estimate, with the longer of the [two 1100 finals allowed in Dacia Revival](https://fras.ro/ro/wp-content/uploads/Regulament-Tehnic-Dacia-Revival-2021_1.pdf#page=8). A solo driver and 18 litres of fuel are used for the standing kilometre comparison. Rallies and trials carry two people. The previous 1100 S timing class stays in storage. The related [Renault 8 axle loads](https://www.kfz-tech.de/Engl/Hersteller/Renault/RenaultR8.htm) and [gearing](https://www.motor-car.net/renault/item/11666-renault-8-1962-73) informed the weight distribution and transmission.
- **1304 Papuc (2002)** follows the petrol 106-10 and 51 C configuration in the [Dacia Pick-Up repair manual](https://manualzz.com/doc/53328478/dacia-pick-up-repair-manual). The bumpers, rubbing strips, lamps, tailgate and scripts follow the [factory photograph of the petrol 4×4](https://autolatest.ro/wp-content/uploads/2023/08/sri7r68it6.jpg) and [single-cab photographs](https://commons.wikimedia.org/wiki/Category:Dacia_1304_Pick-Up_(1998_-_2004)). Other references include the [single-cab front end](https://s.yauto.cz/m/o/51186/2689448/Dacia_Pickup_DACIA_1304_1_6_50kW_4x_1.jpg), [cab](https://www.dezmembrari.ro/img-anunturi/Vand-Dacia-1304-avariat-19-septembrie-2013-4.JPG) and [history of the 4×4 and speed limit](https://romaniancar.com/en/dacia-pick-up/).
- **1304 R** uses the [Renault Twingo RS specification sheet](https://www.planetedacia.com/UserFiles/files/doc/Carac_Twingo_RS_aout_2008_FR.pdf) for the 1,598 cc 16-valve engine’s 133 PS at 6,750 rpm and 160 Nm at 4,400 rpm. The longitudinal installation, five-speed gearbox, remaining torque curve, weights, differential settings and suspension are game estimates.

The front lamps of these three cars are modelled as optics: a ray through the ribbed glass meets a parabolic mirror and either the bulb at its focus or the sky, so the reflector fills with the bulb's colour from ahead and clears to silver from the side. The 1410 Sport has bare lamps recessed in its black moulding and the yellow bulbs of the Dacia Roșie car. The 1100 S has rolled chrome bezels straight on the paint, checked against the [standard 1100 in the same collection](https://daciarosie.ro/colectie/dacia1100/) for size and height. The pickup has flush lamps with thin seals and amber bulbs behind clear glass, checked against a [close view of a 1304](https://commons.wikimedia.org/wiki/File:Dacia_1304_Pick-Up_Single_Cab_Napred.jpg).

## Art and credits

Replay clip export uses the unmodified [Mediabunny 1.66.8 source package](https://registry.npmjs.org/mediabunny/-/mediabunny-1.66.8.tgz) under the [Mozilla Public License 2.0](https://www.mozilla.org/MPL/2.0/). The portable game includes the license text.

The original articulated spectators use new clothing, gait and camera poses. I reprojected the head surfaces from Grab3D’s [Human Head](https://grab3d.com/models/anatomy/human-head/) and [Woman Base Mesh](https://grab3d.com/models/characters/woman-base-character/) (CC0) onto new, lower-resolution meshes. See [the spectator credits](public/people/credits.txt).

The Transfăgărășan route is a hand-built interpretation of the Bâlea climb. Local elevation samples and satellite-derived ground cover shape the mountains beyond the road cut. The 90 m avalanche gallery shades the road, shelters each tyre patch from the shower, alters the acoustics and lets existing drops drain from the glass.

On Păltiniș, compacted wheel paths and loose gravel change each tyre’s grip and suspension travel. An 18 m bridge carries the forestry road over a stream. Listen for the water changing sides and the two axles passing over the expansion joints. The revised Bâlea and Păltiniș stages and the full rally use separate records. Earlier times stay in browser storage.

**Cheile Bicazului** drops 133 metres through 3.07 km of tarmac. The arched tunnel near Lacul Roșu changes the sound of the engine, dries the road and blocks the light. The river switches sides under a stone bridge. The parapets can break on impact. The gorge uses hand-built limestone faces and a shadow map computed from those faces.

**Dobrogea** runs 3.49 km on pale gravel through the Tulcea hills above Lake Razim. A dry crosswind carries fine dust across the fields. Straw bales, trellises and painted farm fences react to impacts. The sunflower plots, village gardens and small reed-roofed houses are original placements. The landscape draws on [Raliul Deltei](https://www.automarket.ro/cnr/reportaj-raliul-deltei-2013-i-cupa-dacia-klar-51378.html) and the [traditional homestead at Enisala](https://www.icemtl.ro/obiective/muzeul-satului-nord-dobrogean-enisala/).

The five-stage rally has its own record. Earlier individual stage times stay with their routes and cars.

Contains modified Copernicus Sentinel data 2024. The GLO-30 elevation model was produced using Copernicus WorldDEM-30 © DLR e.V. 2010-2014 and © Airbus Defence and Space GmbH 2014-2018 provided under COPERNICUS by the European Union and ESA&#59; all rights reserved. See the [terrain credits](public/topography/credits.txt) for scene IDs and processing details.

The title uses the live Dacia on a short, fully modelled forest liaison road. The route selection and stage loading photographs show each playable paint on all five stages. Woven start and finish banners, Romanian flags, timing boards and straw barriers mark the control areas. Each road carries on beyond the timing line. Poly Haven supplied CC0 scans, environment maps and a distant Alpine skyline. Individual sources are listed in [ground credits](public/ground/credits.txt), [road credits](public/road/credits.txt) and [environment credits](public/env/credits.txt). The portable file embeds these credits and the Three.js and font licenses.
