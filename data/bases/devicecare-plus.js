// DeviceCare+ topic base: devices, folders, items, apps and topic lists.
// d = device tab, f = folder, ph = phase, n = name, c = videos on the channel,
// ex = example uploaded titles, p = topic groups [[group, [{ t: title, u: uploaded titles, v: note }]]].
const topics = [
  {
    d: "Samsung Galaxy",
    note: "Our phones: Galaxy S24, S22, S21. Brand list first, model lists under the arrow.",
    folders: [
      {
        f: "Wi-Fi and Internet",
        ph: 1,
        items: [
          {
            n: "Samsung Galaxy (all models)",
            c: 17,
            ex: ["Fix Samsung WiFi Connection Failed issue | Solve Samsung Phone Wi-Fi Connection Fail issues","How to Increase Internet Speed on Samsung | Fix Slow Mobile Data & Boost Connection","How to Set Mobile Hotspot Data Limit on Samsung | Control Hotspot Usage & Boost Internet Speed","How to Fix Samsung Galaxy Connection Issues Fast | Reset Network Settings Guide"],
            p: [
              [
                "Can't connect",
                [
                  {"t":"Samsung Galaxy Wi-Fi connected but no internet","u":["Fix WiFi Connected But No Internet on Samsung Galaxy Phone","How to Fix Wi-Fi Connected but No Internet on Samsung After Update | Easy Samsung Wi-Fi Fix"],"v":"Top video on the channel, 90K views"},
                  {"t":"Samsung Galaxy Wi-Fi \"Connection failed\" error","u":["Fix Samsung WiFi Connection Failed issue | Solve Samsung Phone Wi-Fi Connection Fail issues","Fix Wi-Fi Connection Failed on Samsung Phone | Connection failed WIFI"],"v":""},
                  {"t":"Samsung Galaxy Wi-Fi not connecting to a saved network","u":["How to Fix Samsung Wi-Fi Not Connecting Problem | Easy Solutions for Galaxy Phones"],"v":""},
                  {"t":"Samsung Galaxy Wi-Fi not turning on (toggle stuck or greyed out)","u":["Fix Wi-Fi Not Turning On Problem on Samsung Galaxy | WIFI issues on Samsung android phone"],"v":""},
                  {"t":"Samsung Galaxy Wi-Fi \"Authentication error occurred\" with the right password","u":[],"v":""},
                  {"t":"Samsung Galaxy Wi-Fi stuck on \"Obtaining IP address\" or \"IP configuration failure\"","u":[],"v":""},
                  {"t":"Samsung Galaxy Wi-Fi shows \"Saved\" but won't connect automatically at home","u":[],"v":""},
                  {"t":"Samsung Galaxy can't see the 5GHz Wi-Fi network, only 2.4GHz shows","u":[],"v":""},
                  {"t":"Samsung Galaxy can't find a hidden Wi-Fi network (add network manually)","u":[],"v":""},
                  {"t":"Samsung Galaxy hotel or airport Wi-Fi login page not showing (sign-in to network)","u":[],"v":""}
                ]
              ],
              [
                "Keeps dropping",
                [
                  {"t":"Samsung Galaxy Wi-Fi keeps disconnecting after update","u":["How to Fix Samsung Wi-Fi Disconnect Issue After Update | Stop Wi-Fi Turning Off on Galaxy"],"v":""},
                  {"t":"Samsung Galaxy Wi-Fi turns on by itself (turn off Auto Wi-Fi)","u":[],"v":""},
                  {"t":"Samsung Galaxy switches to mobile data while on Wi-Fi (Intelligent Wi-Fi \"Switch to mobile data\")","u":[],"v":""},
                  {"t":"Samsung Galaxy Wi-Fi says \"Waiting for better signal\" or \"Unstable connection\" next to the router","u":[],"v":""},
                  {"t":"Samsung Galaxy Wi-Fi disconnects when the screen is off or phone is asleep","u":[],"v":""}
                ]
              ],
              [
                "Speed",
                [
                  {"t":"Samsung Galaxy Wi-Fi slow, how to boost the speed","u":["How to Fix Slow Wi-Fi Speed on Samsung Phones | Boost Internet on One UI Fast!","Boost Your WiFi Speed FAST on Samsung Devices"],"v":""},
                  {"t":"Samsung Galaxy Wi-Fi blocked or limited by the router: switch from randomized MAC to phone MAC","u":[],"v":""}
                ]
              ],
              [
                "Hidden Wi-Fi settings",
                [
                  {"t":"Unlock Samsung Galaxy's secret Connectivity Labs Wi-Fi menu","u":[],"v":""},
                  {"t":"Samsung Galaxy Home Wi-Fi inspection: find dead zones in your house (Connectivity Labs)","u":[],"v":""},
                  {"t":"Samsung Galaxy Intelligent Wi-Fi settings explained: which ones to turn off","u":[],"v":""},
                  {"t":"Samsung Galaxy \"This network may not be secure\" / suspicious network warning","u":[],"v":""},
                  {"t":"Samsung Galaxy see or delete all saved Wi-Fi networks","u":[],"v":""},
                  {"t":"Samsung Galaxy share Wi-Fi password with QR code","u":["How to Easily Share Your Wi-Fi with Friends on Samsung Using QR Code After Update"],"v":""},
                  {"t":"Samsung Galaxy set up Private DNS","u":["How to Set Up Private DNS on Samsung Phones | Block Trackers & Boost Privacy Instantly!","How to Set Up Private DNS on Samsung Galaxy | add DNS Setup for Samsung Galaxy Phones"],"v":""},
                  {"t":"Samsung Galaxy connect devices with Wi-Fi Direct","u":["How to Connect Samsung Devices Instantly Using Wi-Fi Direct After Latest Update!"],"v":""},
                  {"t":"Samsung Galaxy reset Wi-Fi and network settings","u":["How to Fix Samsung Galaxy Connection Issues Fast | Reset Network Settings Guide"],"v":""}
                ]
              ]
            ],
            ic: "wifi",
            apps: [
              {
                n: "Galaxy S24 (One UI 9)",
                c: 0,
                ex: [],
                p: [
                  [
                    null,
                    [
                      {"t":"Galaxy S24 Wi-Fi keeps dropping with \"Connection failed\" after One UI 9 update","u":[],"v":""},
                      {"t":"Galaxy S24 keeps asking for the Wi-Fi password again after One UI 9","u":[],"v":""},
                      {"t":"Galaxy S24 connects only to 2.4GHz Wi-Fi after One UI 9 (5GHz missing)","u":[],"v":""},
                      {"t":"Galaxy S24 Ultra Wi-Fi drops: turn off Wi-Fi 7 mode in Connectivity Labs (One UI 9)","u":[],"v":""},
                      {"t":"Galaxy S24 Wi-Fi connected but no internet after One UI 9 update","u":[],"v":""},
                      {"t":"Galaxy S24 Wi-Fi slow after One UI 9 update","u":[],"v":""},
                      {"t":"Galaxy S24 Wi-Fi disconnects in sleep after One UI 9 (battery settings)","u":[],"v":""},
                      {"t":"Galaxy S24 can't see 6GHz Wi-Fi 6E network","u":[],"v":""}
                    ]
                  ]
                ]
              },
              {
                n: "Galaxy S22 (One UI 8)",
                c: 0,
                ex: [],
                p: [
                  [
                    null,
                    [
                      {"t":"Galaxy S22 Wi-Fi keeps disconnecting after One UI 8 update","u":[],"v":""},
                      {"t":"Galaxy S22 Wi-Fi won't turn on after a security update","u":[],"v":""},
                      {"t":"Galaxy S22 Wi-Fi and mobile network lost after the 2026 security patch","u":[],"v":""},
                      {"t":"Galaxy S22 Wi-Fi connected but no internet on One UI 8","u":[],"v":""}
                    ]
                  ]
                ]
              },
              {
                n: "Galaxy S21 (One UI 7)",
                c: 0,
                ex: [],
                p: [
                  [
                    null,
                    [
                      {"t":"Galaxy S21 Wi-Fi turns off by itself after update (One UI 7)","u":[],"v":""},
                      {"t":"Galaxy S21 Wi-Fi won't stay connected after the 2026 security update","u":[],"v":""},
                      {"t":"Galaxy S21 Wi-Fi connected but no internet on One UI 7","u":[],"v":""}
                    ]
                  ]
                ]
              }
            ]
          }
        ]
      },
      {
        f: "Bluetooth",
        ph: 1,
        items: [
          {
            n: "Samsung Galaxy (all models)",
            c: 15,
            ex: ["How to Send Files via Bluetooth on Samsung Phones | Easy Sharing Guide for Samsung Phones","How to Connect & Pair Bluetooth Devices on Samsung Phones | Easy Fix & Setup Guide","How to Rename a Bluetooth Device on Samsung | Easy Bluetooth Name Change Guide","How to Fix Unable to Connect With a Paired Bluetooth Device on Samsung Galaxy"],
            p: [
              [
                "Pairing and connecting",
                [
                  {"t":"Samsung Galaxy Bluetooth not working","u":["How to Fix Bluetooth Not Working on Samsung Phones | Easy Bluetooth Problem Solution"],"v":""},
                  {"t":"Samsung Galaxy Bluetooth not turning on","u":["How to Fix Bluetooth Not Turning on in Samsung galaxy"],"v":""},
                  {"t":"Samsung Galaxy Bluetooth \"Couldn't pair\" error","u":["How to Fix “Couldn’t Pair” Issue on Samsung Phones | Bluetooth Not Connecting Fix"],"v":""},
                  {"t":"Samsung Galaxy not finding Bluetooth devices","u":["How to Fix Samsung Phones Not Finding Bluetooth Devices (100% Working Tips!)"],"v":""},
                  {"t":"Samsung Galaxy can't connect to an already paired Bluetooth device","u":["How to Fix Unable to Connect With a Paired Bluetooth Device on Samsung Galaxy"],"v":""},
                  {"t":"Samsung Galaxy pair and connect a Bluetooth device","u":["How to Connect & Pair Bluetooth Devices on Samsung Phones | Easy Fix & Setup Guide"],"v":""},
                  {"t":"Samsung Galaxy Bluetooth keeps disconnecting from headphones or speaker","u":[],"v":""},
                  {"t":"Samsung Galaxy Bluetooth connected but no sound","u":[],"v":""},
                  {"t":"Samsung Galaxy \"Bluetooth keeps stopping\" error (clear Bluetooth app data)","u":[],"v":""}
                ]
              ],
              [
                "Audio quality",
                [
                  {"t":"Samsung Galaxy Bluetooth audio stuttering or choppy (turn off A2DP hardware offload)","u":[],"v":""},
                  {"t":"Samsung Galaxy Bluetooth volume too low or out of sync (Disable absolute volume)","u":[],"v":""},
                  {"t":"Samsung Galaxy change Bluetooth audio codec: LDAC, aptX, AAC, SSC","u":[],"v":""},
                  {"t":"Samsung Galaxy Bluetooth audio delay in videos and games","u":[],"v":""},
                  {"t":"Samsung Galaxy Bluetooth mic not working on calls (caller can't hear you)","u":[],"v":""}
                ]
              ],
              [
                "Car Bluetooth",
                [
                  {"t":"Samsung Galaxy car Bluetooth connects for calls but not music (turn on Media audio)","u":[],"v":""},
                  {"t":"Samsung Galaxy contacts and messages not showing in the car (Bluetooth contact sharing)","u":[],"v":""},
                  {"t":"Samsung Galaxy music starts playing by itself when the car connects","u":[],"v":""},
                  {"t":"Samsung Galaxy car Bluetooth track info and controls not working (change AVRCP version)","u":[],"v":""}
                ]
              ],
              [
                "Features and settings",
                [
                  {"t":"Samsung Galaxy Dual audio: play to two Bluetooth headphones at once","u":[],"v":""},
                  {"t":"Samsung Galaxy Separate app sound: one app on Bluetooth, the rest on the speaker","u":[],"v":""},
                  {"t":"Samsung Galaxy see Bluetooth headphone battery level","u":[],"v":""},
                  {"t":"Samsung Galaxy Bluetooth turns on by itself","u":["How to Stop Samsung Bluetooth Turning ON Automatically | Easy Fix for All Galaxy Phones","Fix Bluetooth Automatically Turning On Samsung Galaxy | Solve Bluetooth Automatically Turning On"],"v":""},
                  {"t":"Samsung Galaxy turn off Bluetooth scanning","u":["How to Turn Off Bluetooth Scanning on Samsung & Save Battery Life Fast!"],"v":""},
                  {"t":"Samsung Galaxy rename a Bluetooth device","u":["How to Rename a Bluetooth Device on Samsung | Easy Bluetooth Name Change Guide"],"v":""},
                  {"t":"Samsung Galaxy unpair or remove a Bluetooth device","u":["How to Unpair or Remove Bluetooth Device from Samsung Phone | Easy Fix Guide"],"v":""},
                  {"t":"Samsung Galaxy send files over Bluetooth","u":["How to Send Files via Bluetooth on Samsung Phones | Easy Sharing Guide for Samsung Phones"],"v":""},
                  {"t":"Samsung Galaxy Bluetooth tethering","u":["How to Share Internet via Bluetooth on Samsung | Bluetooth Tethering Guide"],"v":""},
                  {"t":"Samsung Galaxy Quick Share not working","u":["How to Fix Samsung Quick Share Not Working | Easy Solutions for File Sharing Issues"],"v":""},
                  {"t":"Samsung Galaxy use Quick Share","u":["How to Use Quick Share on Samsung | Easy File Sharing Guide for Galaxy Phones"],"v":""}
                ]
              ]
            ],
            ic: "bt",
            apps: [
              {
                n: "Galaxy S24 (One UI 9)",
                c: 0,
                ex: [],
                p: [
                  [
                    null,
                    [
                      {"t":"Galaxy S24 Bluetooth keeps disconnecting after One UI 9 update","u":[],"v":""},
                      {"t":"Galaxy S24 car Bluetooth plays calls but no music after update","u":[],"v":""},
                      {"t":"Galaxy S24 Bluetooth icon shows on the volume slider with no device connected (One UI 9 bug)","u":[],"v":""},
                      {"t":"Galaxy S24 hearing aids keep disconnecting after One UI 9 (LE Audio crash loop)","u":[],"v":""},
                      {"t":"Galaxy S24 Auracast: share audio to many Bluetooth headphones","u":[],"v":""},
                      {"t":"Galaxy S24 turn LE Audio on or off for Galaxy Buds","u":[],"v":""}
                    ]
                  ]
                ]
              },
              {
                n: "Galaxy S22 (One UI 8)",
                c: 0,
                ex: [],
                p: [
                  [
                    null,
                    [
                      {"t":"Galaxy S22 Bluetooth won't reconnect until restart after One UI 8 update","u":[],"v":""},
                      {"t":"Galaxy S22 car Bluetooth music stopped after Android 16 (One UI 8)","u":[],"v":""},
                      {"t":"Galaxy S22 aptX Bluetooth audio stutters on One UI 7 and 8","u":[],"v":""}
                    ]
                  ]
                ]
              },
              {
                n: "Galaxy S21 (One UI 7)",
                c: 0,
                ex: [],
                p: [
                  [
                    null,
                    [
                      {"t":"Galaxy S21 Bluetooth stops working until restart on One UI 7","u":[],"v":""},
                      {"t":"Galaxy S21 Bluetooth headphones choppy after update","u":[],"v":""},
                      {"t":"Galaxy S21 car Bluetooth won't reconnect after turning the car off","u":[],"v":""}
                    ]
                  ]
                ]
              }
            ]
          }
        ]
      },
      {
        f: "SIM / Mobile data / eSIM / Calls",
        ph: 2,
        items: [
          {
            n: "Samsung Galaxy (all models)",
            c: 24,
            ex: ["How to Fix Messenger Is Ringing But No Call Screen on Samsung","Don’t Miss Important Calls! Allow Contacts During Do Not Disturb on Samsung!","How to Turn Off All Vibration on Samsung Galaxy Phones (Calls, Notifications & Touch)","How to Fix Samsung Galaxy Phone Not Receiving Phone Calls | Incoming Calls Not Working?"],
            ic: "phone",
            apps: [
              {
                n: "Galaxy S24 (One UI 9)",
                c: 0,
                ex: []
              },
              {
                n: "Galaxy S22 (One UI 8)",
                c: 0,
                ex: []
              },
              {
                n: "Galaxy S21 (One UI 7)",
                c: 0,
                ex: []
              }
            ]
          }
        ]
      },
      {
        f: "Battery and Charging",
        ph: 2,
        items: [
          {
            n: "Samsung Galaxy (all models)",
            c: 28,
            ex: ["Want to Protect Your Galaxy S24 Ultra Battery? Do This Now!","How to Fix Unable to Charge Samsung Galaxy Phone Past 85%","How to Fix Samsung Galaxy Fast Charging Not Working (Step-by-Step)","How to fix Samsung Charging Info Not Showing? Fix Charging Animation & Battery Info Display!"],
            ic: "bolt",
            apps: [
              {
                n: "Galaxy S24 (One UI 9)",
                c: 1,
                ex: ["Want to Protect Your Galaxy S24 Ultra Battery? Do This Now!"]
              },
              {
                n: "Galaxy S22 (One UI 8)",
                c: 0,
                ex: []
              },
              {
                n: "Galaxy S21 (One UI 7)",
                c: 0,
                ex: []
              }
            ]
          }
        ]
      },
      {
        f: "Performance and Heat",
        ph: 2,
        items: [
          {
            n: "Samsung Galaxy (all models)",
            c: 59,
            ex: ["Messenger Keeps Freezing on Samsung? Try This FIX NOW!","Samsung Accent Color Not Changing? FIX It in 30 Seconds!","Samsung Wallpaper Keeps Changing? Fix It NOW!","Samsung Icon Size Too Small? Change It Instantly!"],
            ic: "heat",
            apps: [
              {
                n: "Galaxy S24 (One UI 9)",
                c: 0,
                ex: []
              },
              {
                n: "Galaxy S22 (One UI 8)",
                c: 0,
                ex: []
              },
              {
                n: "Galaxy S21 (One UI 7)",
                c: 0,
                ex: []
              }
            ]
          }
        ]
      },
      {
        f: "Software updates (One UI)",
        ph: 2,
        items: [
          {
            n: "Samsung Galaxy (all models)",
            c: 10,
            ex: ["How to Uninstall App Updates on Samsung Phones | Downgrade System Apps Easily","How to Update Your Samsung Phone Now! Unlock Latest One UI Features & Security Patch Fast","How to Turn Off Forced Auto Updates on Samsung Galaxy Phones | Stop Software Updates Easily","How to Fix Samsung Wi-Fi Disconnect Issue After Update | Stop Wi-Fi Turning Off on Galaxy"],
            ic: "android",
            apps: [
              {
                n: "Galaxy S24 (One UI 9)",
                c: 0,
                ex: []
              },
              {
                n: "Galaxy S22 (One UI 8)",
                c: 0,
                ex: []
              },
              {
                n: "Galaxy S21 (One UI 7)",
                c: 0,
                ex: []
              }
            ]
          }
        ]
      },
      {
        f: "Hotspot",
        ph: 2,
        items: [
          {
            n: "Samsung Galaxy (all models)",
            c: 5,
            ex: ["Samsung Hotspot Slow? Switch to 5GHz for Faster Speed","How to Set Mobile Hotspot Data Limit on Samsung | Control Hotspot Usage & Boost Internet Speed","How to fix Samsung Hotspot Not Working? Enable & Set Up Portable Hotspot on Any Galaxy Phone Fast!","How to Use WiFi and Hotspot Together on Samsung Phones | New Update Fix & Settings Guide"],
            ic: "wifi",
            apps: [
              {
                n: "Galaxy S24 (One UI 9)",
                c: 0,
                ex: []
              },
              {
                n: "Galaxy S22 (One UI 8)",
                c: 0,
                ex: []
              },
              {
                n: "Galaxy S21 (One UI 7)",
                c: 0,
                ex: []
              }
            ]
          }
        ]
      },
      {
        f: "Display",
        ph: 3,
        items: [
          {
            n: "Samsung Galaxy (all models)",
            c: 89,
            ex: ["Messenger Dark Mode Not Working on Samsung? Try This FIX!","How to Fix Messenger Is Ringing But No Call Screen on Samsung","2 Samsung Galaxy Lock Screen Tips You Need to Try!  (Hidden Features Revealed)","Your Samsung Galaxy Can Create AI Wallpapers?! Try This Hidden Feature!"],
            ic: "phone",
            apps: [
              {
                n: "Galaxy S24 (One UI 9)",
                c: 0,
                ex: []
              },
              {
                n: "Galaxy S22 (One UI 8)",
                c: 0,
                ex: []
              },
              {
                n: "Galaxy S21 (One UI 7)",
                c: 0,
                ex: []
              }
            ]
          }
        ]
      },
      {
        f: "Camera",
        ph: 3,
        items: [
          {
            n: "Samsung Galaxy (all models)",
            c: 19,
            ex: ["Samsung Camera Not Working? The Hidden Fix Nobody Talks About!","How To Enable Location Tags In Camera On Samsung Galaxy Phones","How To Turn Off Camera Shutter Sound On Samsung Phone","Enable/Disable Camera Auto HDR To Capture Details In Bright/Dark Area Samsung Galaxy"],
            ic: "camera",
            apps: [
              {
                n: "Galaxy S24 (One UI 9)",
                c: 0,
                ex: []
              },
              {
                n: "Galaxy S22 (One UI 8)",
                c: 0,
                ex: []
              },
              {
                n: "Galaxy S21 (One UI 7)",
                c: 0,
                ex: []
              }
            ]
          }
        ]
      },
      {
        f: "Sound",
        ph: 3,
        items: [
          {
            n: "Samsung Galaxy (all models)",
            c: 31,
            ex: ["Keyboard Sound Driving You Crazy? Samsung Fix Inside!","No Text Message Notification Sound on Samsung? Fix It Now!","Samsung Hidden Volume Trick! Checkout This Samsung Hack!","Disable Screen Lock Sound on Samsung in 30 Seconds!"],
            ic: "music",
            apps: [
              {
                n: "Galaxy S24 (One UI 9)",
                c: 0,
                ex: []
              },
              {
                n: "Galaxy S22 (One UI 8)",
                c: 0,
                ex: []
              },
              {
                n: "Galaxy S21 (One UI 7)",
                c: 0,
                ex: []
              }
            ]
          }
        ]
      },
      {
        f: "Storage",
        ph: 3,
        items: [
          {
            n: "Samsung Galaxy (all models)",
            c: 4,
            ex: ["Samsung Galaxy Storage Full? Delete Screenshots Automatically!","Clear App Cache & Data on Samsung Galaxy – Boost Performance Instantly!","How to Enable OneDrive in Samsung My Files App & Unlock Hidden Cloud Storage Trick!","How to Clear App Cache on Samsung Phones | Delete App Data on Your Samsung"],
            ic: "phone",
            apps: [
              {
                n: "Galaxy S24 (One UI 9)",
                c: 0,
                ex: []
              },
              {
                n: "Galaxy S22 (One UI 8)",
                c: 0,
                ex: []
              },
              {
                n: "Galaxy S21 (One UI 7)",
                c: 0,
                ex: []
              }
            ]
          }
        ]
      },
      {
        f: "Settings and hidden features",
        ph: 3,
        items: [
          {
            n: "Samsung Galaxy (all models)",
            c: 46,
            ex: ["2 Samsung Galaxy Lock Screen Tips You Need to Try!  (Hidden Features Revealed)","Your Samsung Galaxy Can Create AI Wallpapers?! Try This Hidden Feature!","This Samsung Wallpaper Trick Is Seriously Cool!","Samsung Screen Won't Rotate? This Hidden Fix Actually Works!"],
            ic: "android",
            apps: [
              {
                n: "Galaxy S24 (One UI 9)",
                c: 0,
                ex: []
              },
              {
                n: "Galaxy S22 (One UI 8)",
                c: 1,
                ex: ["How to Put a Song on Repeat on Spotify (Android Samsung S22 & PC) – Easy Loop Trick"]
              },
              {
                n: "Galaxy S21 (One UI 7)",
                c: 0,
                ex: []
              }
            ]
          }
        ]
      },
      {
        f: "Security (fingerprint, face unlock, lock screen)",
        ph: 3,
        items: [
          {
            n: "Samsung Galaxy (all models)",
            c: 22,
            ex: ["2 Samsung Galaxy Lock Screen Tips You Need to Try!  (Hidden Features Revealed)","Samsung Users Are Missing This Lock Screen Animation Trick!","Disable Screen Lock Sound on Samsung in 30 Seconds!","How To Disable Lock Screen Ads Or Wallpaper Services On Samsung"],
            ic: "lock",
            apps: [
              {
                n: "Galaxy S24 (One UI 9)",
                c: 0,
                ex: []
              },
              {
                n: "Galaxy S22 (One UI 8)",
                c: 0,
                ex: []
              },
              {
                n: "Galaxy S21 (One UI 7)",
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
    d: "Google Pixel",
    note: "Pixel phones on Android 17.",
    folders: [
      {
        f: "Wi-Fi and Internet",
        ph: 1,
        items: [
          {
            n: "Google Pixel",
            c: 3,
            ex: ["Can't Connect to WiFi on Pixel 7 Pro? Try This FIX!","Google Pixel Network Not Working? Reset Network Settings & Fix It!","Google Pixel Bluetooth Not Working? Fix Pairing & Connection Issues Fast"],
            ic: "wifi"
          }
        ]
      },
      {
        f: "Bluetooth",
        ph: 1,
        items: [
          {
            n: "Google Pixel",
            c: 1,
            ex: ["Google Pixel Bluetooth Not Working? Fix Pairing & Connection Issues Fast"],
            ic: "bt"
          }
        ]
      },
      {
        f: "SIM / Mobile data / eSIM / Calls",
        ph: 2,
        items: [
          {
            n: "Google Pixel",
            c: 6,
            ex: ["How to Set a Mobile Data Limit on Google Pixel (Stop Data Overuse!)","Stop Switching 4G & 5G Manually! Enable This Pixel Setting","VoLTE Missing on Your Google Pixel? Here's the Hidden Fix!","No Signal on Google Pixel? Try These Fixes First!"],
            ic: "phone"
          }
        ]
      },
      {
        f: "Battery and Charging",
        ph: 2,
        items: [
          {
            n: "Google Pixel",
            c: 3,
            ex: ["Google Pixel Not Fast Charging? Do This Now!","Stop Charging Your Pixel to 100%! Turn On This 80% Limit And Save Your Battery Health!","Why Your Google Pixel Battery Dies So Fast (And How to Fix It)"],
            ic: "bolt"
          }
        ]
      },
      {
        f: "Performance and Heat",
        ph: 2,
        items: [
          {
            n: "Google Pixel",
            c: 8,
            ex: ["(delete the video)Apps Keep Crashing on Google Pixel? Fix It in Seconds!","Google Pixel Apps Keep Crashing? Fix It in Minutes!","This Google Pixel Audio Setting Could Change How You Listen!","The Default Dialer on Google Pixel Is Easy to Change—Here’s How!"],
            ic: "heat"
          }
        ]
      },
      {
        f: "Software updates (Android)",
        ph: 2,
        items: [
          {
            n: "Google Pixel",
            c: 0,
            ex: [],
            ic: "android"
          }
        ]
      },
      {
        f: "Hotspot",
        ph: 2,
        items: [
          {
            n: "Google Pixel",
            c: 2,
            ex: ["Someone Could Be Using Your Pixel Hotspot — Change This Setting!","Google Pixel Hotspot Not Working? Try These Fixes!"],
            ic: "wifi"
          }
        ]
      },
      {
        f: "Display",
        ph: 3,
        items: [
          {
            n: "Google Pixel",
            c: 11,
            ex: ["Hidden Pixel Setting: Wake Your Screen With a Tap!","Most Pixel Users Don’t Know You Can Do This to Your Lock Screen!","Your Pixel Screen Feels Unresponsive? Turn This Setting On!","Pixel Screen Timeout: How to Change It in Seconds!"],
            ic: "phone"
          }
        ]
      },
      {
        f: "Camera",
        ph: 3,
        items: [
          {
            n: "Google Pixel",
            c: 3,
            ex: ["This Hidden Pixel Camera Setting Warns You About a Dirty Lens!","5 Hidden Pixel Camera Features You Should Turn On!","Google Pixel Has a Hidden Camera Setting You NEED to Enable!"],
            ic: "camera"
          }
        ]
      },
      {
        f: "Sound",
        ph: 3,
        items: [
          {
            n: "Google Pixel",
            c: 3,
            ex: ["Google Pixel Has a Sound Amplifier You’re Probably Not Using","Google Pixel Speakers Sound Bad? Enable This Hidden Sound Feature!","This Google Pixel Audio Setting Could Change How You Listen!"],
            ic: "music"
          }
        ]
      },
      {
        f: "Storage",
        ph: 3,
        items: [
          {
            n: "Google Pixel",
            c: 0,
            ex: [],
            ic: "phone"
          }
        ]
      },
      {
        f: "Settings and hidden features",
        ph: 3,
        items: [
          {
            n: "Google Pixel",
            c: 22,
            ex: ["This Hidden Pixel Camera Setting Warns You About a Dirty Lens!","5 Hidden Pixel Camera Features You Should Turn On!","Google Pixel Has a Hidden Camera Setting You NEED to Enable!","You’re Using Your Pixel Flashlight the HARD Way! Try This 2-Tap Trick"],
            ic: "android"
          }
        ]
      },
      {
        f: "Security (fingerprint, face unlock, lock screen)",
        ph: 3,
        items: [
          {
            n: "Google Pixel",
            c: 1,
            ex: ["Most Pixel Users Don’t Know You Can Do This to Your Lock Screen!"],
            ic: "lock"
          }
        ]
      }
    ]
  },
  {
    d: "Xiaomi / Redmi / POCO",
    note: "HyperOS 3 and HyperOS 4 phones.",
    folders: [
      {
        f: "Wi-Fi and Internet",
        ph: 1,
        items: [
          {
            n: "Xiaomi (HyperOS)",
            c: 18,
            ex: ["Xiaomi WiFi Not Connecting? Try These Sure Fixes!","(delete the video)You’re Looking in the WRONG Place to Change WiFi Name on Xiaomi!","How to Get Fastest Internet Speed on Mobile Data Xiaomi | Boost Internet Speed on Xiaomi","How to Share WiFi Password with QR Code on Xiaomi Phones | How to Generate QR Code on Xiaomi"],
            ic: "wifi"
          },
          {
            n: "Redmi (HyperOS)",
            c: 2,
            ex: ["Your Redmi WiFi Is Too Slow! Change These Settings for Faster Internet","How to Fix Slow Wi-Fi Connecting on Redmi | High Speed Wi-Fi Connection Settings"],
            ic: "wifi"
          },
          {
            n: "POCO (HyperOS)",
            c: 0,
            ex: [],
            ic: "wifi"
          }
        ]
      },
      {
        f: "Bluetooth",
        ph: 1,
        items: [
          {
            n: "Xiaomi (HyperOS)",
            c: 19,
            ex: ["Xiaomi Bluetooth Not Working After Update? Try This FIX!","How to Fix Low Bluetooth Sound Issue on Xiaomi Phones | Bluetooth Volume Problem Solved","How to Fix Xiaomi Bluetooth Not Working | Fix Bluetooth Issues on Xiaomi Phones","How to Unpair Bluetooth Devices on Xiaomi (Mi, Redmi, Poco) Phones Easily"],
            ic: "bt"
          },
          {
            n: "Redmi (HyperOS)",
            c: 3,
            ex: ["How to Unpair Bluetooth Devices on Xiaomi (Mi, Redmi, Poco) Phones Easily","How to Rename Paired Bluetooth Device on Xiaomi Phones | Change Bluetooth Name on Redmi, POCO Phones","How To Unpair Bluetooth Devices On Xiaomi Phones | Remove Bluetooth Device From Redmi or POCO Phone"],
            ic: "bt"
          },
          {
            n: "POCO (HyperOS)",
            c: 3,
            ex: ["How to Unpair Bluetooth Devices on Xiaomi (Mi, Redmi, Poco) Phones Easily","How to Rename Paired Bluetooth Device on Xiaomi Phones | Change Bluetooth Name on Redmi, POCO Phones","How To Unpair Bluetooth Devices On Xiaomi Phones | Remove Bluetooth Device From Redmi or POCO Phone"],
            ic: "bt"
          }
        ]
      },
      {
        f: "SIM / Mobile data / eSIM / Calls",
        ph: 2,
        items: [
          {
            n: "Xiaomi (HyperOS)",
            c: 27,
            ex: ["3 Amazing Xiaomi Features You NEED to Try on Redmi Note 15 5G!","SIM Card Not Activated in Xiaomi/Redmi? FIX It in 2 Minutes (100% Working!)","Fix: Could Not Activate Sync Call History Using SIM on Xiaomi Phones","Emergency Calls Only Problem in Xiaomi? Fix SIM Issues Now!"],
            ic: "phone"
          },
          {
            n: "Redmi (HyperOS)",
            c: 8,
            ex: ["3 Amazing Xiaomi Features You NEED to Try on Redmi Note 15 5G!","SIM Card Not Activated in Xiaomi/Redmi? FIX It in 2 Minutes (100% Working!)","Call Ends Instantly on Redmi/Xiaomi? Fix This Annoying Problem Now!","Is Your Xiaomi/Redmi Mobile Data Not Working? Here’s the Quick and Easy Fix You Need"],
            ic: "phone"
          },
          {
            n: "POCO (HyperOS)",
            c: 1,
            ex: ["How to Force Enable 4G & 5G on Xiaomi, Redmi & POCO Smartphones |  Activate 4G, 5G on Xiaomi Devices"],
            ic: "phone"
          }
        ]
      },
      {
        f: "Battery and Charging",
        ph: 2,
        items: [
          {
            n: "Xiaomi (HyperOS)",
            c: 6,
            ex: ["These Xiaomi Settings Are Secretly Killing Your Battery! Checkout This!","How To Enable & Disable Battery Saver In Xiaomi Phones | Battery Optimization of Redmi, POCO and MI","How to Enable or Disable Display Charging Animation After Device is Unlocked on Xiaomi Phones","How To Change Battery Icon on Xiaomi Phones (Mi, Redmi, Poco, etc)"],
            ic: "bolt"
          },
          {
            n: "Redmi (HyperOS)",
            c: 2,
            ex: ["How To Enable & Disable Battery Saver In Xiaomi Phones | Battery Optimization of Redmi, POCO and MI","How To Change Battery Icon on Xiaomi Phones (Mi, Redmi, Poco, etc)"],
            ic: "bolt"
          },
          {
            n: "POCO (HyperOS)",
            c: 2,
            ex: ["How To Enable & Disable Battery Saver In Xiaomi Phones | Battery Optimization of Redmi, POCO and MI","How To Change Battery Icon on Xiaomi Phones (Mi, Redmi, Poco, etc)"],
            ic: "bolt"
          }
        ]
      },
      {
        f: "Performance and Heat",
        ph: 2,
        items: [
          {
            n: "Xiaomi (HyperOS)",
            c: 34,
            ex: ["3 Xiaomi Settings You NEED to Change Right Now!","Your Xiaomi Phone Is SLOW for a Reason! Fix This on HyperOS 3","Xiaomi Apps Crashing After HyperOS 3 Update? Try This FIX!","HyperOS Animations Feel Slow? Change This Setting NOW!"],
            ic: "heat"
          },
          {
            n: "Redmi (HyperOS)",
            c: 6,
            ex: ["Your Redmi WiFi Is Too Slow! Change These Settings for Faster Internet","How to Fix Slow Wi-Fi Connecting on Redmi | High Speed Wi-Fi Connection Settings","How to Rename Paired Bluetooth Device on Xiaomi Phones | Change Bluetooth Name on Redmi, POCO Phones","How To Change Battery Icon on Xiaomi Phones (Mi, Redmi, Poco, etc)"],
            ic: "heat"
          },
          {
            n: "POCO (HyperOS)",
            c: 3,
            ex: ["How to Rename Paired Bluetooth Device on Xiaomi Phones | Change Bluetooth Name on Redmi, POCO Phones","How To Change Battery Icon on Xiaomi Phones (Mi, Redmi, Poco, etc)","How to Extend RAM Memory on Xiaomi and Poco Phones | Increase RAM on Xiaomi"],
            ic: "heat"
          }
        ]
      },
      {
        f: "Software updates (HyperOS)",
        ph: 2,
        items: [
          {
            n: "Xiaomi (HyperOS)",
            c: 13,
            ex: ["Don't Use  Xiaomi HyperOS 3 Before Enabling These 10 Hidden Features!","Your Xiaomi Phone Is SLOW for a Reason! Fix This on HyperOS 3","Xiaomi Bluetooth Not Working After Update? Try This FIX!","Xiaomi Apps Crashing After HyperOS 3 Update? Try This FIX!"],
            ic: "android"
          },
          {
            n: "Redmi (HyperOS)",
            c: 1,
            ex: ["How to Uninstall System App Updates on Xiaomi Phones (MI, POCO, Redmi)"],
            ic: "android"
          },
          {
            n: "POCO (HyperOS)",
            c: 1,
            ex: ["How to Uninstall System App Updates on Xiaomi Phones (MI, POCO, Redmi)"],
            ic: "android"
          }
        ]
      },
      {
        f: "Hotspot",
        ph: 2,
        items: [
          {
            n: "Xiaomi (HyperOS)",
            c: 4,
            ex: ["How to Turn On/Off Bluetooth Tethering on Xiaomi Phones | Toggle Bluetooth Tethering on Xiaomi","How to Share Internet via Bluetooth Tethering on Xiaomi Phones | Bluetooth Tethering Setup on Xiaomi","How to Change WiFi Name from Xiaomi Phone | Rename Hotspot on Xiaomi","How to Limit The No. of WiFi Connected Device to Your Hotspot on Xiaomi Phones"],
            ic: "wifi"
          },
          {
            n: "Redmi (HyperOS)",
            c: 0,
            ex: [],
            ic: "wifi"
          },
          {
            n: "POCO (HyperOS)",
            c: 0,
            ex: [],
            ic: "wifi"
          }
        ]
      },
      {
        f: "Display",
        ph: 3,
        items: [
          {
            n: "Xiaomi (HyperOS)",
            c: 27,
            ex: ["How to Turn On/Off Double Tap to Wake or Turn Off Screen on Xiaomi Phones | Mi Tap To Wake Screen","How to Set Up Screen Lock on XIAOMI Redmi  |  How To Set Screen lock on  XIAOMI Redmi","How to Change Video Quality in Screen Recorder of Xiaomi | Edit Mi Screen Record Quality","How to Lock or Disable Control Center on Lock Screen in Xiaomi phone"],
            ic: "phone"
          },
          {
            n: "Redmi (HyperOS)",
            c: 5,
            ex: ["How to Set Up Screen Lock on XIAOMI Redmi  |  How To Set Screen lock on  XIAOMI Redmi","How to Hide Notification Shade on Lock Screen in Xiaomi, Redmi, POCO, and other Phones","How to Turn ON or OFF Auto Rotate Screen on Xiaomi, Redmi, and POCO Phones","How to Schedule Dark Mode on Xiaomi Phones | Redmi Screen Time Settings"],
            ic: "phone"
          },
          {
            n: "POCO (HyperOS)",
            c: 2,
            ex: ["How to Hide Notification Shade on Lock Screen in Xiaomi, Redmi, POCO, and other Phones","How to Turn ON or OFF Auto Rotate Screen on Xiaomi, Redmi, and POCO Phones"],
            ic: "phone"
          }
        ]
      },
      {
        f: "Camera",
        ph: 3,
        items: [
          {
            n: "Xiaomi (HyperOS)",
            c: 2,
            ex: ["How to Enable or Disable Camera Access on Xiaomi Phones | Manage Camera Access on Redmi,POCO Phones","How to Hide Notch or Camera Cutout Area on Xiaomi Phones | MIUI Camera Area Display Cutout"],
            ic: "camera"
          },
          {
            n: "Redmi (HyperOS)",
            c: 1,
            ex: ["How to Enable or Disable Camera Access on Xiaomi Phones | Manage Camera Access on Redmi,POCO Phones"],
            ic: "camera"
          },
          {
            n: "POCO (HyperOS)",
            c: 1,
            ex: ["How to Enable or Disable Camera Access on Xiaomi Phones | Manage Camera Access on Redmi,POCO Phones"],
            ic: "camera"
          }
        ]
      },
      {
        f: "Sound",
        ph: 3,
        items: [
          {
            n: "Xiaomi (HyperOS)",
            c: 15,
            ex: ["How to Fix Low Bluetooth Sound Issue on Xiaomi Phones | Bluetooth Volume Problem Solved","How To FIX Bluetooth Audio Delay Issues On Xiaomi | Solve Audio Lag Instantly","Fix Xiaomi Bluetooth Connected But No Sound or Audio on Media & Calls – 100% Solutions","How to Enable the Dolby Atmos Feature on Xiaomi Phones | Start Up Dolby Atmos Audio for MIUI"],
            ic: "music"
          },
          {
            n: "Redmi (HyperOS)",
            c: 2,
            ex: ["How to Enable or Disable Touch Vibrations in Xiaomi Redmi Phones","How To Disable Dial Pad Tones On Xiaomi(Redmi, POCO) Phones | Turn On/Off Dial Pad Sound on Xiaomi"],
            ic: "music"
          },
          {
            n: "POCO (HyperOS)",
            c: 1,
            ex: ["How To Disable Dial Pad Tones On Xiaomi(Redmi, POCO) Phones | Turn On/Off Dial Pad Sound on Xiaomi"],
            ic: "music"
          }
        ]
      },
      {
        f: "Storage",
        ph: 3,
        items: [
          {
            n: "Xiaomi (HyperOS)",
            c: 1,
            ex: ["How to Clear App Cache & Data on Xiaomi Redmi Phones | Delete App Data on Xiaomi Phones"],
            ic: "phone"
          },
          {
            n: "Redmi (HyperOS)",
            c: 1,
            ex: ["How to Clear App Cache & Data on Xiaomi Redmi Phones | Delete App Data on Xiaomi Phones"],
            ic: "phone"
          },
          {
            n: "POCO (HyperOS)",
            c: 0,
            ex: [],
            ic: "phone"
          }
        ]
      },
      {
        f: "Settings and hidden features",
        ph: 3,
        items: [
          {
            n: "Xiaomi (HyperOS)",
            c: 26,
            ex: ["These Xiaomi AI Editing Tricks Feel Like MAGIC!","These Xiaomi Settings Are Secretly Killing Your Battery! Checkout This!","Don't Use  Xiaomi HyperOS 3 Before Enabling These 10 Hidden Features!","Your Xiaomi Phone Has 2 Hidden Features You’re Missing!"],
            ic: "android"
          },
          {
            n: "Redmi (HyperOS)",
            c: 7,
            ex: ["3 Amazing Xiaomi Features You NEED to Try on Redmi Note 15 5G!","Your Redmi WiFi Is Too Slow! Change These Settings for Faster Internet","How to Fix Slow Wi-Fi Connecting on Redmi | High Speed Wi-Fi Connection Settings","How to Stop Auto-Correction in Xiaomi Phones | Disable Redmi, POCO Auto-Correct Feature"],
            ic: "android"
          },
          {
            n: "POCO (HyperOS)",
            c: 2,
            ex: ["How to Stop Auto-Correction in Xiaomi Phones | Disable Redmi, POCO Auto-Correct Feature","How to Turn off Auto Start Apps in Xiaomi Phones | Redmi, POCO Autostart Settings"],
            ic: "android"
          }
        ]
      },
      {
        f: "Security (fingerprint, face unlock, lock screen)",
        ph: 3,
        items: [
          {
            n: "Xiaomi (HyperOS)",
            c: 19,
            ex: ["(delete the video)Wanna Change Your Password Directly from Your Xiaomi Phone! Try This!","How to Share WiFi Password with QR Code on Xiaomi Phones | How to Generate QR Code on Xiaomi","How to Find Wi-Fi Passcode on Xiaomi Phone | Check Saved Wi-Fi Password on Xiaomi Phone","How to Delete Saved Wi-Fi Password from Xiaomi Phone | Remove Stored Wi-Fi Passwords on Xiaomi Phone"],
            ic: "lock"
          },
          {
            n: "Redmi (HyperOS)",
            c: 3,
            ex: ["How to Set Up Screen Lock on XIAOMI Redmi  |  How To Set Screen lock on  XIAOMI Redmi","How to Set Up Face Unlock on Xiaomi Phones | Use Facial Recognition on Redmi, POCO Phones","How to Hide Notification Shade on Lock Screen in Xiaomi, Redmi, POCO, and other Phones"],
            ic: "lock"
          },
          {
            n: "POCO (HyperOS)",
            c: 2,
            ex: ["How to Set Up Face Unlock on Xiaomi Phones | Use Facial Recognition on Redmi, POCO Phones","How to Hide Notification Shade on Lock Screen in Xiaomi, Redmi, POCO, and other Phones"],
            ic: "lock"
          }
        ]
      }
    ]
  },
  {
    d: "Other Android",
    note: "One list per brand.",
    folders: [
      {
        f: "Wi-Fi and Internet",
        ph: 1,
        items: [
          {
            n: "Vivo (Funtouch OS / OriginOS)",
            c: 0,
            ex: [],
            ic: "wifi"
          },
          {
            n: "Oppo (ColorOS)",
            c: 0,
            ex: [],
            ic: "wifi"
          },
          {
            n: "Realme (Realme UI)",
            c: 0,
            ex: [],
            ic: "wifi"
          },
          {
            n: "OnePlus (OxygenOS)",
            c: 13,
            ex: ["How to Fix OnePlus 5GHZ Wi-Fi Not Working Problem | OnePlus Wi-Fi 5GHZ Not Working","How to Fix Mobile Data Not Working on OnePlus | OnePlus Data Connection Problem","How to Fix Not Connecting to Wi-Fi Issue on OnePlus | Wi-Fi Connection Problem on OnePlus","How to Fix Wi-Fi Keeps Disconnecting on OnePlus | Wi-Fi Auto Disconnect Problem"],
            ic: "wifi"
          },
          {
            n: "Motorola",
            c: 0,
            ex: [],
            ic: "wifi"
          }
        ]
      },
      {
        f: "Bluetooth",
        ph: 1,
        items: [
          {
            n: "Vivo (Funtouch OS / OriginOS)",
            c: 0,
            ex: [],
            ic: "bt"
          },
          {
            n: "Oppo (ColorOS)",
            c: 0,
            ex: [],
            ic: "bt"
          },
          {
            n: "Realme (Realme UI)",
            c: 0,
            ex: [],
            ic: "bt"
          },
          {
            n: "OnePlus (OxygenOS)",
            c: 11,
            ex: ["How to Turn Off Bluetooth Scanning on OnePlus Phone | Disable Bluetooth Scanning","How to Rename the Bluetooth Name on OnePlus | Change OnePlus Bluetooth Name","How to Fix Can't Detect Bluetooth Device in OnePlus | Bluetooth Device Can't Detect in OnePlus","How To Fix Bluetooth Not Showing Devices in OnePlus | Bluetooth Problem"],
            ic: "bt"
          },
          {
            n: "Motorola",
            c: 0,
            ex: [],
            ic: "bt"
          }
        ]
      },
      {
        f: "SIM / Mobile data / eSIM / Calls",
        ph: 2,
        items: [
          {
            n: "Vivo (Funtouch OS / OriginOS)",
            c: 0,
            ex: [],
            ic: "phone"
          },
          {
            n: "Oppo (ColorOS)",
            c: 0,
            ex: [],
            ic: "phone"
          },
          {
            n: "Realme (Realme UI)",
            c: 0,
            ex: [],
            ic: "phone"
          },
          {
            n: "OnePlus (OxygenOS)",
            c: 16,
            ex: ["How to Fix OnePlus 5GHZ Wi-Fi Not Working Problem | OnePlus Wi-Fi 5GHZ Not Working","How to Fix OnePlus Low Signal Issue | OnePlus Weak Signal","How to How to Enable Call Forwarding in OnePlus | Turn ON Call Forwarding in OnePlus","How to Fix Mobile Data Not Working on OnePlus | OnePlus Data Connection Problem"],
            ic: "phone"
          },
          {
            n: "Motorola",
            c: 0,
            ex: [],
            ic: "phone"
          }
        ]
      },
      {
        f: "Battery and Charging",
        ph: 2,
        items: [
          {
            n: "Vivo (Funtouch OS / OriginOS)",
            c: 0,
            ex: [],
            ic: "bolt"
          },
          {
            n: "Oppo (ColorOS)",
            c: 0,
            ex: [],
            ic: "bolt"
          },
          {
            n: "Realme (Realme UI)",
            c: 0,
            ex: [],
            ic: "bolt"
          },
          {
            n: "OnePlus (OxygenOS)",
            c: 0,
            ex: [],
            ic: "bolt"
          },
          {
            n: "Motorola",
            c: 0,
            ex: [],
            ic: "bolt"
          }
        ]
      },
      {
        f: "Performance and Heat",
        ph: 2,
        items: [
          {
            n: "Vivo (Funtouch OS / OriginOS)",
            c: 1,
            ex: ["Stop Waking Up to That Boring Vivo Alarm!? Change It Now!"],
            ic: "heat"
          },
          {
            n: "Oppo (ColorOS)",
            c: 0,
            ex: [],
            ic: "heat"
          },
          {
            n: "Realme (Realme UI)",
            c: 0,
            ex: [],
            ic: "heat"
          },
          {
            n: "OnePlus (OxygenOS)",
            c: 4,
            ex: ["How to Rename the Bluetooth Name on OnePlus | Change OnePlus Bluetooth Name","How to Turn on Vibrate When Other Party Answers or Hangs Up on OnePlus","How to Fix Slow Internet Connection on OnePlus Phone | Slow Data Connection on OnePlus","How to Rename a Bluetooth Device on OnePlus Phone | Change Bluetooth Device Name"],
            ic: "heat"
          },
          {
            n: "Motorola",
            c: 0,
            ex: [],
            ic: "heat"
          }
        ]
      },
      {
        f: "Software updates (Android)",
        ph: 2,
        items: [
          {
            n: "Vivo (Funtouch OS / OriginOS)",
            c: 0,
            ex: [],
            ic: "android"
          },
          {
            n: "Oppo (ColorOS)",
            c: 0,
            ex: [],
            ic: "android"
          },
          {
            n: "Realme (Realme UI)",
            c: 0,
            ex: [],
            ic: "android"
          },
          {
            n: "OnePlus (OxygenOS)",
            c: 0,
            ex: [],
            ic: "android"
          },
          {
            n: "Motorola",
            c: 0,
            ex: [],
            ic: "android"
          }
        ]
      },
      {
        f: "Hotspot",
        ph: 2,
        items: [
          {
            n: "Vivo (Funtouch OS / OriginOS)",
            c: 0,
            ex: [],
            ic: "wifi"
          },
          {
            n: "Oppo (ColorOS)",
            c: 0,
            ex: [],
            ic: "wifi"
          },
          {
            n: "Realme (Realme UI)",
            c: 0,
            ex: [],
            ic: "wifi"
          },
          {
            n: "OnePlus (OxygenOS)",
            c: 1,
            ex: ["How to Turn ON Bluetooth Tethering in OnePlus | Enable OnePlus Bluetooth Tethering"],
            ic: "wifi"
          },
          {
            n: "Motorola",
            c: 0,
            ex: [],
            ic: "wifi"
          }
        ]
      },
      {
        f: "Display",
        ph: 3,
        items: [
          {
            n: "Vivo (Funtouch OS / OriginOS)",
            c: 0,
            ex: [],
            ic: "phone"
          },
          {
            n: "Oppo (ColorOS)",
            c: 0,
            ex: [],
            ic: "phone"
          },
          {
            n: "Realme (Realme UI)",
            c: 0,
            ex: [],
            ic: "phone"
          },
          {
            n: "OnePlus (OxygenOS)",
            c: 0,
            ex: [],
            ic: "phone"
          },
          {
            n: "Motorola",
            c: 0,
            ex: [],
            ic: "phone"
          }
        ]
      },
      {
        f: "Camera",
        ph: 3,
        items: [
          {
            n: "Vivo (Funtouch OS / OriginOS)",
            c: 0,
            ex: [],
            ic: "camera"
          },
          {
            n: "Oppo (ColorOS)",
            c: 0,
            ex: [],
            ic: "camera"
          },
          {
            n: "Realme (Realme UI)",
            c: 0,
            ex: [],
            ic: "camera"
          },
          {
            n: "OnePlus (OxygenOS)",
            c: 0,
            ex: [],
            ic: "camera"
          },
          {
            n: "Motorola",
            c: 0,
            ex: [],
            ic: "camera"
          }
        ]
      },
      {
        f: "Sound",
        ph: 3,
        items: [
          {
            n: "Vivo (Funtouch OS / OriginOS)",
            c: 0,
            ex: [],
            ic: "music"
          },
          {
            n: "Oppo (ColorOS)",
            c: 0,
            ex: [],
            ic: "music"
          },
          {
            n: "Realme (Realme UI)",
            c: 0,
            ex: [],
            ic: "music"
          },
          {
            n: "OnePlus (OxygenOS)",
            c: 1,
            ex: ["How to Turn on Vibrate When Other Party Answers or Hangs Up on OnePlus"],
            ic: "music"
          },
          {
            n: "Motorola",
            c: 0,
            ex: [],
            ic: "music"
          }
        ]
      },
      {
        f: "Storage",
        ph: 3,
        items: [
          {
            n: "Vivo (Funtouch OS / OriginOS)",
            c: 0,
            ex: [],
            ic: "phone"
          },
          {
            n: "Oppo (ColorOS)",
            c: 0,
            ex: [],
            ic: "phone"
          },
          {
            n: "Realme (Realme UI)",
            c: 0,
            ex: [],
            ic: "phone"
          },
          {
            n: "OnePlus (OxygenOS)",
            c: 1,
            ex: ["How to Clear Bluetooth Cache and Data on OnePlus | Delete OnePlus Bluetooth Cache and Data"],
            ic: "phone"
          },
          {
            n: "Motorola",
            c: 0,
            ex: [],
            ic: "phone"
          }
        ]
      },
      {
        f: "Settings and hidden features",
        ph: 3,
        items: [
          {
            n: "Vivo (Funtouch OS / OriginOS)",
            c: 0,
            ex: [],
            ic: "android"
          },
          {
            n: "Oppo (ColorOS)",
            c: 0,
            ex: [],
            ic: "android"
          },
          {
            n: "Realme (Realme UI)",
            c: 0,
            ex: [],
            ic: "android"
          },
          {
            n: "OnePlus (OxygenOS)",
            c: 1,
            ex: ["How To Enable Call Waiting in OnePlus | Turn ON OnePlus Call Waiting Feature"],
            ic: "android"
          },
          {
            n: "Motorola",
            c: 0,
            ex: [],
            ic: "android"
          }
        ]
      },
      {
        f: "Security (fingerprint, face unlock, lock screen)",
        ph: 3,
        items: [
          {
            n: "Vivo (Funtouch OS / OriginOS)",
            c: 0,
            ex: [],
            ic: "lock"
          },
          {
            n: "Oppo (ColorOS)",
            c: 0,
            ex: [],
            ic: "lock"
          },
          {
            n: "Realme (Realme UI)",
            c: 0,
            ex: [],
            ic: "lock"
          },
          {
            n: "OnePlus (OxygenOS)",
            c: 1,
            ex: ["How to Share Wi-Fi Password on OnePlus | Share Wi-Fi QR Code in OnePlus"],
            ic: "lock"
          },
          {
            n: "Motorola",
            c: 0,
            ex: [],
            ic: "lock"
          }
        ]
      }
    ]
  },
  {
    d: "Android watches",
    note: "Our watch: Redmi Watch 6 Lite. One list per watch.",
    folders: [
      {
        f: "Pairing and connection",
        ph: 1,
        items: [
          {
            n: "Redmi Watch 6 Lite",
            c: 0,
            ex: [],
            ic: "bt"
          },
          {
            n: "Samsung Galaxy Watch",
            c: 0,
            ex: [],
            ic: "bt"
          },
          {
            n: "Google Pixel Watch",
            c: 0,
            ex: [],
            ic: "bt"
          },
          {
            n: "Xiaomi Smart Band",
            c: 0,
            ex: [],
            ic: "bt"
          }
        ]
      },
      {
        f: "Battery and charging",
        ph: 1,
        items: [
          {
            n: "Redmi Watch 6 Lite",
            c: 0,
            ex: [],
            ic: "bolt"
          },
          {
            n: "Samsung Galaxy Watch",
            c: 0,
            ex: [],
            ic: "bolt"
          },
          {
            n: "Google Pixel Watch",
            c: 0,
            ex: [],
            ic: "bolt"
          },
          {
            n: "Xiaomi Smart Band",
            c: 0,
            ex: [],
            ic: "bolt"
          }
        ]
      },
      {
        f: "Sync and notifications",
        ph: 2,
        items: [
          {
            n: "Redmi Watch 6 Lite",
            c: 0,
            ex: [],
            ic: "phone"
          },
          {
            n: "Samsung Galaxy Watch",
            c: 0,
            ex: [],
            ic: "phone"
          },
          {
            n: "Google Pixel Watch",
            c: 0,
            ex: [],
            ic: "phone"
          },
          {
            n: "Xiaomi Smart Band",
            c: 0,
            ex: [],
            ic: "phone"
          }
        ]
      },
      {
        f: "Fitness and health tracking",
        ph: 2,
        items: [
          {
            n: "Redmi Watch 6 Lite",
            c: 0,
            ex: [],
            ic: "heat"
          },
          {
            n: "Samsung Galaxy Watch",
            c: 0,
            ex: [],
            ic: "heat"
          },
          {
            n: "Google Pixel Watch",
            c: 0,
            ex: [],
            ic: "heat"
          },
          {
            n: "Xiaomi Smart Band",
            c: 0,
            ex: [],
            ic: "heat"
          }
        ]
      },
      {
        f: "Firmware updates",
        ph: 2,
        items: [
          {
            n: "Redmi Watch 6 Lite",
            c: 0,
            ex: [],
            ic: "android"
          },
          {
            n: "Samsung Galaxy Watch",
            c: 0,
            ex: [],
            ic: "android"
          },
          {
            n: "Google Pixel Watch",
            c: 0,
            ex: [],
            ic: "android"
          },
          {
            n: "Xiaomi Smart Band",
            c: 0,
            ex: [],
            ic: "android"
          }
        ]
      },
      {
        f: "Display and watch faces",
        ph: 3,
        items: [
          {
            n: "Redmi Watch 6 Lite",
            c: 0,
            ex: [],
            ic: "watch"
          },
          {
            n: "Samsung Galaxy Watch",
            c: 0,
            ex: [],
            ic: "watch"
          },
          {
            n: "Google Pixel Watch",
            c: 0,
            ex: [],
            ic: "watch"
          },
          {
            n: "Xiaomi Smart Band",
            c: 0,
            ex: [],
            ic: "watch"
          }
        ]
      },
      {
        f: "Settings and hidden features",
        ph: 3,
        items: [
          {
            n: "Redmi Watch 6 Lite",
            c: 0,
            ex: [],
            ic: "android"
          },
          {
            n: "Samsung Galaxy Watch",
            c: 0,
            ex: [],
            ic: "android"
          },
          {
            n: "Google Pixel Watch",
            c: 0,
            ex: [],
            ic: "android"
          },
          {
            n: "Xiaomi Smart Band",
            c: 0,
            ex: [],
            ic: "android"
          }
        ]
      }
    ]
  },
  {
    d: "Android earbuds",
    note: "Our buds: Redmi Buds 8 Lite. One list per earbuds model.",
    folders: [
      {
        f: "Pairing and connection",
        ph: 1,
        items: [
          {
            n: "Redmi Buds 8 Lite",
            c: 0,
            ex: [],
            ic: "bt"
          },
          {
            n: "Samsung Galaxy Buds",
            c: 0,
            ex: [],
            ic: "bt"
          },
          {
            n: "Google Pixel Buds",
            c: 0,
            ex: [],
            ic: "bt"
          },
          {
            n: "OnePlus Buds",
            c: 0,
            ex: [],
            ic: "bt"
          }
        ]
      },
      {
        f: "Battery and charging case",
        ph: 1,
        items: [
          {
            n: "Redmi Buds 8 Lite",
            c: 0,
            ex: [],
            ic: "bolt"
          },
          {
            n: "Samsung Galaxy Buds",
            c: 0,
            ex: [],
            ic: "bolt"
          },
          {
            n: "Google Pixel Buds",
            c: 0,
            ex: [],
            ic: "bolt"
          },
          {
            n: "OnePlus Buds",
            c: 0,
            ex: [],
            ic: "bolt"
          }
        ]
      },
      {
        f: "Sound and ANC",
        ph: 2,
        items: [
          {
            n: "Redmi Buds 8 Lite",
            c: 0,
            ex: [],
            ic: "music"
          },
          {
            n: "Samsung Galaxy Buds",
            c: 0,
            ex: [],
            ic: "music"
          },
          {
            n: "Google Pixel Buds",
            c: 0,
            ex: [],
            ic: "music"
          },
          {
            n: "OnePlus Buds",
            c: 0,
            ex: [],
            ic: "music"
          }
        ]
      },
      {
        f: "Mic and calls",
        ph: 2,
        items: [
          {
            n: "Redmi Buds 8 Lite",
            c: 0,
            ex: [],
            ic: "phone"
          },
          {
            n: "Samsung Galaxy Buds",
            c: 0,
            ex: [],
            ic: "phone"
          },
          {
            n: "Google Pixel Buds",
            c: 0,
            ex: [],
            ic: "phone"
          },
          {
            n: "OnePlus Buds",
            c: 0,
            ex: [],
            ic: "phone"
          }
        ]
      },
      {
        f: "Firmware and companion app",
        ph: 2,
        items: [
          {
            n: "Redmi Buds 8 Lite",
            c: 0,
            ex: [],
            ic: "android"
          },
          {
            n: "Samsung Galaxy Buds",
            c: 0,
            ex: [],
            ic: "android"
          },
          {
            n: "Google Pixel Buds",
            c: 0,
            ex: [],
            ic: "android"
          },
          {
            n: "OnePlus Buds",
            c: 0,
            ex: [],
            ic: "android"
          }
        ]
      },
      {
        f: "Touch controls and settings",
        ph: 3,
        items: [
          {
            n: "Redmi Buds 8 Lite",
            c: 0,
            ex: [],
            ic: "buds"
          },
          {
            n: "Samsung Galaxy Buds",
            c: 0,
            ex: [],
            ic: "buds"
          },
          {
            n: "Google Pixel Buds",
            c: 0,
            ex: [],
            ic: "buds"
          },
          {
            n: "OnePlus Buds",
            c: 0,
            ex: [],
            ic: "buds"
          }
        ]
      }
    ]
  },
  {
    d: "Trending",
    note: "Hot right now for DeviceCare+: phone, watch and buds problems only. App and account problems go to Tech Analytics 360.",
    folders: [
      {
        f: "Hot right now",
        ph: 1,
        items: [
          {
            n: "One UI 9 connection bugs",
            dev: "Samsung Galaxy",
            since: "Oct 2026",
            heat: 5,
            today: true,
            ic: "wifi",
            why: "Stable One UI 9 (Android 17) is breaking Wi-Fi, mobile data and SIM detection on S24, S25, S26, A55 and foldables. No permanent fix yet. Wi-Fi topics live in the Samsung Wi-Fi list.",
            p: [
              [
                null,
                [
                  {"t":"Samsung Galaxy SIM card not detected after One UI 9 update","u":[],"v":""},
                  {"t":"Samsung Galaxy mobile data not working after One UI 9 update","u":[],"v":""},
                  {"t":"Samsung Galaxy Wi-Fi calling stopped working after One UI 9","u":[],"v":""},
                  {"t":"Samsung Galaxy 5G not connecting after One UI 9 update","u":[],"v":""}
                ]
              ]
            ],
            c: 0,
            ex: []
          },
          {
            n: "One UI 9 battery drain and heat",
            dev: "Galaxy S24 and S25",
            since: "Oct 22, 2026",
            heat: 5,
            today: true,
            ic: "bolt",
            why: "S24 and S25 owners say they charge 3 to 4 times a day after One UI 9. Samsung has not confirmed a fix.",
            p: [
              [
                null,
                [
                  {"t":"Galaxy S24 battery draining fast after One UI 9 update","u":[],"v":""},
                  {"t":"Galaxy S24 overheating after One UI 9 update","u":[],"v":""},
                  {"t":"Galaxy S24 battery drains overnight on standby after One UI 9","u":[],"v":""},
                  {"t":"Galaxy S24 find which app drains the battery on One UI 9","u":[],"v":""}
                ]
              ]
            ],
            c: 0,
            ex: []
          },
          {
            n: "HyperOS 4 rollout",
            dev: "Xiaomi, Redmi, POCO",
            since: "Nov 3, 2026",
            heat: 4,
            today: false,
            ic: "android",
            why: "Android 17 based HyperOS 4 started rolling out in waves on Nov 3. People search why they don't have it yet and what broke after it.",
            p: [
              [
                null,
                [
                  {"t":"Xiaomi HyperOS 4 update not showing: how to get it now","u":[],"v":""},
                  {"t":"Xiaomi HyperOS 4 eligible phones list (Xiaomi, Redmi, POCO)","u":[],"v":""},
                  {"t":"Xiaomi battery draining fast after HyperOS 4 update","u":[],"v":""},
                  {"t":"Redmi phone stuck on logo after HyperOS 4 update","u":[],"v":""}
                ]
              ]
            ],
            c: 0,
            ex: []
          },
          {
            n: "Android 17 Pixel bugs",
            dev: "Google Pixel 7 to 11",
            since: "Jun 2026, QPR2 due Dec",
            heat: 3,
            today: false,
            ic: "phone",
            why: "Android 17 and its QPR1 update brought Wi-Fi, 5G and touch bugs on Pixel. The December QPR2 update will bring a new wave of searches.",
            p: [
              [
                null,
                [
                  {"t":"Google Pixel apps not loading on Wi-Fi after Android 17","u":[],"v":""},
                  {"t":"Google Pixel Wi-Fi turns on and off every 30 seconds after Android 17","u":[],"v":""},
                  {"t":"Google Pixel 5G gone after Android 17 update (stuck on LTE)","u":[],"v":""},
                  {"t":"Google Pixel touchscreen not responding after Android 17 update","u":[],"v":""}
                ]
              ]
            ],
            c: 0,
            ex: []
          }
        ]
      }
    ]
  }
];

export default topics;
