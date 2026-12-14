// FixSonic topic base: devices, folders, items, apps and topic lists.
// d = device tab, f = folder, ph = phase, n = name, c = videos on the channel,
// ex = example uploaded titles, p = topic groups [[group, [{ t: title, u: uploaded titles, v: note }]]].
const topics = [
  {
    d: "PS5",
    folders: [
      {
        f: "PS5 system",
        ph: 1,
        dev: ["PS5"],
        items: [
          {
            n: "Won't turn on / power",
            c: 0,
            ex: [],
            ic: "power",
            p: [
              [
                "Won't turn on",
                [
                  {"t":"PS5 won't turn on at all (no light, no beep)","u":[],"v":"very common"},
                  {"t":"PS5 beeps once but won't turn on","u":[],"v":""},
                  {"t":"PS5 beeps 3 times and shuts itself off","u":[],"v":""},
                  {"t":"PS5 blue light of death (blinking blue, never turns white)","u":[],"v":"very common"},
                  {"t":"PS5 white light blinking then turns off","u":[],"v":""},
                  {"t":"PS5 turns on then shuts off right away","u":[],"v":""},
                  {"t":"PS5 won't turn on after a power outage or storm","u":[],"v":""},
                  {"t":"PS5 Slim won't turn on","u":[],"v":""},
                  {"t":"PS5 Pro won't turn on","u":[],"v":""},
                  {"t":"PS5 power button not working, turn it on with the DualSense instead","u":[],"v":""},
                  {"t":"Lost the PS5 power cable? Which cable works (IEC C7 figure-8)","u":[],"v":""}
                ]
              ],
              [
                "Turns off or restarts by itself",
                [
                  {"t":"PS5 keeps turning off by itself while playing","u":[],"v":"very common"},
                  {"t":"PS5 says it wasn't turned off properly every time it starts","u":[],"v":""},
                  {"t":"PS5 turns on by itself (HDMI Device Link and Remote Play)","u":[],"v":""},
                  {"t":"Hard reset a frozen PS5 (hold power, unplug, wait 20 minutes)","u":[],"v":"Sony's own fix"}
                ]
              ],
              [
                "Rest mode",
                [
                  {"t":"PS5 won't wake up from rest mode (stuck on orange light)","u":[],"v":""},
                  {"t":"PS5 orange light keeps blinking and won't stop","u":[],"v":""},
                  {"t":"PS5 games freeze or crash after waking from rest mode","u":[],"v":""},
                  {"t":"PS5 rest mode settings: downloads, charging and USB power","u":[],"v":"changed in 2026 update"},
                  {"t":"Turn off the PS5 completely instead of rest mode","u":[],"v":""}
                ]
              ],
              [
                "Safe Mode",
                [
                  {"t":"Start the PS5 in Safe Mode (hold power until the 2nd beep)","u":[],"v":""},
                  {"t":"PS5 stuck in a Safe Mode loop, keeps saying connect the controller","u":[],"v":""},
                  {"t":"PS5 won't go into Safe Mode","u":[],"v":""},
                  {"t":"PS5 stuck on \"Repairing console storage\" after a power cut","u":[],"v":""},
                  {"t":"PS5 light colours explained (blue, white, orange, red)","u":[],"v":""}
                ]
              ]
            ]
          },
          {
            n: "Display and HDMI",
            c: 0,
            ex: [],
            ic: "tv",
            p: [
              [
                "No picture",
                [
                  {"t":"PS5 no signal on the TV (light is on, screen black)","u":[],"v":"very common"},
                  {"t":"PS5 black screen after the PlayStation logo","u":[],"v":""},
                  {"t":"PS5 black screen after waking from rest mode","u":[],"v":""},
                  {"t":"PS5 has sound but no picture","u":[],"v":""},
                  {"t":"PS5 HDMI port not working (bent pins, loose port)","u":[],"v":""},
                  {"t":"PS5 won't display on a monitor","u":[],"v":""},
                  {"t":"Change PS5 resolution from Safe Mode when the screen stays black","u":[],"v":""}
                ]
              ],
              [
                "Picture problems",
                [
                  {"t":"PS5 screen flickering or going black for a second","u":[],"v":""},
                  {"t":"PS5 green screen or wrong colours","u":[],"v":""},
                  {"t":"PS5 screen too big or cut off at the edges (adjust display area)","u":[],"v":""},
                  {"t":"PS5 HDR looks washed out, set up HDR correctly","u":[],"v":""},
                  {"t":"PS5 4K not working, stuck at 1080p","u":[],"v":""},
                  {"t":"PS5 120Hz not working on a 120Hz TV","u":[],"v":""},
                  {"t":"Turn on VRR on PS5 (and why it's greyed out)","u":[],"v":""},
                  {"t":"PS5 Pro: turn PSSR and Enhanced PSSR Image Quality on or off","u":[],"v":"Sept 2026 update made it default"}
                ]
              ],
              [
                "TV and capture",
                [
                  {"t":"Turn off HDCP on PS5 for a capture card or elgato black screen","u":[],"v":""},
                  {"t":"PS5 turns the TV on by itself, turn off HDMI Device Link","u":[],"v":""},
                  {"t":"Best TV settings for PS5 (Game Mode, ALLM, 4K 120)","u":[],"v":""},
                  {"t":"Which HDMI cable does the PS5 need for 4K 120Hz","u":[],"v":""}
                ]
              ]
            ]
          },
          {
            n: "Sound",
            c: 0,
            ex: [],
            ic: "sound",
            p: [
              [
                "No sound",
                [
                  {"t":"PS5 no sound on the TV","u":[],"v":"very common"},
                  {"t":"PS5 no sound through the soundbar or receiver (HDMI ARC / eARC)","u":[],"v":""},
                  {"t":"PS5 sound cutting out or crackling","u":[],"v":""},
                  {"t":"PS5 no game sound in headphones but chat works","u":[],"v":""},
                  {"t":"PS5 sound delay, audio out of sync","u":[],"v":""}
                ]
              ],
              [
                "Headphones and mic",
                [
                  {"t":"Connect AirPods or Bluetooth earbuds to PS5 (and why they won't pair)","u":[],"v":""},
                  {"t":"PS5 headset not working when plugged into the DualSense","u":[],"v":""},
                  {"t":"PS5 headset mic not working","u":[],"v":""},
                  {"t":"PS5 controller mic always on, mute it","u":[],"v":""},
                  {"t":"PS5 USB headset not detected","u":[],"v":""}
                ]
              ],
              [
                "Settings",
                [
                  {"t":"Turn on 3D Audio on PS5 and adjust the profile","u":[],"v":""},
                  {"t":"Change PS5 audio output (TV, headphones, optical)","u":[],"v":""},
                  {"t":"Turn off the PS5 controller speaker","u":[],"v":""},
                  {"t":"PS5 party chat volume too low, balance game and chat","u":[],"v":""}
                ]
              ]
            ]
          },
          {
            n: "Wi-Fi and online connection",
            c: 0,
            ex: [],
            ic: "wifi",
            p: [
              [
                "Can't connect",
                [
                  {"t":"PS5 won't connect to Wi-Fi","u":[],"v":"very common"},
                  {"t":"PS5 can't find my Wi-Fi network (5GHz not showing)","u":[],"v":""},
                  {"t":"PS5 Wi-Fi keeps disconnecting","u":[],"v":""},
                  {"t":"PS5 connected to Wi-Fi but no internet","u":[],"v":""},
                  {"t":"PS5 can't connect to hotel or college Wi-Fi (sign-in page)","u":[],"v":""},
                  {"t":"PS5 can't connect to a phone hotspot","u":[],"v":""}
                ]
              ],
              [
                "Slow and lag",
                [
                  {"t":"PS5 download speed very slow, make it faster","u":[],"v":""},
                  {"t":"PS5 high ping and lag in online games","u":[],"v":""},
                  {"t":"Best DNS settings for PS5","u":[],"v":""},
                  {"t":"Change PS5 MTU setting","u":[],"v":""},
                  {"t":"PS5 Wi-Fi vs LAN cable, connect with Ethernet","u":[],"v":""}
                ]
              ],
              [
                "NAT and servers",
                [
                  {"t":"PS5 NAT type failed","u":[],"v":"very common"},
                  {"t":"Change NAT type on PS5 from Type 3 to Type 2","u":[],"v":""},
                  {"t":"PS5 port forwarding and UPnP setup","u":[],"v":""},
                  {"t":"Check PSN server status from your PS5","u":[],"v":""},
                  {"t":"PS5 party chat not working, can't hear friends (NAT)","u":[],"v":""}
                ]
              ]
            ]
          },
          {
            n: "Storage and downloads",
            c: 0,
            ex: [],
            ic: "disk",
            p: [
              [
                "Storage full",
                [
                  {"t":"PS5 storage full, free up space fast","u":[],"v":"very common"},
                  {"t":"PS5 storage full but nothing installed (system data)","u":[],"v":""},
                  {"t":"How much storage does PS5, PS5 Slim and PS5 Pro really have","u":[],"v":""},
                  {"t":"PS5 can't install game, not enough free space","u":[],"v":""},
                  {"t":"Delete games and apps on PS5","u":[],"v":""}
                ]
              ],
              [
                "Extra storage",
                [
                  {"t":"Install an M.2 SSD in PS5 (original, Slim, Pro)","u":[],"v":""},
                  {"t":"PS5 M.2 SSD not recognised or not supported","u":[],"v":""},
                  {"t":"PS5 M.2 SSD needs a heatsink? (overheating warning)","u":[],"v":""},
                  {"t":"Use a USB external drive on PS5 (store vs play)","u":[],"v":""},
                  {"t":"PS5 external drive not detected","u":[],"v":""},
                  {"t":"Move games between PS5 internal storage, M.2 and USB","u":[],"v":""}
                ]
              ],
              [
                "Downloads and installs",
                [
                  {"t":"PS5 download stuck or paused","u":[],"v":"very common"},
                  {"t":"PS5 game stuck on \"Queued for download\"","u":[],"v":""},
                  {"t":"PS5 game stuck on \"Copying\" or installing","u":[],"v":""},
                  {"t":"PS5 download not working in rest mode","u":[],"v":""},
                  {"t":"PS5 game says \"Waiting to download\" after a disc install","u":[],"v":""},
                  {"t":"PS5 disc not reading or disc drive making noise","u":[],"v":""},
                  {"t":"PS5 eject a stuck disc","u":[],"v":""},
                  {"t":"PS5 Digital or Slim: attach the disc drive and pair it online","u":[],"v":""},
                  {"t":"Rebuild the PS5 database","u":[],"v":""}
                ]
              ]
            ]
          },
          {
            n: "System updates",
            c: 0,
            ex: [],
            ic: "update",
            p: [
              [
                null,
                [
                  {"t":"PS5 system update failed or stuck","u":[],"v":"very common"},
                  {"t":"Update the PS5 with a USB drive (PS5/UPDATE folder)","u":[],"v":""},
                  {"t":"Update the PS5 in Safe Mode","u":[],"v":""},
                  {"t":"PS5 update stuck at 0% or not downloading","u":[],"v":""},
                  {"t":"PS5 games crashing after system update 26.07-14.23.00","u":[],"v":"Nov 2026","hot":true},
                  {"t":"Check the PS5 system software version","u":[],"v":""},
                  {"t":"Turn off PS5 automatic system updates","u":[],"v":""},
                  {"t":"Reinstall PS5 system software (keep data or full wipe)","u":[],"v":""},
                  {"t":"PS5 new features in the latest update (what changed)","u":[],"v":""},
                  {"t":"Update the DualSense controller firmware","u":[],"v":""}
                ]
              ]
            ]
          },
          {
            n: "Performance and heat",
            c: 0,
            ex: [],
            ic: "heat",
            p: [
              [
                null,
                [
                  {"t":"PS5 overheating warning","u":[],"v":"very common"},
                  {"t":"PS5 fan very loud","u":[],"v":""},
                  {"t":"Clean dust out of a PS5 (original and Slim)","u":[],"v":""},
                  {"t":"PS5 vertical or horizontal: which is better for heat","u":[],"v":""},
                  {"t":"PS5 games lagging or stuttering (frame drops)","u":[],"v":""},
                  {"t":"PS5 menu slow and laggy, fix it","u":[],"v":""},
                  {"t":"PS5 performance mode vs resolution mode, which to pick","u":[],"v":""},
                  {"t":"PS5 Pro: Game Boost and PS5 Pro Enhanced explained","u":[],"v":""},
                  {"t":"PS5 coil whine or buzzing noise","u":[],"v":""}
                ]
              ]
            ]
          },
          {
            n: "Settings",
            c: 0,
            ex: [],
            ic: "gear",
            p: [
              [
                "Must-change settings",
                [
                  {"t":"Best PS5 settings to change right away","u":[],"v":""},
                  {"t":"Set PS5 games to always start in performance mode","u":[],"v":""},
                  {"t":"Turn off PS5 trophy videos and screenshots to save space","u":[],"v":""},
                  {"t":"Change PS5 capture button shortcuts","u":[],"v":""},
                  {"t":"Transfer PS5 screenshots and clips to your phone or USB","u":[],"v":""}
                ]
              ],
              [
                "Reset and transfer",
                [
                  {"t":"Factory reset a PS5 (before selling)","u":[],"v":""},
                  {"t":"Transfer data from PS4 to PS5","u":[],"v":""},
                  {"t":"Transfer data from an old PS5 to a new PS5 or PS5 Pro","u":[],"v":""},
                  {"t":"Back up a PS5 to a USB drive","u":[],"v":""}
                ]
              ],
              [
                "Remote Play and media",
                [
                  {"t":"Set up PS5 Remote Play on a phone or PC","u":[],"v":""},
                  {"t":"PS5 Remote Play not working or laggy","u":[],"v":""},
                  {"t":"Turn off PS5 notifications and pop-ups during games","u":[],"v":""},
                  {"t":"Change the PS5 language and region of the system","u":[],"v":""}
                ]
              ]
            ]
          },
          {
            n: "Error codes",
            c: 0,
            ex: [],
            ic: "alert",
            p: [
              [
                "Game and app",
                [
                  {"t":"PS5 error CE-108255-1 (app crashed)","u":[],"v":"very common","hot":true},
                  {"t":"PS5 error CE-100005-6 (can't read disc or data)","u":[],"v":""},
                  {"t":"PS5 error CE-107857-8 (data corrupted)","u":[],"v":""},
                  {"t":"PS5 error CE-100095-5 (error running the app)","u":[],"v":""},
                  {"t":"PS5 error CE-106439-3 (application error)","u":[],"v":""},
                  {"t":"PS5 error CE-107527-2 (installation failed)","u":[],"v":""},
                  {"t":"PS5 error CE-107872-5 (not enough storage)","u":[],"v":""},
                  {"t":"PS5 error CE-107928-7 (game stopped downloading)","u":[],"v":""},
                  {"t":"PS5 error CE-110538-8 (Blu-ray disc read failed)","u":[],"v":""}
                ]
              ],
              [
                "Network and server",
                [
                  {"t":"PS5 error NW-102216-2 (connection error)","u":[],"v":""},
                  {"t":"PS5 error NW-102636-8 (connection timed out)","u":[],"v":""},
                  {"t":"PS5 error NW-102417-5 (network timed out)","u":[],"v":""},
                  {"t":"PS5 error NW-102307-3 (communication error)","u":[],"v":""},
                  {"t":"PS5 error WV-109145-0 (can't connect to the internet)","u":[],"v":""},
                  {"t":"PS5 error CE-105799-1 (can't connect to the server)","u":[],"v":""},
                  {"t":"PS5 error NP-102947-3 (internet too slow to update)","u":[],"v":""}
                ]
              ],
              [
                "System and update",
                [
                  {"t":"PS5 error SU-101337-5 (console didn't start properly)","u":[],"v":""},
                  {"t":"PS5 error CE-113338-9 (system update error)","u":[],"v":""},
                  {"t":"PS5 error CE-118446-4 (problem updating the system)","u":[],"v":""},
                  {"t":"PS5 error WS-116522-7 (system update failed)","u":[],"v":""},
                  {"t":"PS5 error CE-107520-5 (install the latest system software)","u":[],"v":""},
                  {"t":"Find the error history on PS5","u":[],"v":""}
                ]
              ]
            ]
          }
        ]
      },
      {
        f: "Controllers and accessories",
        ph: 1,
        dev: ["PS5"],
        items: [
          {
            n: "DualSense controller",
            c: 0,
            ex: [],
            ic: "pad",
            p: [
              [
                "Connecting",
                [
                  {"t":"PS5 controller not connecting (blinking blue light)","u":[],"v":"very common"},
                  {"t":"Reset the DualSense with the back reset button","u":[],"v":""},
                  {"t":"PS5 controller keeps disconnecting","u":[],"v":""},
                  {"t":"Connect a second DualSense to PS5","u":[],"v":""},
                  {"t":"Turn on the PS5 with no controller working (PS5 app or buttons)","u":[],"v":""},
                  {"t":"PS5 controller orange light blinking non-stop","u":[],"v":""},
                  {"t":"DualSense three white lights flashing when turned on","u":[],"v":""}
                ]
              ],
              [
                "Charging and battery",
                [
                  {"t":"PS5 controller not charging","u":[],"v":""},
                  {"t":"PS5 controller battery drains fast, make it last longer","u":[],"v":""},
                  {"t":"Charge the DualSense in rest mode","u":[],"v":""},
                  {"t":"PS5 controller won't turn on","u":[],"v":""}
                ]
              ],
              [
                "Sticks and buttons",
                [
                  {"t":"PS5 controller drift, fix it","u":[],"v":"very common"},
                  {"t":"PS5 controller buttons not working (X, R2, touchpad)","u":[],"v":""},
                  {"t":"PS5 controller adaptive triggers stuck or not working","u":[],"v":""},
                  {"t":"PS5 controller haptics too strong, turn down vibration","u":[],"v":""},
                  {"t":"Remap buttons on the DualSense","u":[],"v":""},
                  {"t":"DualSense touchpad not working","u":[],"v":""}
                ]
              ],
              [
                "Lights and audio",
                [
                  {"t":"Turn off the DualSense light bar or dim it","u":[],"v":""},
                  {"t":"PS5 controller headphone jack not working","u":[],"v":""}
                ]
              ]
            ]
          },
          {
            n: "DualSense Edge",
            c: 0,
            ex: [],
            ic: "pad",
            p: [
              [
                null,
                [
                  {"t":"DualSense Edge not connecting or charging","u":[],"v":""},
                  {"t":"DualSense Edge stick drift, swap the stick module","u":[],"v":""},
                  {"t":"DualSense Edge back buttons not working","u":[],"v":""},
                  {"t":"Set up DualSense Edge profiles and Fn buttons","u":[],"v":""},
                  {"t":"DualSense Edge battery dying fast","u":[],"v":""},
                  {"t":"DualSense Edge firmware update","u":[],"v":""}
                ]
              ]
            ]
          },
          {
            n: "PS VR2",
            c: 0,
            ex: [],
            ic: "vr",
            p: [
              [
                null,
                [
                  {"t":"PS VR2 not turning on or not detected by PS5","u":[],"v":""},
                  {"t":"PS VR2 tracking lost or play area not working","u":[],"v":""},
                  {"t":"PS VR2 Sense controllers not connecting or tracking","u":[],"v":""},
                  {"t":"PS VR2 screen blurry, adjust lens and eye tracking","u":[],"v":""},
                  {"t":"PS VR2 eye tracking calibration failed","u":[],"v":""},
                  {"t":"PS VR2 headset haptics or audio not working","u":[],"v":""},
                  {"t":"PS VR2 cable not detected, USB-C port issue","u":[],"v":""},
                  {"t":"PS VR2 PC adapter not working with SteamVR","u":[],"v":""}
                ]
              ]
            ]
          },
          {
            n: "Headsets (PULSE Elite, Explore)",
            c: 0,
            ex: [],
            ic: "sound",
            p: [
              [
                null,
                [
                  {"t":"PULSE Elite headset not connecting to PS5","u":[],"v":""},
                  {"t":"PULSE Explore earbuds not pairing","u":[],"v":""},
                  {"t":"PULSE Elite mic not working on PS5","u":[],"v":""},
                  {"t":"PULSE Elite headset not charging or battery dying","u":[],"v":""},
                  {"t":"PULSE Explore one earbud not working","u":[],"v":""},
                  {"t":"Connect PULSE Elite or Explore to phone and PS5 at the same time","u":[],"v":""}
                ]
              ]
            ]
          }
        ]
      },
      {
        f: "Games",
        ph: 1,
        dev: ["PS5"],
        items: [
          {
            n: "GTA 6",
            c: 1,
            ex: ["Here's How to Pre-load GTA 6 on PS5!"],
            ic: "game",
            apps: [
              {
                n: "Crashes and won't launch",
                c: 1,
                ex: ["Here's How to Pre-load GTA 6 on PS5!"],
                p: [
                  [
                    "Won't start or install",
                    [
                      {"t":"GTA 6 won't start on PS5, stuck on the Rockstar logo","u":[],"v":"★ in your sheet"},
                      {"t":"GTA 6 \"Cannot start the game or app\" on PS5","u":[],"v":"★ in your sheet"},
                      {"t":"GTA 6 download stuck or very slow on PS5","u":[],"v":"★ in your sheet"},
                      {"t":"GTA 6 download stuck at 99% or on \"Copying\" on PS5","u":[],"v":"★ in your sheet"},
                      {"t":"Not enough space for GTA 6 on PS5 (needs more than 212GB)","u":[],"v":"★ in your sheet"},
                      {"t":"Can you play GTA 6 from an external USB drive on PS5? (No, M.2 only)","u":[],"v":"★ in your sheet"},
                      {"t":"PS5 M.2 SSD not recognised when moving GTA 6","u":[],"v":"★ in your sheet"},
                      {"t":"GTA 6 update 1.003 not downloading on PS5","u":[],"v":"out 30 Nov","hot":1},
                      {"t":"Check which GTA 6 version you have on PS5 (and get the newest patch)","u":[],"v":"next patch expected soon"},
                      {"t":"Reinstall GTA 6 on PS5 without losing your saves","u":[],"v":""},
                      {"t":"Preload GTA 6 on PS5","u":["Here's How to Pre-load GTA 6 on PS5!"],"v":""}
                    ]
                  ],
                  [
                    "Crashes and freezes",
                    [
                      {"t":"GTA 6 crashing on PS5, every fix","u":[],"v":"hot since 19 Nov","hot":1},
                      {"t":"GTA 6 crashes in the prologue or opening cutscene on PS5","u":[],"v":"fixed in 1.003, update first","hot":1},
                      {"t":"GTA 6 crashing during missions or after cutscenes on PS5","u":[],"v":"★ in your sheet"},
                      {"t":"GTA 6 crashes in the Pipework mission (plunger) on PS5","u":[],"v":"CE-108255-1, Reddit","hot":3},
                      {"t":"GTA 6 crashes in Donnie's first mission (dropping packages in the water) on PS5","u":[],"v":"new, after 1.003","hot":4},
                      {"t":"GTA 6 freezing on PS5","u":[],"v":"★ in your sheet"},
                      {"t":"GTA 6 stuck on the loading screen on PS5","u":[],"v":"★ in your sheet"},
                      {"t":"GTA 6 black screen on PS5","u":[],"v":"fixes in 1.003","hot":1},
                      {"t":"GTA 6 crashing after PS5 update 26.07-14.23.00","u":[],"v":""},
                      {"t":"Rebuild the PS5 database to fix GTA 6 problems","u":[],"v":"★ in your sheet"}
                    ]
                  ],
                  [
                    "Heat and power",
                    [
                      {"t":"PS5 turns off while playing GTA 6","u":[],"v":"repair shops flooded","hot":2},
                      {"t":"GTA 6 making the PS5 overheat and the fan loud","u":[],"v":"high power draw reported"},
                      {"t":"PS5 died after playing GTA 6? What's really happening and how to protect it","u":[],"v":"viral claims, not confirmed","hot":3}
                    ]
                  ]
                ]
              },
              {
                n: "Lag, ping and connection",
                c: 0,
                ex: [],
                p: [
                  [
                    "Frame rate and lag",
                    [
                      {"t":"Is there a 60 FPS mode in GTA 6 on PS5? (30 FPS cap explained)","u":[],"v":"top question"},
                      {"t":"GTA 6 low FPS and frame drops on PS5","u":[],"v":"★ in your sheet"},
                      {"t":"GTA 6 stuttering on PS5","u":[],"v":"★ in your sheet"},
                      {"t":"GTA 6 feels laggy at 30 FPS on PS5, make it smoother","u":[],"v":"★ in your sheet"},
                      {"t":"GTA 6 input lag on PS5 (TV Game Mode fix)","u":[],"v":"★ in your sheet"},
                      {"t":"GTA 6 lag and stutter on PS5 Pro","u":[],"v":""},
                      {"t":"GTA 6 textures loading late (pop-in) on PS5","u":[],"v":"not fixed yet"}
                    ]
                  ],
                  [
                    "Servers and online",
                    [
                      {"t":"GTA 6 \"Rockstar game services are unavailable\" on PS5","u":[],"v":"★ in your sheet"},
                      {"t":"GTA 6 can't connect to Rockstar servers on PS5","u":[],"v":"★ in your sheet"},
                      {"t":"Is GTA 6 down? Check Rockstar server status from your PS5","u":[],"v":""},
                      {"t":"Can you play GTA 6 offline on PS5?","u":[],"v":"★ in your sheet"},
                      {"t":"Is GTA 6 Online out? Why there's no online mode on PS5 yet","u":[],"v":"top question, rumoured mid-Dec","hot":3},
                      {"t":"GTA 6 stream lagging on PS5 (Twitch, YouTube)","u":[],"v":"★ in your sheet"}
                    ]
                  ]
                ]
              },
              {
                n: "Saves and progress",
                c: 0,
                ex: [],
                p: [
                  [
                    "Saves",
                    [
                      {"t":"GTA 6 progress lost after a crash on PS5","u":[],"v":"big complaint","hot":1},
                      {"t":"GTA 6 autosave not working on PS5","u":[],"v":"fixed in 01.002.002, update first"},
                      {"t":"GTA 6 save not loading on PS5","u":[],"v":"★ in your sheet"},
                      {"t":"GTA 6 save file corrupted on PS5","u":[],"v":"★ in your sheet"},
                      {"t":"GTA 6 clothes and saved outfits disappeared after update 1.003 on PS5","u":[],"v":"new bug, Dec 5","hot":3},
                      {"t":"GTA 6 car trunk and vehicle outfit slots not working on PS5","u":[],"v":"new bug after 1.003","hot":1},
                      {"t":"GTA 6 clothes bought in Chapter 1 gone from the wardrobe on PS5","u":[],"v":""},
                      {"t":"GTA 6 body armour shows \"Owned\" but you can't use it on PS5","u":[],"v":"still broken after 1.003"},
                      {"t":"GTA 6 progress gone after reinstall on PS5","u":[],"v":"★ in your sheet"},
                      {"t":"GTA 6 cloud save not uploading on PS5","u":[],"v":"★ in your sheet"},
                      {"t":"Back up GTA 6 saves to USB on PS5","u":[],"v":""},
                      {"t":"Start a new GTA 6 game on PS5 without deleting your save","u":[],"v":""}
                    ]
                  ],
                  [
                    "Progress bugs",
                    [
                      {"t":"GTA 6 mission not starting on PS5","u":[],"v":"★ in your sheet"},
                      {"t":"GTA 6 Chapter 5 wardrobe softlock: can't get dressed after waking up on PS5","u":[],"v":"trending bug","hot":4},
                      {"t":"GTA 6 Raul not calling, Credit Check won't start on PS5","u":[],"v":"still broken after 1.003","hot":4},
                      {"t":"GTA 6 Caught Slipping mission stuck, partner won't follow on PS5","u":[],"v":""},
                      {"t":"GTA 6 street race with Yago never starts on PS5","u":[],"v":""},
                      {"t":"GTA 6 phone calls not coming, missions won't unlock on PS5","u":[],"v":"patched, update first"},
                      {"t":"GTA 6 weather stuck on PS5","u":[],"v":"fixed 3 times, still reported"},
                      {"t":"GTA 6 time frozen in Chapter 2 on PS5","u":[],"v":"fixed in 1.003"},
                      {"t":"GTA 6 cars and objects flying around after the update on PS5","u":[],"v":"new bug after 1.003"},
                      {"t":"GTA 6 stuck in a mission, can't progress on PS5","u":[],"v":"main 1.003 fix"},
                      {"t":"GTA 6 mission marker missing on PS5","u":[],"v":"★ in your sheet"},
                      {"t":"GTA 6 car disappeared, get it back on PS5","u":[],"v":"despawn bug"},
                      {"t":"GTA 6 character stuck in a wall on PS5","u":[],"v":"★ in your sheet"},
                      {"t":"GTA 6 phone not opening on PS5","u":[],"v":"★ in your sheet"},
                      {"t":"GTA 6 waypoint not showing on the map on PS5","u":[],"v":"★ in your sheet"},
                      {"t":"GTA 6 car not in the garage on PS5","u":[],"v":"★ in your sheet"},
                      {"t":"GTA 6 money disappeared on PS5","u":[],"v":"★ in your sheet"},
                      {"t":"Can't switch between Jason and Lucia in GTA 6 on PS5","u":[],"v":"★ in your sheet"}
                    ]
                  ],
                  [
                    "Trophies",
                    [
                      {"t":"GTA 6 trophy not unlocking on PS5","u":[],"v":"★ in your sheet"},
                      {"t":"GTA 6 trophies not syncing on PS5","u":[],"v":"★ in your sheet"}
                    ]
                  ]
                ]
              },
              {
                n: "Settings, graphics and controls",
                c: 0,
                ex: [],
                p: [
                  [
                    "Picture",
                    [
                      {"t":"GTA 6 looks washed out on PS5, HDR fix","u":[],"v":"★ in your sheet"},
                      {"t":"GTA 6 too dark on PS5","u":[],"v":"★ in your sheet"},
                      {"t":"GTA 6 blurry and pixelated in the distance after the update on PS5 and PS5 Pro","u":[],"v":"new after 1.003","hot":4},
                      {"t":"Turn off motion blur in GTA 6 on PS5","u":[],"v":""},
                      {"t":"GTA 6 on PS5 Pro: what \"PS5 Pro Enhanced\" really does","u":[],"v":"★ in your sheet"},
                      {"t":"GTA 6 PS5 Pro mode not showing","u":[],"v":"★ in your sheet"},
                      {"t":"Does GTA 6 use VRR or 120Hz on PS5?","u":[],"v":"★ in your sheet"},
                      {"t":"GTA 6 screen tearing on PS5","u":[],"v":"★ in your sheet"},
                      {"t":"GTA 6 black bars or screen cut off at the edges on PS5","u":[],"v":"★ in your sheet"}
                    ]
                  ],
                  [
                    "Controller",
                    [
                      {"t":"GTA 6 controller vibration won't stop on PS5","u":[],"v":"known bug, no fix yet","hot":1},
                      {"t":"GTA 6 controller not working on PS5","u":[],"v":"★ in your sheet"},
                      {"t":"DualSense disconnecting while playing GTA 6","u":[],"v":"★ in your sheet"},
                      {"t":"GTA 6 haptic feedback not working on PS5","u":[],"v":"★ in your sheet"},
                      {"t":"Turn down vibration or adaptive triggers in GTA 6 on PS5","u":[],"v":""},
                      {"t":"GTA 6 camera too sensitive on PS5","u":[],"v":"★ in your sheet"},
                      {"t":"Invert the camera in GTA 6 on PS5","u":[],"v":""},
                      {"t":"Remap the controls in GTA 6 on PS5","u":[],"v":""}
                    ]
                  ],
                  [
                    "Sound",
                    [
                      {"t":"GTA 6 no sound on PS5","u":[],"v":"★ in your sheet"},
                      {"t":"GTA 6 audio out of sync on PS5","u":[],"v":"★ in your sheet"},
                      {"t":"GTA 6 voices too quiet compared to music on PS5","u":[],"v":"★ in your sheet"},
                      {"t":"GTA 6 headset mic not working on PS5","u":[],"v":"★ in your sheet"},
                      {"t":"Turn on 3D Audio for GTA 6 on PS5","u":[],"v":""}
                    ]
                  ],
                  [
                    "Language, recording and spoilers",
                    [
                      {"t":"GTA 6 in the wrong language on PS5","u":[],"v":"★ in your sheet"},
                      {"t":"PS5 recording blocked in GTA 6 (spoiler scenes)","u":[],"v":"★ in your sheet"},
                      {"t":"Capture card black screen with GTA 6, turn off HDCP on PS5","u":[],"v":"★ in your sheet"},
                      {"t":"Hide GTA 6 spoilers on PS5","u":[],"v":""}
                    ]
                  ]
                ]
              },
              {
                n: "Error codes",
                c: 0,
                ex: [],
                p: [
                  [
                    null,
                    [
                      {"t":"GTA 6 crashing with error CE-108255-1 on PS5","u":[],"v":"still reported after 1.003","hot":1},
                      {"t":"GTA 6 data corrupted CE-107857-8 on PS5","u":[],"v":"★ in your sheet"},
                      {"t":"GTA 6 download failed CE-100005-6 on PS5","u":[],"v":"★ in your sheet"},
                      {"t":"GTA 6 update error CE-100002-3 on PS5","u":[],"v":"★ in your sheet"},
                      {"t":"GTA 6 needs a system update WS-116522-7 on PS5","u":[],"v":"★ in your sheet"},
                      {"t":"GTA 6 network error NW-102216-2 on PS5","u":[],"v":"★ in your sheet"}
                    ]
                  ]
                ]
              }
            ]
          },
          {
            n: "Fortnite",
            c: 0,
            ex: [],
            ic: "game",
            apps: [
              {
                n: "Crashes and won't launch",
                c: 0,
                ex: []
              },
              {
                n: "Lag, ping and connection",
                c: 0,
                ex: []
              },
              {
                n: "Saves and progress",
                c: 0,
                ex: []
              },
              {
                n: "Settings, graphics and controls",
                c: 0,
                ex: []
              },
              {
                n: "Error codes",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Call of Duty",
            c: 0,
            ex: [],
            ic: "game",
            apps: [
              {
                n: "Crashes and won't launch",
                c: 0,
                ex: []
              },
              {
                n: "Lag, ping and connection",
                c: 0,
                ex: []
              },
              {
                n: "Saves and progress",
                c: 0,
                ex: []
              },
              {
                n: "Settings, graphics and controls",
                c: 0,
                ex: []
              },
              {
                n: "Error codes",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "EA FC",
            c: 0,
            ex: [],
            ic: "game",
            apps: [
              {
                n: "Crashes and won't launch",
                c: 0,
                ex: []
              },
              {
                n: "Lag, ping and connection",
                c: 0,
                ex: []
              },
              {
                n: "Saves and progress",
                c: 0,
                ex: []
              },
              {
                n: "Settings, graphics and controls",
                c: 0,
                ex: []
              },
              {
                n: "Error codes",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Roblox",
            c: 0,
            ex: [],
            ic: "game",
            apps: [
              {
                n: "Crashes and won't launch",
                c: 0,
                ex: []
              },
              {
                n: "Lag, ping and connection",
                c: 0,
                ex: []
              },
              {
                n: "Saves and progress",
                c: 0,
                ex: []
              },
              {
                n: "Settings, graphics and controls",
                c: 0,
                ex: []
              },
              {
                n: "Error codes",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Minecraft",
            c: 0,
            ex: [],
            ic: "game",
            apps: [
              {
                n: "Crashes and won't launch",
                c: 0,
                ex: []
              },
              {
                n: "Lag, ping and connection",
                c: 0,
                ex: []
              },
              {
                n: "Saves and progress",
                c: 0,
                ex: []
              },
              {
                n: "Settings, graphics and controls",
                c: 0,
                ex: []
              },
              {
                n: "Error codes",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Valorant",
            c: 0,
            ex: [],
            ic: "game",
            apps: [
              {
                n: "Crashes and won't launch",
                c: 0,
                ex: []
              },
              {
                n: "Lag, ping and connection",
                c: 0,
                ex: []
              },
              {
                n: "Saves and progress",
                c: 0,
                ex: []
              },
              {
                n: "Settings, graphics and controls",
                c: 0,
                ex: []
              },
              {
                n: "Error codes",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Genshin Impact",
            c: 0,
            ex: [],
            ic: "game",
            apps: [
              {
                n: "Crashes and won't launch",
                c: 0,
                ex: []
              },
              {
                n: "Lag, ping and connection",
                c: 0,
                ex: []
              },
              {
                n: "Saves and progress",
                c: 0,
                ex: []
              },
              {
                n: "Settings, graphics and controls",
                c: 0,
                ex: []
              },
              {
                n: "Error codes",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "eFootball",
            c: 0,
            ex: [],
            ic: "game",
            apps: [
              {
                n: "Crashes and won't launch",
                c: 0,
                ex: []
              },
              {
                n: "Lag, ping and connection",
                c: 0,
                ex: []
              },
              {
                n: "Saves and progress",
                c: 0,
                ex: []
              },
              {
                n: "Settings, graphics and controls",
                c: 0,
                ex: []
              },
              {
                n: "Error codes",
                c: 0,
                ex: []
              }
            ]
          }
        ]
      }
    ]
  },
  {
    d: "Portal",
    note: "PlayStation Portal. Device and streaming problems only. PSN sign-in stays on Tech Analytics 360.",
    folders: [
      {
        f: "PlayStation Portal",
        ph: 2,
        dev: ["Portal"],
        items: [
          {
            n: "Won't connect to the PS5 (Remote Play)",
            c: 0,
            ex: [],
            ic: "wifi"
          },
          {
            n: "Cloud streaming problems",
            c: 0,
            ex: [],
            ic: "wifi"
          },
          {
            n: "Lag, stutter and Wi-Fi",
            c: 0,
            ex: [],
            ic: "wifi"
          },
          {
            n: "Won't turn on, battery and charging",
            c: 0,
            ex: [],
            ic: "power"
          },
          {
            n: "Screen and controls",
            c: 0,
            ex: [],
            ic: "tv"
          },
          {
            n: "System updates",
            c: 0,
            ex: [],
            ic: "update"
          },
          {
            n: "Audio and PULSE earbuds",
            c: 0,
            ex: [],
            ic: "sound"
          }
        ]
      }
    ]
  },
  {
    d: "Switch",
    note: "Switch 2 and the original Switch family are separate lists. Switch Lite gets its own system list.",
    folders: [
      {
        f: "Switch 2 system",
        ph: 1,
        dev: ["Switch 2"],
        items: [
          {
            n: "Won't turn on / power",
            c: 0,
            ex: [],
            ic: "power"
          },
          {
            n: "Display and screen",
            c: 0,
            ex: [],
            ic: "tv"
          },
          {
            n: "Dock and TV mode",
            c: 0,
            ex: []
          },
          {
            n: "Sound",
            c: 0,
            ex: [],
            ic: "sound"
          },
          {
            n: "Wi-Fi and online connection",
            c: 0,
            ex: [],
            ic: "wifi"
          },
          {
            n: "Storage and downloads",
            c: 0,
            ex: [],
            ic: "disk"
          },
          {
            n: "System updates",
            c: 0,
            ex: [],
            ic: "update"
          },
          {
            n: "Performance and heat",
            c: 0,
            ex: [],
            ic: "heat"
          },
          {
            n: "Settings",
            c: 0,
            ex: [],
            ic: "gear"
          },
          {
            n: "Error codes",
            c: 0,
            ex: [],
            ic: "alert"
          }
        ]
      },
      {
        f: "Switch 2 controllers",
        ph: 1,
        dev: ["Switch 2"],
        items: [
          {
            n: "Joy-Con 2",
            c: 0,
            ex: [],
            ic: "pad"
          },
          {
            n: "Switch 2 Pro Controller",
            c: 0,
            ex: [],
            ic: "pad"
          },
          {
            n: "GameChat camera and mic",
            c: 0,
            ex: [],
            ic: "pad"
          }
        ]
      },
      {
        f: "Switch 2 games",
        ph: 1,
        dev: ["Switch 2"],
        items: [
          {
            n: "Mario Kart World",
            c: 0,
            ex: [],
            ic: "game",
            apps: [
              {
                n: "Crashes and won't launch",
                c: 0,
                ex: []
              },
              {
                n: "Lag, ping and connection",
                c: 0,
                ex: []
              },
              {
                n: "Saves and progress",
                c: 0,
                ex: []
              },
              {
                n: "Settings, graphics and controls",
                c: 0,
                ex: []
              },
              {
                n: "Error codes",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Pokémon",
            c: 0,
            ex: [],
            ic: "game",
            apps: [
              {
                n: "Crashes and won't launch",
                c: 0,
                ex: []
              },
              {
                n: "Lag, ping and connection",
                c: 0,
                ex: []
              },
              {
                n: "Saves and progress",
                c: 0,
                ex: []
              },
              {
                n: "Settings, graphics and controls",
                c: 0,
                ex: []
              },
              {
                n: "Error codes",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Fortnite",
            c: 0,
            ex: [],
            ic: "game",
            apps: [
              {
                n: "Crashes and won't launch",
                c: 0,
                ex: []
              },
              {
                n: "Lag, ping and connection",
                c: 0,
                ex: []
              },
              {
                n: "Saves and progress",
                c: 0,
                ex: []
              },
              {
                n: "Settings, graphics and controls",
                c: 0,
                ex: []
              },
              {
                n: "Error codes",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Minecraft",
            c: 0,
            ex: [],
            ic: "game",
            apps: [
              {
                n: "Crashes and won't launch",
                c: 0,
                ex: []
              },
              {
                n: "Lag, ping and connection",
                c: 0,
                ex: []
              },
              {
                n: "Saves and progress",
                c: 0,
                ex: []
              },
              {
                n: "Settings, graphics and controls",
                c: 0,
                ex: []
              },
              {
                n: "Error codes",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Call of Duty",
            c: 0,
            ex: [],
            ic: "game",
            apps: [
              {
                n: "Crashes and won't launch",
                c: 0,
                ex: []
              },
              {
                n: "Lag, ping and connection",
                c: 0,
                ex: []
              },
              {
                n: "Saves and progress",
                c: 0,
                ex: []
              },
              {
                n: "Settings, graphics and controls",
                c: 0,
                ex: []
              },
              {
                n: "Error codes",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "EA FC",
            c: 0,
            ex: [],
            ic: "game",
            apps: [
              {
                n: "Crashes and won't launch",
                c: 0,
                ex: []
              },
              {
                n: "Lag, ping and connection",
                c: 0,
                ex: []
              },
              {
                n: "Saves and progress",
                c: 0,
                ex: []
              },
              {
                n: "Settings, graphics and controls",
                c: 0,
                ex: []
              },
              {
                n: "Error codes",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Animal Crossing",
            c: 0,
            ex: [],
            ic: "game",
            apps: [
              {
                n: "Crashes and won't launch",
                c: 0,
                ex: []
              },
              {
                n: "Lag, ping and connection",
                c: 0,
                ex: []
              },
              {
                n: "Saves and progress",
                c: 0,
                ex: []
              },
              {
                n: "Settings, graphics and controls",
                c: 0,
                ex: []
              },
              {
                n: "Error codes",
                c: 0,
                ex: []
              }
            ]
          }
        ]
      },
      {
        f: "Switch and OLED system",
        ph: 2,
        dev: ["Switch"],
        items: [
          {
            n: "Won't turn on / power",
            c: 14,
            ex: ["Turn On Sleep Mode Timer on Nintendo Switch in Seconds!","Nintendo Switch Keeps Sleeping? Turn Off Auto Sleep in Seconds!","Stop Nintendo Switch from Auto Sleeping While Watching Videos! Here's How!","Manage Notifications on Nintendo Switch! Nintendo Sleep Mode Settings!"],
            ic: "power"
          },
          {
            n: "Display and screen",
            c: 15,
            ex: ["Turn On/Off Auto Sleep on Nintendo Switch When Connected to TV!","How to Copy Nintendo Switch Screenshots to iPhone Fast – Easy Step by Step Guide","How to Copy Nintendo Switch Screenshots to Android Easily – Step by Step Guide!","THIS is How You Screen Record on Nintendo Switch | Nintendo Switch Screen Record and Sharing Videos"],
            ic: "tv"
          },
          {
            n: "Dock and TV mode",
            c: 0,
            ex: []
          },
          {
            n: "Sound",
            c: 13,
            ex: ["Turn Off Notification Sound on Switch in 10 Seconds! Here's How!","How to Adjust Nintendo Switch Sound Mode | Fix Audio Settings Fast!","Nintendo Switch Headphone Volume Too Low? FIX IT NOW!","How To Fix Bluetooth Audio Disabled During Local Play On Nintendo Switch"],
            ic: "sound"
          },
          {
            n: "Wi-Fi and online connection",
            c: 9,
            ex: ["Enable or Disable Internet in Sleep Mode on Nintendo Switch! Checkout This Nintendo Hack!","Keep Bluetooth On in Airplane Mode | Nintendo Switch Hidden Setting","How to Enter Manual Internet Connection for WiFi on Nintendo Switch (Fix Fast!)","How to Fix Nintendo Switch Hotspot Not Working | All Problems Solved!"],
            ic: "wifi"
          },
          {
            n: "Storage and downloads",
            c: 41,
            ex: ["How to Delete Save Data in Nintendo Switch Game | Free Up Space & Reset Game Progress","How to Free Up Space! Delete Screenshots & Videos on Nintendo Switch Easily","How to Stop Auto Archiving on Nintendo Switch – Fix Storage & Save Your Games Fast!","How to Completely Delete a Game on Nintendo Switch & Free Up Storage FAST!"],
            ic: "disk"
          },
          {
            n: "System updates",
            c: 4,
            ex: ["How to Fix Missing Virtual Game Cards on Nintendo Switch After Update | Easy Step-by-Step Guide","How to Update Nintendo Switch Games Easily – Fix Game Update Issues & Errors Fast!","How to Fix Missing Virtual Game Cards on Nintendo Switch After Update | Easy Step-by-Step Guide","How to Disable Automatic Game Updates on Nintendo Switch | Stop Auto Updates Easily!"],
            ic: "update"
          },
          {
            n: "Performance and heat",
            c: 2,
            ex: ["Fed Up with Lag? Boost Your Nintendo Switch Performance 20x Better Now","How to Fix Nintendo Switch Keeps Lagging | Speed Up Your Switch Performance"],
            ic: "heat"
          },
          {
            n: "Settings",
            c: 9,
            ex: ["Stop Annoying Notifications While Gaming on Nintendo Switch!","Change Date and Time on Nintendo Switch | Fix Wrong Time Fast!","THE RIGHT WAY to Close Games On Nintendo Switch | How to Fully Close a Switch Game","Top 3 Most Overlooked Nintendo Switch Settings That Are Actually Useful"],
            ic: "gear"
          },
          {
            n: "Error codes",
            c: 11,
            ex: ["How to Fix Error Code 2124-4007 on Nintendo Switch | Easy Network & Online Connection Fix","How to Fix Error Code 2124-0290 on Nintendo Switch | Solve Nintendo User Data Transfer Issues Fast","How To Fix Nintendo Switch Error 2005-0003 Unable To Download Software | FIX Switch Download Problem","How to Fix Nintendo Switch Micro SD Card Error 2016-0641 | SD Card Not Working Solution!"],
            ic: "alert"
          }
        ]
      },
      {
        f: "Switch Lite system",
        ph: 2,
        dev: ["Switch Lite"],
        items: [
          {
            n: "Won't turn on / power",
            c: 3,
            ex: ["Restart Nintendo Switch Lite Using Power Options Menu!","Nintendo Switch Lite Frozen? FIX It FAST (Works 100%)","How to Factory Reset Nintendo Switch Lite & Make it Run like new! (Easy Method)"],
            ic: "power"
          },
          {
            n: "Display and screen",
            c: 5,
            ex: ["Nintendo Switch Lite Brightness Too Dark? Fix It in 10 Seconds!","Switch Lite Touch Screen Not Working? Fix It FAST!","Nintendo Switch Lite Screen Not Responding? Do This NOW!","Nintendo Switch Lite Stuck on Black Screen? Try This Hard Reset Fix!"],
            ic: "tv"
          },
          {
            n: "Sound",
            c: 2,
            ex: ["Nintendo Switch Lite NO SOUND? Checkout This NIntendo Hack!","Switch Lite Black Screen With Sound? Checkout This NIntendo Hack!"],
            ic: "sound"
          },
          {
            n: "Wi-Fi and online connection",
            c: 12,
            ex: ["Nintendo Switch Lite Secret Setting! Keep Wi-Fi & Bluetooth ON In Airplane Mode!","The Best Nintendo Switch Lite Internet Fixes That Actually Work!","Unstable Nintendo Switch Lite Connection? Stop These Mistakes!","Nintendo Switch Lite Won't Connect to WiFi? Here's the Fix That Actually Works!"],
            ic: "wifi"
          },
          {
            n: "Storage and downloads",
            c: 6,
            ex: ["The Hidden Setting That Speeds Up Nintendo Switch Lite Downloads! Checkout Now!","Insert & Remove Game Card on Nintendo Switch Lite! Checkout This Nintendo Hack!","Use Virtual Game Cards on Nintendo Switch Lite! Share Games Using Virtual Game Cards!","How to Recover Deleted Nintendo Switch Lite Games | Fix Missing or Lost Switch Data Fast!"],
            ic: "disk"
          },
          {
            n: "System updates",
            c: 1,
            ex: ["Unable to Update Nintendo Switch Lite | Fix Switch Lite Update Problem"],
            ic: "update"
          },
          {
            n: "Performance and heat",
            c: 0,
            ex: [],
            ic: "heat"
          },
          {
            n: "Settings",
            c: 2,
            ex: ["Nintendo Switch Lite Unsupported Security Settings Error? Fix It Now!","Nintendo Switch Lite Hardware Test | Secret Mode You Didn’t Know!"],
            ic: "gear"
          },
          {
            n: "Error codes",
            c: 0,
            ex: [],
            ic: "alert"
          }
        ]
      },
      {
        f: "Switch controllers",
        ph: 2,
        dev: ["Switch"],
        items: [
          {
            n: "Joy-Con",
            c: 44,
            ex: ["Controller Buttons Not Working on Nintendo! Here’s the Ultimate Fix","Nintendo Switch Button Mapping Tricks You Can’t Afford to Miss","Get Your Nintendo Switch Playing Perfectly Again | Fix Motion & Button Issues","L or R Buttons on Nintendo Switch? Here’s the Solution"],
            ic: "pad"
          },
          {
            n: "Pro Controller",
            c: 0,
            ex: [],
            ic: "pad"
          }
        ]
      },
      {
        f: "Switch games",
        ph: 2,
        dev: ["Switch"],
        items: [
          {
            n: "Fortnite",
            c: 2,
            ex: ["Here's How to Get FORTNITE on Your NINTENDO SWITCH | Download Fortnite on Nintendo Switch","How to Fix Fortnite Corrupted Data on Nintendo Switch | Easy ESP-DIST-001 Error Solution!"],
            ic: "game",
            apps: [
              {
                n: "Crashes and won't launch",
                c: 0,
                ex: []
              },
              {
                n: "Lag, ping and connection",
                c: 0,
                ex: []
              },
              {
                n: "Saves and progress",
                c: 0,
                ex: []
              },
              {
                n: "Settings, graphics and controls",
                c: 1,
                ex: ["Here's How to Get FORTNITE on Your NINTENDO SWITCH | Download Fortnite on Nintendo Switch"]
              },
              {
                n: "Error codes",
                c: 1,
                ex: ["How to Fix Fortnite Corrupted Data on Nintendo Switch | Easy ESP-DIST-001 Error Solution!"]
              }
            ]
          },
          {
            n: "Minecraft",
            c: 0,
            ex: [],
            ic: "game",
            apps: [
              {
                n: "Crashes and won't launch",
                c: 0,
                ex: []
              },
              {
                n: "Lag, ping and connection",
                c: 0,
                ex: []
              },
              {
                n: "Saves and progress",
                c: 0,
                ex: []
              },
              {
                n: "Settings, graphics and controls",
                c: 0,
                ex: []
              },
              {
                n: "Error codes",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Pokémon",
            c: 0,
            ex: [],
            ic: "game",
            apps: [
              {
                n: "Crashes and won't launch",
                c: 0,
                ex: []
              },
              {
                n: "Lag, ping and connection",
                c: 0,
                ex: []
              },
              {
                n: "Saves and progress",
                c: 0,
                ex: []
              },
              {
                n: "Settings, graphics and controls",
                c: 0,
                ex: []
              },
              {
                n: "Error codes",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Animal Crossing",
            c: 0,
            ex: [],
            ic: "game",
            apps: [
              {
                n: "Crashes and won't launch",
                c: 0,
                ex: []
              },
              {
                n: "Lag, ping and connection",
                c: 0,
                ex: []
              },
              {
                n: "Saves and progress",
                c: 0,
                ex: []
              },
              {
                n: "Settings, graphics and controls",
                c: 0,
                ex: []
              },
              {
                n: "Error codes",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Mario Kart World",
            c: 0,
            ex: [],
            ic: "game",
            apps: [
              {
                n: "Crashes and won't launch",
                c: 0,
                ex: []
              },
              {
                n: "Lag, ping and connection",
                c: 0,
                ex: []
              },
              {
                n: "Saves and progress",
                c: 0,
                ex: []
              },
              {
                n: "Settings, graphics and controls",
                c: 0,
                ex: []
              },
              {
                n: "Error codes",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "EA FC",
            c: 0,
            ex: [],
            ic: "game",
            apps: [
              {
                n: "Crashes and won't launch",
                c: 0,
                ex: []
              },
              {
                n: "Lag, ping and connection",
                c: 0,
                ex: []
              },
              {
                n: "Saves and progress",
                c: 0,
                ex: []
              },
              {
                n: "Settings, graphics and controls",
                c: 0,
                ex: []
              },
              {
                n: "Error codes",
                c: 0,
                ex: []
              }
            ]
          }
        ]
      }
    ]
  },
  {
    d: "Quest",
    note: "Meta Quest 3 and 3S. Topics already marked in the team's Hardware sheet are left out. Meta account login goes to Tech Analytics 360.",
    folders: [
      {
        f: "Quest headset",
        ph: 1,
        dev: ["Quest"],
        items: [
          {
            n: "Won't turn on / black screen",
            c: 0,
            ex: [],
            p: [
              [
                null,
                [
                  {"t":"How to fix Meta Quest 3 black screen","u":[],"v":"from your sheet"},
                  {"t":"Meta Quest 3 or 3S bricked after an update, fix it with the Meta Quest Update Tool","u":[],"v":"Christmas risk","hot":3},
                  {"t":"Meta Quest 3 stuck on the three loading dots","u":[],"v":""},
                  {"t":"Meta Quest 3 won't turn off, force shut down","u":[],"v":""},
                  {"t":"Factory reset Meta Quest 3 from the boot menu (no phone needed)","u":[],"v":""},
                  {"t":"Meta Quest 3 screen goes black when you put it on (proximity sensor)","u":[],"v":""},
                  {"t":"Meta Quest 3S stuck on the Beta (PTC) software, get out of it","u":[],"v":""},
                  {"t":"Meta Quest 3 overheating warning","u":[],"v":""}
                ]
              ]
            ],
            ic: "power"
          },
          {
            n: "Tracking and boundary",
            c: 0,
            ex: [],
            p: [
              [
                null,
                [
                  {"t":"Quest 3S \"Can't find position in room\" after an update","u":[],"v":"Horizon OS 2.5 bug"},
                  {"t":"Clear Guardian history to fix Meta Quest 3 tracking (Horizon OS 2.10)","u":[],"v":"new in 2.10","hot":2},
                  {"t":"Turn off the boundary on Meta Quest 3","u":[],"v":""},
                  {"t":"Meta Quest 3 tracking bad in sunlight or a dark room (lighting fix)","u":[],"v":""},
                  {"t":"Switch between stationary and roomscale boundary on Quest 3","u":[],"v":""},
                  {"t":"Change boundary colour and sensitivity on Quest 3 (new single slider)","u":[],"v":""}
                ]
              ]
            ],
            ic: "vr"
          },
          {
            n: "Display and lenses",
            c: 0,
            ex: [],
            p: [
              [
                null,
                [
                  {"t":"Meta Quest 3 screen tearing lines or rainbow artifacts after an update","u":[],"v":"since Horizon OS 2.1"},
                  {"t":"Adjust lens spacing (IPD) on Quest 3S for a sharp picture","u":[],"v":""},
                  {"t":"Increase resolution and set 120Hz on Meta Quest 3","u":[],"v":""},
                  {"t":"Clean Meta Quest 3 lenses without scratching them","u":[],"v":""},
                  {"t":"Use Meta Quest 3 with glasses (glasses spacer)","u":[],"v":""},
                  {"t":"Meta Quest 3 screen too dim, change brightness","u":[],"v":""}
                ]
              ]
            ],
            ic: "tv"
          },
          {
            n: "Sound and mic",
            c: 0,
            ex: [],
            p: [
              [
                null,
                [
                  {"t":"Connect wired or USB-C headphones to Meta Quest 3","u":[],"v":""},
                  {"t":"Use an external microphone on Meta Quest 3","u":[],"v":""},
                  {"t":"Meta Quest 3 speakers too quiet, make it louder","u":[],"v":""},
                  {"t":"Meta Quest 3 audio crackling on Air Link or Steam Link","u":[],"v":""}
                ]
              ]
            ],
            ic: "sound"
          },
          {
            n: "Wi-Fi",
            c: 0,
            ex: [],
            p: [
              [
                null,
                [
                  {"t":"How to fix Meta Quest 3 Wi-Fi slow speed","u":[],"v":"from your sheet"},
                  {"t":"How to fix Meta Quest 3 Wi-Fi connected but no internet","u":[],"v":"from your sheet"},
                  {"t":"Meta Quest 3 Wi-Fi keeps dropping after Horizon OS 2.10","u":[],"v":"forum reports, Nov 2026","hot":3},
                  {"t":"Meta Quest 3 can't see 5GHz or 6GHz Wi-Fi","u":[],"v":""},
                  {"t":"Meta Quest 3 won't connect to hotel or college Wi-Fi (sign-in page)","u":[],"v":""},
                  {"t":"Connect Meta Quest 3 to a phone hotspot","u":[],"v":""}
                ]
              ]
            ],
            ic: "wifi"
          },
          {
            n: "Storage",
            c: 0,
            ex: [],
            p: [
              [
                null,
                [
                  {"t":"See what's using storage on Meta Quest 3","u":[],"v":""},
                  {"t":"Transfer videos and screenshots from Meta Quest 3 to PC","u":[],"v":""},
                  {"t":"Meta Quest 3 photos and videos not syncing to the phone app","u":[],"v":""},
                  {"t":"Uninstall Quest 3 games but keep your save data","u":[],"v":""}
                ]
              ]
            ],
            ic: "disk"
          },
          {
            n: "System updates",
            c: 0,
            ex: [],
            p: [
              [
                null,
                [
                  {"t":"Check the Horizon OS version on Meta Quest 3 (new 2.x numbers explained)","u":[],"v":""},
                  {"t":"Join or leave the Public Test Channel (PTC) on Meta Quest 3","u":[],"v":""},
                  {"t":"Horizon OS 2.10 features not showing on Quest 3 (gradual rollout)","u":[],"v":"forum question"},
                  {"t":"Meta Quest 3 Navigator: the new menu explained and how to use it","u":[],"v":""}
                ]
              ]
            ],
            ic: "update"
          },
          {
            n: "Battery and charging",
            c: 0,
            ex: [],
            p: [
              [
                null,
                [
                  {"t":"Meta Quest 3 battery drains while asleep, fix standby drain","u":[],"v":""},
                  {"t":"Quest 3S making battery low sounds at night","u":[],"v":""},
                  {"t":"Check battery percentage of Quest 3 and controllers","u":[],"v":""},
                  {"t":"Meta Quest 3 charging light colours explained","u":[],"v":""},
                  {"t":"Play Meta Quest 3 while charging (cable and battery strap tips)","u":[],"v":""}
                ]
              ]
            ],
            ic: "power"
          },
          {
            n: "Casting to phone or TV",
            c: 0,
            ex: [],
            p: [
              [
                null,
                [
                  {"t":"Meta Quest 3 casting not working to phone (Horizon app)","u":[],"v":"very common","hot":2},
                  {"t":"Cast Meta Quest 3 to a TV (Chromecast, Google TV, Fire TV)","u":[],"v":""},
                  {"t":"Cast Meta Quest 3 to a PC browser","u":[],"v":""},
                  {"t":"Meta Quest 3 casting black screen on a tablet","u":[],"v":""},
                  {"t":"No sound when casting Meta Quest 3","u":[],"v":""},
                  {"t":"\"Casting not available\" in a Quest 3 game, why","u":[],"v":""},
                  {"t":"Meta Quest 3 casting not working in unsupported countries (UAE)","u":[],"v":""},
                  {"t":"Meta Quest 3 casting lag, make it smoother","u":[],"v":""}
                ]
              ]
            ],
            ic: "tv"
          },
          {
            n: "Quest Link and Air Link (PC)",
            c: 0,
            ex: [],
            p: [
              [
                "From your sheet",
                [
                  {"t":"How to fix Meta Quest 3 Air Link not connecting","u":[],"v":"from your sheet"},
                  {"t":"How to fix Meta Quest 3 Air Link disconnecting","u":[],"v":"from your sheet"},
                  {"t":"How to fix Meta Quest 3 Air Link lag","u":[],"v":"from your sheet"},
                  {"t":"How to fix Meta Quest 3 Link cable not connecting","u":[],"v":"from your sheet"},
                  {"t":"How to fix Meta Quest 3 USB Link disconnecting","u":[],"v":"from your sheet"},
                  {"t":"How to fix Meta Quest 3 PCVR lag","u":[],"v":"from your sheet"},
                  {"t":"How to fix Meta Quest 3 Virtual Desktop black screen","u":[],"v":"from your sheet"}
                ]
              ],
              [
                "New",
                [
                  {"t":"Quest Link app is now Meta Horizon Link: set it up on PC","u":[],"v":""},
                  {"t":"Air Link greyed out or missing on Meta Quest 3","u":[],"v":""},
                  {"t":"Which USB-C cable works for Quest Link","u":[],"v":""},
                  {"t":"Best Air Link and Steam Link settings for Quest 3 (bitrate)","u":[],"v":""},
                  {"t":"Use your PC or Mac screen in Quest 3 with Virtual Display (was Remote Desktop)","u":[],"v":"new in 2.7"},
                  {"t":"Play PS5 or Switch on Meta Quest 3 with HDMI in Virtual Display","u":[],"v":"new in 2.7","hot":2}
                ]
              ]
            ],
            ic: "wifi"
          },
          {
            n: "Error codes",
            c: 0,
            ex: [],
            p: [
              [
                null,
                [
                  {"t":"Netflix error Q7701-1003 on Meta Quest browser (Private mode)","u":[],"v":""},
                  {"t":"\"Your headset needs an update to use this app\" on Meta Quest 3","u":[],"v":""},
                  {"t":"\"This app isn't compatible with your headset\" on Quest 3S","u":[],"v":""}
                ]
              ]
            ],
            ic: "alert"
          },
          {
            n: "Settings, tips and tricks",
            c: 0,
            ex: [],
            p: [
              [
                "Must-know",
                [
                  {"t":"Settings to change first on a new Meta Quest 3 or 3S","u":[],"v":"Christmas","hot":3},
                  {"t":"Beginner mistakes that damage a Meta Quest 3 (sunlight on lenses and more)","u":[],"v":""},
                  {"t":"Take a screenshot or record video on Meta Quest 3 (button shortcut)","u":[],"v":""},
                  {"t":"Turn on voice commands on Meta Quest 3","u":[],"v":""},
                  {"t":"Double tap for passthrough on Meta Quest 3","u":[],"v":""}
                ]
              ],
              [
                "New features",
                [
                  {"t":"Use Meta AI on Meta Quest 3","u":[],"v":"new in 2.5"},
                  {"t":"Theater environment on Quest 3 (Horizon OS 2.10)","u":[],"v":"new in 2.10"},
                  {"t":"View photos and videos in 3D on Meta Quest 3","u":[],"v":""},
                  {"t":"Hide your virtual hands on Meta Quest 3","u":[],"v":""},
                  {"t":"Type with your voice on Meta Quest 3 (on-device dictation)","u":[],"v":""}
                ]
              ],
              [
                "Everyday",
                [
                  {"t":"Watch YouTube and Netflix on Meta Quest 3","u":[],"v":""},
                  {"t":"Use Meta Quest 3 on a plane or car (travel mode)","u":[],"v":""},
                  {"t":"Sideload apps on Meta Quest 3 with SideQuest","u":[],"v":""},
                  {"t":"Sideloaded apps not opening on Quest 3 after an update","u":[],"v":""},
                  {"t":"Connect a Bluetooth keyboard and mouse to Meta Quest 3","u":[],"v":""}
                ]
              ]
            ],
            ic: "gear"
          }
        ]
      },
      {
        f: "Quest controllers",
        ph: 1,
        dev: ["Quest"],
        items: [
          {
            n: "Touch controllers",
            c: 0,
            ex: [],
            p: [
              [
                null,
                [
                  {"t":"Meta Quest 3 controllers won't wake up after sleep","u":[],"v":"bug since Horizon OS 2.7","hot":3},
                  {"t":"Quest 3S controllers tracking badly with grips or stick extensions","u":[],"v":""},
                  {"t":"Remove and re-pair Quest 3 controllers in the Horizon app","u":[],"v":""},
                  {"t":"Change the AA battery in a Meta Quest 3 controller","u":[],"v":""},
                  {"t":"Meta Quest 3 controller not tracking, hand floats or freezes","u":[],"v":""},
                  {"t":"Use an Xbox or PlayStation controller with Meta Quest 3","u":[],"v":""}
                ]
              ]
            ],
            ic: "pad"
          },
          {
            n: "Hand tracking",
            c: 0,
            ex: [],
            p: [
              [
                null,
                [
                  {"t":"Meta Quest 3 hand tracking gestures and shortcuts","u":[],"v":""},
                  {"t":"Switch automatically between hands and controllers on Quest 3","u":[],"v":""},
                  {"t":"Grab and move windows with your hands on Quest 3 (Horizon OS 2.10)","u":[],"v":""}
                ]
              ]
            ],
            ic: "vr"
          }
        ]
      },
      {
        f: "Quest games",
        ph: 1,
        dev: ["Quest"],
        items: [
          {
            n: "Gorilla Tag",
            c: 0,
            ex: [],
            p: [
              [
                null,
                [
                  {"t":"Gorilla Tag stuck on the loading screen on Meta Quest 3","u":[],"v":"very common","hot":2},
                  {"t":"Gorilla Tag \"not responding\" on Meta Quest 3","u":[],"v":""},
                  {"t":"Gorilla Tag \"Unable to authenticate with Mothership\" on Quest 3S","u":[],"v":""},
                  {"t":"Gorilla Tag mic not working on Meta Quest (after v2.9)","u":[],"v":"forum, Oct 2026"},
                  {"t":"Gorilla Tag arms glitching on Quest 3S (stick extensions)","u":[],"v":""},
                  {"t":"Gorilla Tag can't join a lobby on Meta Quest 3","u":[],"v":""}
                ]
              ]
            ],
            ic: "vr"
          },
          {
            n: "Beat Saber",
            c: 0,
            ex: [],
            p: [
              [
                null,
                [
                  {"t":"Beat Saber crashing or not launching on Meta Quest 3","u":[],"v":""},
                  {"t":"Beat Saber custom songs not loading on Quest 3 after an update","u":[],"v":""},
                  {"t":"Beat Saber lag and missed notes on Meta Quest 3","u":[],"v":""},
                  {"t":"Beat Saber sabers not tracking on Quest 3S","u":[],"v":""}
                ]
              ]
            ],
            ic: "vr"
          },
          {
            n: "Roblox",
            c: 0,
            ex: [],
            p: [
              [
                null,
                [
                  {"t":"Roblox not opening on Meta Quest 3","u":[],"v":""},
                  {"t":"Roblox stuck on loading on Meta Quest 3","u":[],"v":""},
                  {"t":"Roblox VR controls and settings on Meta Quest 3","u":[],"v":""}
                ]
              ]
            ],
            ic: "vr"
          },
          {
            n: "Animal Company",
            c: 0,
            ex: [],
            p: [
              [
                null,
                [
                  {"t":"Animal Company \"metaquestcustomapifailed\" error on Meta Quest 3","u":[],"v":""},
                  {"t":"Animal Company not loading on Meta Quest 3","u":[],"v":""},
                  {"t":"Animal Company lag and disconnecting on Quest 3","u":[],"v":""}
                ]
              ]
            ],
            ic: "vr"
          }
        ]
      }
    ]
  },
  {
    d: "Xbox",
    note: "Postponed until we buy an Xbox.",
    folders: [
      {
        f: "Xbox Series X|S (postponed)",
        ph: 4,
        dev: ["Xbox"],
        items: [
          {
            n: "Won't turn on / power",
            c: 0,
            ex: [],
            ic: "power"
          },
          {
            n: "Display and HDMI",
            c: 0,
            ex: [],
            ic: "tv"
          },
          {
            n: "Sound",
            c: 0,
            ex: [],
            ic: "sound"
          },
          {
            n: "Wi-Fi and online connection",
            c: 0,
            ex: [],
            ic: "wifi"
          },
          {
            n: "Storage and downloads",
            c: 0,
            ex: [],
            ic: "disk"
          },
          {
            n: "System updates",
            c: 0,
            ex: [],
            ic: "update"
          },
          {
            n: "Performance and heat",
            c: 0,
            ex: [],
            ic: "heat"
          },
          {
            n: "Settings",
            c: 0,
            ex: [],
            ic: "gear"
          },
          {
            n: "Error codes",
            c: 0,
            ex: [],
            ic: "alert"
          },
          {
            n: "Xbox controller",
            c: 0,
            ex: [],
            ic: "pad"
          }
        ]
      },
      {
        f: "Xbox games (postponed)",
        ph: 4,
        dev: ["Xbox"],
        items: [
          {
            n: "GTA 6",
            c: 0,
            ex: [],
            ic: "game",
            apps: [
              {
                n: "Crashes and won't launch",
                c: 0,
                ex: []
              },
              {
                n: "Lag, ping and connection",
                c: 0,
                ex: []
              },
              {
                n: "Saves and progress",
                c: 0,
                ex: []
              },
              {
                n: "Settings, graphics and controls",
                c: 0,
                ex: []
              },
              {
                n: "Error codes",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Call of Duty",
            c: 0,
            ex: [],
            ic: "game",
            apps: [
              {
                n: "Crashes and won't launch",
                c: 0,
                ex: []
              },
              {
                n: "Lag, ping and connection",
                c: 0,
                ex: []
              },
              {
                n: "Saves and progress",
                c: 0,
                ex: []
              },
              {
                n: "Settings, graphics and controls",
                c: 0,
                ex: []
              },
              {
                n: "Error codes",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Fortnite",
            c: 0,
            ex: [],
            ic: "game",
            apps: [
              {
                n: "Crashes and won't launch",
                c: 0,
                ex: []
              },
              {
                n: "Lag, ping and connection",
                c: 0,
                ex: []
              },
              {
                n: "Saves and progress",
                c: 0,
                ex: []
              },
              {
                n: "Settings, graphics and controls",
                c: 0,
                ex: []
              },
              {
                n: "Error codes",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "EA FC",
            c: 0,
            ex: [],
            ic: "game",
            apps: [
              {
                n: "Crashes and won't launch",
                c: 0,
                ex: []
              },
              {
                n: "Lag, ping and connection",
                c: 0,
                ex: []
              },
              {
                n: "Saves and progress",
                c: 0,
                ex: []
              },
              {
                n: "Settings, graphics and controls",
                c: 0,
                ex: []
              },
              {
                n: "Error codes",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Minecraft",
            c: 0,
            ex: [],
            ic: "game",
            apps: [
              {
                n: "Crashes and won't launch",
                c: 0,
                ex: []
              },
              {
                n: "Lag, ping and connection",
                c: 0,
                ex: []
              },
              {
                n: "Saves and progress",
                c: 0,
                ex: []
              },
              {
                n: "Settings, graphics and controls",
                c: 0,
                ex: []
              },
              {
                n: "Error codes",
                c: 0,
                ex: []
              }
            ]
          }
        ]
      }
    ]
  },
  {
    d: "Mobile",
    note: "Mobile games. iPhone and Android versions are separate lists.",
    folders: [
      {
        f: "iPhone games",
        ph: 1,
        dev: ["iPhone"],
        items: [
          {
            n: "PUBG Mobile",
            c: 0,
            ex: [],
            ic: "game",
            apps: [
              {
                n: "Crashes and won't launch",
                c: 0,
                ex: []
              },
              {
                n: "Lag, ping and connection",
                c: 0,
                ex: []
              },
              {
                n: "Saves and progress",
                c: 0,
                ex: []
              },
              {
                n: "Settings, graphics and controls",
                c: 0,
                ex: []
              },
              {
                n: "Error codes",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Free Fire",
            c: 0,
            ex: [],
            ic: "game",
            apps: [
              {
                n: "Crashes and won't launch",
                c: 0,
                ex: []
              },
              {
                n: "Lag, ping and connection",
                c: 0,
                ex: []
              },
              {
                n: "Saves and progress",
                c: 0,
                ex: []
              },
              {
                n: "Settings, graphics and controls",
                c: 0,
                ex: []
              },
              {
                n: "Error codes",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Mobile Legends",
            c: 0,
            ex: [],
            ic: "game",
            apps: [
              {
                n: "Crashes and won't launch",
                c: 0,
                ex: []
              },
              {
                n: "Lag, ping and connection",
                c: 0,
                ex: []
              },
              {
                n: "Saves and progress",
                c: 0,
                ex: []
              },
              {
                n: "Settings, graphics and controls",
                c: 0,
                ex: []
              },
              {
                n: "Error codes",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Roblox",
            c: 41,
            ex: ["Roblox Showing \"This Experience Is Unavailable\"? FIX It NOW! (2026)","Roblox Showing \"Content Not Accessible\"? You're Missing This Setting!","Roblox Low Memory Warning? Fix This Before Your Game Crashes!]","Want to Keep Roblox Running After Closing It? Try This!"],
            ic: "game",
            apps: [
              {
                n: "Crashes and won't launch",
                c: 25,
                ex: ["Roblox Showing \"This Experience Is Unavailable\"? FIX It NOW! (2026)","Roblox Showing \"Content Not Accessible\"? You're Missing This Setting!","Roblox Low Memory Warning? Fix This Before Your Game Crashes!]","Want to Keep Roblox Running After Closing It? Try This!"]
              },
              {
                n: "Lag, ping and connection",
                c: 8,
                ex: ["Roblox Lagging on iPhone? The #1 Setting You Need to Change!","Roblox Keeps Disconnecting on iPhone? DO This Immediately!","Roblox Game Connection Lost on iPhone? Fix It in Minutes!","How to Roblox Keeps Disconnecting on iPhone? Fix Roblox Network Errors, Crashes & Loading Issue Now!"]
              },
              {
                n: "Saves and progress",
                c: 0,
                ex: []
              },
              {
                n: "Settings, graphics and controls",
                c: 3,
                ex: ["Find Your Favorite Items in Roblox on iPhone (They're Not Gone!)","How to Change Roblox App Theme on iPhone | Enable Dark & Light Mode Easily","How to Hide Social Links from Friends in Roblox on iPhone | Roblox Privacy Settings Guide"]
              },
              {
                n: "Error codes",
                c: 5,
                ex: ["Roblox Error 403 Got You Stuck? This Works Every Time!","Roblox Error 267 on iPhone? Try This Fix Before Anything Else!","Roblox Error Code 279 on iPhone? Here's the Fix!","Fix Roblox Error Code 277 on iPhone | Roblox Keeps Disconnecting? Easy iOS Fix!"]
              }
            ]
          },
          {
            n: "Fortnite",
            c: 5,
            ex: ["Fortnite FPS Drops on iPhone? Try This NOW!","Fortnite “Failed to Download Client Settings” FIX! Try This iPhone Trick!","Fortnite “Pak is Invalid” Error on iPhone? Do This NOW!","Fortnite Matchmaking Error on iPhone? Do This Now!"],
            ic: "game",
            apps: [
              {
                n: "Crashes and won't launch",
                c: 1,
                ex: ["Fortnite “Failed to Download Client Settings” FIX! Try This iPhone Trick!"]
              },
              {
                n: "Lag, ping and connection",
                c: 3,
                ex: ["Fortnite FPS Drops on iPhone? Try This NOW!","Fortnite Matchmaking Error on iPhone? Do This Now!","How to Fix “An Error Occurred Connecting to Epic Servers” on Fortnite iPhone!"]
              },
              {
                n: "Saves and progress",
                c: 0,
                ex: []
              },
              {
                n: "Settings, graphics and controls",
                c: 0,
                ex: []
              },
              {
                n: "Error codes",
                c: 1,
                ex: ["Fortnite “Pak is Invalid” Error on iPhone? Do This NOW!"]
              }
            ]
          },
          {
            n: "Minecraft",
            c: 0,
            ex: [],
            ic: "game",
            apps: [
              {
                n: "Crashes and won't launch",
                c: 0,
                ex: []
              },
              {
                n: "Lag, ping and connection",
                c: 0,
                ex: []
              },
              {
                n: "Saves and progress",
                c: 0,
                ex: []
              },
              {
                n: "Settings, graphics and controls",
                c: 0,
                ex: []
              },
              {
                n: "Error codes",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Call of Duty Mobile",
            c: 1,
            ex: ["COD Mobile Keeps Crashing on iPhone? Do This NOW!"],
            ic: "game",
            apps: [
              {
                n: "Crashes and won't launch",
                c: 1,
                ex: ["COD Mobile Keeps Crashing on iPhone? Do This NOW!"]
              },
              {
                n: "Lag, ping and connection",
                c: 0,
                ex: []
              },
              {
                n: "Saves and progress",
                c: 0,
                ex: []
              },
              {
                n: "Settings, graphics and controls",
                c: 0,
                ex: []
              },
              {
                n: "Error codes",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Genshin Impact",
            c: 0,
            ex: [],
            ic: "game",
            apps: [
              {
                n: "Crashes and won't launch",
                c: 0,
                ex: []
              },
              {
                n: "Lag, ping and connection",
                c: 0,
                ex: []
              },
              {
                n: "Saves and progress",
                c: 0,
                ex: []
              },
              {
                n: "Settings, graphics and controls",
                c: 0,
                ex: []
              },
              {
                n: "Error codes",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "eFootball",
            c: 0,
            ex: [],
            ic: "game",
            apps: [
              {
                n: "Crashes and won't launch",
                c: 0,
                ex: []
              },
              {
                n: "Lag, ping and connection",
                c: 0,
                ex: []
              },
              {
                n: "Saves and progress",
                c: 0,
                ex: []
              },
              {
                n: "Settings, graphics and controls",
                c: 0,
                ex: []
              },
              {
                n: "Error codes",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "EA FC",
            c: 0,
            ex: [],
            ic: "game",
            apps: [
              {
                n: "Crashes and won't launch",
                c: 0,
                ex: []
              },
              {
                n: "Lag, ping and connection",
                c: 0,
                ex: []
              },
              {
                n: "Saves and progress",
                c: 0,
                ex: []
              },
              {
                n: "Settings, graphics and controls",
                c: 0,
                ex: []
              },
              {
                n: "Error codes",
                c: 0,
                ex: []
              }
            ]
          }
        ]
      },
      {
        f: "Android games",
        ph: 1,
        dev: ["Android"],
        items: [
          {
            n: "PUBG Mobile",
            c: 0,
            ex: [],
            ic: "game",
            apps: [
              {
                n: "Crashes and won't launch",
                c: 0,
                ex: []
              },
              {
                n: "Lag, ping and connection",
                c: 0,
                ex: []
              },
              {
                n: "Saves and progress",
                c: 0,
                ex: []
              },
              {
                n: "Settings, graphics and controls",
                c: 0,
                ex: []
              },
              {
                n: "Error codes",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Free Fire",
            c: 14,
            ex: ["Your Free Fire Fire Button Is WRONG! Fix It on Android","Free Fire Stuck on “Reading Game Info”? Try This NOW!","Free Fire Ping Is Too High? Do This NOW!","Free Fire Won’t Install Resources? Do This Before Anything Else!"],
            ic: "game",
            apps: [
              {
                n: "Crashes and won't launch",
                c: 11,
                ex: ["Free Fire Stuck on “Reading Game Info”? Try This NOW!","Free Fire Won’t Install Resources? Do This Before Anything Else!","How to Fix Free Fire Black Screen Problem on Android (100% Working)","Free Fire Not Opening? Fix “Failed to Retrieve Version Config 2” in 2 Minutes!"]
              },
              {
                n: "Lag, ping and connection",
                c: 1,
                ex: ["Free Fire Ping Is Too High? Do This NOW!"]
              },
              {
                n: "Saves and progress",
                c: 0,
                ex: []
              },
              {
                n: "Settings, graphics and controls",
                c: 2,
                ex: ["Your Free Fire Fire Button Is WRONG! Fix It on Android","Can't Download Free Fire from Play Store? Try These Fixes!"]
              },
              {
                n: "Error codes",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Mobile Legends",
            c: 22,
            ex: ["How to Change Language on Mobile Legends Android | MLBB Language & Voice Settings","How to Enable Voice Chat on Mobile Legends | Fix MLBB Voice Chat & Mic Not Working","How To Reduce Mobile Legends Storage Use | Fix MLBB Storage Full & Huge Game Size","How To Fix Mobile Legends Voice Chat SDK Is Being Updated | MLBB Mic Not Working Fix"],
            ic: "game",
            apps: [
              {
                n: "Crashes and won't launch",
                c: 13,
                ex: ["How to Enable Voice Chat on Mobile Legends | Fix MLBB Voice Chat & Mic Not Working","How To Fix Mobile Legends Voice Chat SDK Is Being Updated | MLBB Mic Not Working Fix","How To Fix Failed to Extract Resources Needed by IL2CPP in Mobile Legends Android","How To Fix Mobile Legends Error Loading Files on Android | MLBB Loading Stuck Solution"]
              },
              {
                n: "Lag, ping and connection",
                c: 5,
                ex: ["How To Fix Mobile Legends Lag on Android | Solve MLBB High Ping, FPS Drop & Gameplay Lag","Mobile Legends Current Network Is Unavailable on Android | Easy Fixes That Work","High Ping Issues on MLBB Android FIX | Stop Lag & Boost Mobile Legends Ping","FIX Your Mobile Legends Account When It Says Already Connected to Another Game Progress?"]
              },
              {
                n: "Saves and progress",
                c: 1,
                ex: ["WARNING Don't Let Mobile Legends Friendship Issues COST YOU Progress"]
              },
              {
                n: "Settings, graphics and controls",
                c: 3,
                ex: ["How to Change Language on Mobile Legends Android | MLBB Language & Voice Settings","How To Reduce Mobile Legends Storage Use | Fix MLBB Storage Full & Huge Game Size","Fix MLBB Quick Chat No Sound on Android | Mobile Legends No Voice Audio Issue Solved"]
              },
              {
                n: "Error codes",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Roblox",
            c: 0,
            ex: [],
            ic: "game",
            apps: [
              {
                n: "Crashes and won't launch",
                c: 0,
                ex: []
              },
              {
                n: "Lag, ping and connection",
                c: 0,
                ex: []
              },
              {
                n: "Saves and progress",
                c: 0,
                ex: []
              },
              {
                n: "Settings, graphics and controls",
                c: 0,
                ex: []
              },
              {
                n: "Error codes",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Fortnite",
            c: 0,
            ex: [],
            ic: "game",
            apps: [
              {
                n: "Crashes and won't launch",
                c: 0,
                ex: []
              },
              {
                n: "Lag, ping and connection",
                c: 0,
                ex: []
              },
              {
                n: "Saves and progress",
                c: 0,
                ex: []
              },
              {
                n: "Settings, graphics and controls",
                c: 0,
                ex: []
              },
              {
                n: "Error codes",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Minecraft",
            c: 0,
            ex: [],
            ic: "game",
            apps: [
              {
                n: "Crashes and won't launch",
                c: 0,
                ex: []
              },
              {
                n: "Lag, ping and connection",
                c: 0,
                ex: []
              },
              {
                n: "Saves and progress",
                c: 0,
                ex: []
              },
              {
                n: "Settings, graphics and controls",
                c: 0,
                ex: []
              },
              {
                n: "Error codes",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Call of Duty Mobile",
            c: 0,
            ex: [],
            ic: "game",
            apps: [
              {
                n: "Crashes and won't launch",
                c: 0,
                ex: []
              },
              {
                n: "Lag, ping and connection",
                c: 0,
                ex: []
              },
              {
                n: "Saves and progress",
                c: 0,
                ex: []
              },
              {
                n: "Settings, graphics and controls",
                c: 0,
                ex: []
              },
              {
                n: "Error codes",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Genshin Impact",
            c: 1,
            ex: ["Genshin Impact Not Working? Checkout This Samsung Hack!"],
            ic: "game",
            apps: [
              {
                n: "Crashes and won't launch",
                c: 1,
                ex: ["Genshin Impact Not Working? Checkout This Samsung Hack!"]
              },
              {
                n: "Lag, ping and connection",
                c: 0,
                ex: []
              },
              {
                n: "Saves and progress",
                c: 0,
                ex: []
              },
              {
                n: "Settings, graphics and controls",
                c: 0,
                ex: []
              },
              {
                n: "Error codes",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "eFootball",
            c: 33,
            ex: ["Wanna Change Formation on eFootball? Here's the Trick!","Can't Find Reserves Players in eFootball? Here's Where They're Hiding!","Your eFootball Is Lagging Because of THIS Setting! Watch This!","How to See Opponent Player Names in eFootball Mobile (Hidden Setting!)"],
            ic: "game",
            apps: [
              {
                n: "Crashes and won't launch",
                c: 11,
                ex: ["Your eFootball May Be Failing Because of This!","eFootball 2026 Not Working on Android? Try This Before Anything Else!","eFootball App Not Installed on Android? Fix This Before You Give Up!","Unable to Implement Live Update Data? Fix eFootball Mobile on Android (2026)"]
              },
              {
                n: "Lag, ping and connection",
                c: 7,
                ex: ["Your eFootball Is Lagging Because of THIS Setting! Watch This!","eFootball High FPS Lag? Fix Lag & Frame Drops on Android!","eFootball Matchmaking Failed? Fix It on Android Now!","Unable to Proceed to Match in eFootball? FIX It Now!"]
              },
              {
                n: "Saves and progress",
                c: 1,
                ex: ["eFootball ‘There is No Data to Transfer’ Error? Do THIS Instead!"]
              },
              {
                n: "Settings, graphics and controls",
                c: 14,
                ex: ["Wanna Change Formation on eFootball? Here's the Trick!","Can't Find Reserves Players in eFootball? Here's Where They're Hiding!","How to See Opponent Player Names in eFootball Mobile (Hidden Setting!)","MOST PLAYERS DON'T KNOW THIS! Check Your eFootball Balance Sheet"]
              },
              {
                n: "Error codes",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "EA FC",
            c: 0,
            ex: [],
            ic: "game",
            apps: [
              {
                n: "Crashes and won't launch",
                c: 0,
                ex: []
              },
              {
                n: "Lag, ping and connection",
                c: 0,
                ex: []
              },
              {
                n: "Saves and progress",
                c: 0,
                ex: []
              },
              {
                n: "Settings, graphics and controls",
                c: 0,
                ex: []
              },
              {
                n: "Error codes",
                c: 0,
                ex: []
              }
            ]
          }
        ]
      }
    ]
  },
  {
    d: "PC games",
    note: "Game problems on PC only. Windows, drivers and hardware go to Social Analytic 360.",
    folders: [
      {
        f: "Launchers",
        ph: 2,
        dev: ["PC"],
        items: [
          {
            n: "Steam",
            c: 12,
            ex: ["You've Been Taking Steam Screenshots the Hard Way! Mac Shortcuts!","Turn This OFF Before Steam Ruins Your Next Gaming Session!","Your Steam Game Files Might Be Corrupted on Mac! Here's How to Check","Steam Overlay on Mac? Enable or Disable It in Seconds!"],
            ic: "game",
            apps: [
              {
                n: "Crashes and won't launch",
                c: 4,
                ex: ["Your Mac Won't Open Steam Automatically Until You Enable This!","Steam Not Working on Your Mac? Try This!","Steam Not Opening on Mac? Fix It in Seconds!","Want to Play Steam Games on Mac? Here's How to Install It!"]
              },
              {
                n: "Lag, ping and connection",
                c: 0,
                ex: []
              },
              {
                n: "Saves and progress",
                c: 1,
                ex: ["Your Steam Game Files Might Be Corrupted on Mac! Here's How to Check"]
              },
              {
                n: "Settings, graphics and controls",
                c: 7,
                ex: ["You've Been Taking Steam Screenshots the Hard Way! Mac Shortcuts!","Turn This OFF Before Steam Ruins Your Next Gaming Session!","Steam Overlay on Mac? Enable or Disable It in Seconds!","Wanna Use Steam in Your Preferred Language on Your Mac? Do This!"]
              },
              {
                n: "Error codes",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Epic Games Launcher",
            c: 0,
            ex: [],
            ic: "game",
            apps: [
              {
                n: "Crashes and won't launch",
                c: 0,
                ex: []
              },
              {
                n: "Lag, ping and connection",
                c: 0,
                ex: []
              },
              {
                n: "Saves and progress",
                c: 0,
                ex: []
              },
              {
                n: "Settings, graphics and controls",
                c: 0,
                ex: []
              },
              {
                n: "Error codes",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "EA app",
            c: 0,
            ex: [],
            ic: "game",
            apps: [
              {
                n: "Crashes and won't launch",
                c: 0,
                ex: []
              },
              {
                n: "Lag, ping and connection",
                c: 0,
                ex: []
              },
              {
                n: "Saves and progress",
                c: 0,
                ex: []
              },
              {
                n: "Settings, graphics and controls",
                c: 0,
                ex: []
              },
              {
                n: "Error codes",
                c: 0,
                ex: []
              }
            ]
          }
        ]
      },
      {
        f: "PC games",
        ph: 2,
        dev: ["PC"],
        items: [
          {
            n: "Valorant",
            c: 0,
            ex: [],
            ic: "game",
            apps: [
              {
                n: "Crashes and won't launch",
                c: 0,
                ex: []
              },
              {
                n: "Lag, ping and connection",
                c: 0,
                ex: []
              },
              {
                n: "Saves and progress",
                c: 0,
                ex: []
              },
              {
                n: "Settings, graphics and controls",
                c: 0,
                ex: []
              },
              {
                n: "Error codes",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Fortnite",
            c: 0,
            ex: [],
            ic: "game",
            apps: [
              {
                n: "Crashes and won't launch",
                c: 0,
                ex: []
              },
              {
                n: "Lag, ping and connection",
                c: 0,
                ex: []
              },
              {
                n: "Saves and progress",
                c: 0,
                ex: []
              },
              {
                n: "Settings, graphics and controls",
                c: 0,
                ex: []
              },
              {
                n: "Error codes",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Roblox",
            c: 3,
            ex: ["Roblox Chat Option Missing on PC? Do This Now!","Roblox Error Code 524 on Your Pc? DO This FAST!","Wanna Know How to Respawn in Roblox on PC? Checkout This!"],
            ic: "game",
            apps: [
              {
                n: "Crashes and won't launch",
                c: 0,
                ex: []
              },
              {
                n: "Lag, ping and connection",
                c: 0,
                ex: []
              },
              {
                n: "Saves and progress",
                c: 0,
                ex: []
              },
              {
                n: "Settings, graphics and controls",
                c: 2,
                ex: ["Roblox Chat Option Missing on PC? Do This Now!","Wanna Know How to Respawn in Roblox on PC? Checkout This!"]
              },
              {
                n: "Error codes",
                c: 1,
                ex: ["Roblox Error Code 524 on Your Pc? DO This FAST!"]
              }
            ]
          },
          {
            n: "Minecraft",
            c: 0,
            ex: [],
            ic: "game",
            apps: [
              {
                n: "Crashes and won't launch",
                c: 0,
                ex: []
              },
              {
                n: "Lag, ping and connection",
                c: 0,
                ex: []
              },
              {
                n: "Saves and progress",
                c: 0,
                ex: []
              },
              {
                n: "Settings, graphics and controls",
                c: 0,
                ex: []
              },
              {
                n: "Error codes",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Call of Duty",
            c: 0,
            ex: [],
            ic: "game",
            apps: [
              {
                n: "Crashes and won't launch",
                c: 0,
                ex: []
              },
              {
                n: "Lag, ping and connection",
                c: 0,
                ex: []
              },
              {
                n: "Saves and progress",
                c: 0,
                ex: []
              },
              {
                n: "Settings, graphics and controls",
                c: 0,
                ex: []
              },
              {
                n: "Error codes",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Counter-Strike 2",
            c: 0,
            ex: [],
            ic: "game",
            apps: [
              {
                n: "Crashes and won't launch",
                c: 0,
                ex: []
              },
              {
                n: "Lag, ping and connection",
                c: 0,
                ex: []
              },
              {
                n: "Saves and progress",
                c: 0,
                ex: []
              },
              {
                n: "Settings, graphics and controls",
                c: 0,
                ex: []
              },
              {
                n: "Error codes",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "GTA 5",
            c: 0,
            ex: [],
            ic: "game",
            apps: [
              {
                n: "Crashes and won't launch",
                c: 0,
                ex: []
              },
              {
                n: "Lag, ping and connection",
                c: 0,
                ex: []
              },
              {
                n: "Saves and progress",
                c: 0,
                ex: []
              },
              {
                n: "Settings, graphics and controls",
                c: 0,
                ex: []
              },
              {
                n: "Error codes",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "EA FC",
            c: 0,
            ex: [],
            ic: "game",
            apps: [
              {
                n: "Crashes and won't launch",
                c: 0,
                ex: []
              },
              {
                n: "Lag, ping and connection",
                c: 0,
                ex: []
              },
              {
                n: "Saves and progress",
                c: 0,
                ex: []
              },
              {
                n: "Settings, graphics and controls",
                c: 0,
                ex: []
              },
              {
                n: "Error codes",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Genshin Impact",
            c: 0,
            ex: [],
            ic: "game",
            apps: [
              {
                n: "Crashes and won't launch",
                c: 0,
                ex: []
              },
              {
                n: "Lag, ping and connection",
                c: 0,
                ex: []
              },
              {
                n: "Saves and progress",
                c: 0,
                ex: []
              },
              {
                n: "Settings, graphics and controls",
                c: 0,
                ex: []
              },
              {
                n: "Error codes",
                c: 0,
                ex: []
              }
            ]
          }
        ]
      }
    ]
  },
  {
    d: "Trending",
    note: "Updated 7 Dec 2026. Only hot trends that fit FixSonic (game and console problems). Dead trends get removed.",
    folders: [
      {
        f: "Trending now",
        ph: 1,
        dev: ["PS5"],
        items: [
          {
            n: "GTA 6 on PS5",
            ic: "game",
            heat: 5,
            since: "19 Nov",
            today: true,
            dev: "PS5, PS5 Slim and PS5 Pro",
            c: 1,
            ex: ["Here's How to Pre-load GTA 6 on PS5!"],
            link: [0,2,0],
            why: "Patch 1.003.001 came out on 8 Dec: it fixed Fully Catered, Power Play, The Cartel Heist, autosaves and the loot bag money glitch, but not the weather bug, missing outfits or the CE-108255-1 crash. Still open this week: Chapter 5 wardrobe softlock, Raul not calling, Cal and Wyman not texting. Opens the full GTA 6 PS5 lists, newest first.",
            p: []
          },
          {
            n: "GTA 6 patch 1.003.001 and mission bugs",
            ic: "game",
            heat: 5,
            since: "8 Dec",
            today: true,
            dev: "PS5",
            c: 0,
            ex: [],
            why: "Patch 1.003.001 (8 Dec, PS5 and Xbox) fixed three story missions, but players still report crashes and side missions that never continue. No newer patch yet.",
            p: [
              [
                null,
                [
                  {"t":"What GTA 6 update 1.003.001 fixed (and what's still broken) on PS5","u":[],"v":"out 8 Dec","hot":1},
                  {"t":"GTA 6 Fully Catered crashes at the delivery cutscene or shows up twice on PS5","u":[],"v":"fixed in 1.003.001, still reported","hot":3},
                  {"t":"GTA 6 Power Play: can't take the photos or flip the whiteboard on PS5","u":[],"v":"fixed in 1.003.001, update first"},
                  {"t":"GTA 6 Cartel Heist explosive bags gone from the van on PS5","u":[],"v":"fixed in 1.003.001, update first"},
                  {"t":"GTA 6 stuck in Joey's Mod Shop or Scooter Bros won't deliver your car on PS5","u":[],"v":"patched; older-save trick works","hot":1},
                  {"t":"GTA 6 Cal never calls back after the second fish (Chapter 3) on PS5","u":[],"v":"top 10 bugs this week, no patch","hot":3},
                  {"t":"GTA 6 Wyman never texts or the $1,500 Transgressor payment won't go through on PS5","u":[],"v":"since 5 Dec, not fixed","hot":3},
                  {"t":"GTA 6 fifth Keep It PG race missing at Port Gellhorn Raceway (blocks 100%) on PS5","u":[],"v":"let a day pass in game"},
                  {"t":"GTA 6 Casa Guardia valuables not counting on PS5","u":[],"v":"go back for the respawned item"}
                ]
              ]
            ]
          },
          {
            n: "GTA 6 odd glitches",
            ic: "game",
            heat: 3,
            since: "14 Dec",
            today: true,
            dev: "PS5",
            c: 0,
            ex: [],
            why: "Small but common glitches that players found their own fixes for. Rockstar has not patched them yet.",
            p: [
              [
                null,
                [
                  {"t":"GTA 6 Lucia's body keeps going back to a lean build on PS5","u":[],"v":"keep Strength at 4/5"},
                  {"t":"GTA 6 Jason won't stop sweating on PS5","u":[],"v":"fix: full workout at the gym"},
                  {"t":"GTA 6 bought garages not on the map or \"You can't store this vehicle here\" on PS5","u":[],"v":"open each garage in the real-estate app"}
                ]
              ]
            ]
          },
          {
            n: "GTA 6 tips people are searching",
            ic: "game",
            heat: 4,
            since: "14 Dec",
            today: true,
            dev: "PS5",
            c: 0,
            ex: [],
            why: "Rising Google searches this week (Viral Mint): car registration, Criminal Profile and chapter count, plus top YouTube how-to searches from new players.",
            p: [
              [
                null,
                [
                  {"t":"How to register a stolen car as your own in GTA 6 (PS5)","u":[],"v":"search +4,350%; not in Chapter 1","hot":1},
                  {"t":"GTA 6 Criminal Profile explained: what police remember about you","u":[],"v":"search +4,300%"},
                  {"t":"GTA 6 beginner tips on PS5: make money fast and hidden controls (Focus, auto-drive)","u":[],"v":"top YouTube how-to searches"},
                  {"t":"How many chapters are in GTA 6? (spoiler-free)","u":[],"v":"search +12,250%"}
                ]
              ]
            ]
          },
          {
            n: "PS5 update 26.07-14.23.00 problems",
            ic: "update",
            heat: 4,
            since: "17 Nov",
            dev: "PS5",
            c: 0,
            ex: [],
            link: [0,0,5],
            why: "Required before GTA 6, so almost every PS5 installed it. Players report stuck downloads and games crashing right after it. Opens the PS5 System updates list.",
            p: []
          },
          {
            n: "PlayStation Portal",
            ic: "wifi",
            heat: 4,
            since: "7 Dec",
            today: true,
            dev: "PS Portal",
            c: 0,
            ex: [],
            why: "Portal update 8.0.0 (7 Dec) moved the touch pad button and opened cloud streaming to kids' accounts, and GTA 6 now cloud streams to Portal with PS Plus Premium (no PS5 needed). Searches for Portal firmware notes and GTA 6 on Portal are climbing fast (Viral Mint, 13 Dec). PSN sign-in problems stay on Tech Analytics 360.",
            p: [
              [
                null,
                [
                  {"t":"What's new in PS Portal update 8.0.0: where the touch pad button went","u":[],"v":"out 7 Dec","hot":1},
                  {"t":"Play GTA 6 on PS Portal without a PS5 (cloud streaming)","u":[],"v":"needs PS Plus Premium + digital game","hot":1},
                  {"t":"GTA 6 on PS Portal: Remote Play vs cloud streaming, which runs better","u":[],"v":""},
                  {"t":"Let your kid cloud stream games on PS Portal (new in 8.0.0)","u":[],"v":"Premium; parental controls still apply"},
                  {"t":"PS Portal not connecting to PS5 or saying \"Something went wrong\"","u":[],"v":"top search"},
                  {"t":"PS Portal not connecting to your phone hotspot (iPhone too)","u":[],"v":""},
                  {"t":"PS Portal won't turn on or won't charge","u":[],"v":""},
                  {"t":"PS Portal lagging? Best settings for smooth play","u":[],"v":""},
                  {"t":"Use PS Portal away from home and on hotel Wi-Fi","u":[],"v":"holiday travel"},
                  {"t":"PS Portal tips and tricks every owner should know","u":[],"v":""}
                ]
              ]
            ]
          },
          {
            n: "EA FC 27 on PS5",
            ic: "ball",
            heat: 4,
            since: "Oct",
            dev: "PS5",
            c: 0,
            ex: [],
            why: "EA forums are full of FC 27 players who can't reach EA servers or Ultimate Team on PS5, plus CE-108255-1 crashes.",
            p: [
              [
                null,
                [
                  {"t":"EA FC 27 \"You have lost your online connection\" on PS5","u":[],"v":""},
                  {"t":"EA FC 27 can't connect to Ultimate Team on PS5","u":[],"v":""},
                  {"t":"EA FC 27 crashing with CE-108255-1 on PS5","u":[],"v":""},
                  {"t":"EA FC 27 keeps disconnecting from Rivals on PS5","u":[],"v":""},
                  {"t":"EA FC 27 stutter and speed-up lag on PS5","u":[],"v":""}
                ]
              ]
            ]
          },
          {
            n: "Christmas: new console setup",
            ic: "gift",
            heat: 4,
            since: "now, peaks 25 Dec",
            dev: "PS5, Switch 2 and Quest 3S",
            c: 0,
            ex: [],
            why: "Millions open a new console on Christmas morning and hit the first-setup update, pairing and transfer problems. Make these before 20 Dec.",
            p: [
              [
                null,
                [
                  {"t":"New PS5 stuck on the first update during setup","u":[],"v":""},
                  {"t":"Move games and saves from PS4 or old PS5 to a new PS5","u":[],"v":""},
                  {"t":"System transfer from Switch to Switch 2 not working","u":[],"v":""},
                  {"t":"New Meta Quest 3S stuck on update during setup","u":[],"v":"happened last Christmas"},
                  {"t":"Pair a second DualSense to a new PS5","u":[],"v":""}
                ]
              ]
            ]
          },
          {
            n: "Roblox connection errors",
            ic: "wifi",
            heat: 3,
            since: "Nov",
            dev: "PC and iPhone",
            c: 18,
            ex: ["Roblox Error Code 524 on Your Pc? DO This FAST!","Roblox Error 403 Got You Stuck? This Works Every Time!","Roblox Error 267 on iPhone? Try This Fix Before Anything Else!","Roblox Keeps Disconnecting on iPhone? DO This Immediately!"],
            why: "Outage reports keep spiking with errors 529, 277 and 9007. Roblox already does well on this channel.",
            p: [
              [
                null,
                [
                  {"t":"Roblox error 529 on PC","u":[],"v":""},
                  {"t":"Roblox error 9007 on iPhone","u":[],"v":""},
                  {"t":"Roblox stuck on joining server on PC","u":[],"v":""},
                  {"t":"Roblox error 277 on PC","u":[],"v":""}
                ]
              ]
            ]
          }
        ]
      }
    ]
  }
];

export default topics;
