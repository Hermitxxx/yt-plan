// Joy Studio Plus topic base: devices, folders, items, apps and topic lists.
// d = device tab, f = folder, ph = phase, n = name, c = videos on the channel,
// ex = example uploaded titles, p = topic groups [[group, [{ t: title, u: uploaded titles, v: note }]]].
const topics = [
  {
    d: "iPhone",
    folders: [
      {
        f: "Battery and Charging",
        ph: 1,
        items: [
          {
            n: "Battery drain",
            c: 8,
            ex: ["How to Fix Battery Draining After iOS 26 | iPhone Battery Problem Solution","Wanna Save Battery on Your iPhone 18 Pro Max? Do This NOW!","This iPhone 18 Pro Setting Reveals Your Biggest Battery Drainers! Check Battery Usage!","How to Solve Battery Drain Issue on iPhone | Fix iPhone Battery Draining Fast"],
            apps: [
              {
                n: "After iOS updates",
                c: 1,
                ex: ["How to Fix Battery Draining After iOS 26 | iPhone Battery Problem Solution"],
                p: [
                  [
                    null,
                    [
                      {"t":"iPhone battery draining fast after iOS 27 update (what's normal, when to worry)","u":[],"v":"iOS 27 wave since 14 Sep"},
                      {"t":"iPhone battery draining after iOS 27.2.1 update","u":[],"v":"latest update, 9 Nov"},
                      {"t":"\"Ongoing iOS Update\" or \"Ongoing Device Setup\" in iPhone Battery settings, what it means","u":[],"v":""},
                      {"t":"iPhone hot and draining overnight after iOS 27 (Photos and search indexing)","u":[],"v":""},
                      {"t":"Does Siri AI drain iPhone battery on iOS 27? What to turn off","u":[],"v":"","m":["15","16","17","18","Air","Duo"]},
                      {"t":"iPhone battery draining fast after iOS 26 update","u":["How to Fix Battery Draining After iOS 26 | iPhone Battery Problem Solution"],"v":"80% of iPhones still on iOS 26"}
                    ]
                  ]
                ]
              },
              {
                n: "New iPhone 18 Pro, Air, Duo, 17",
                c: 1,
                ex: ["Wanna Save Battery on Your iPhone 18 Pro Max? Do This NOW!"],
                p: [
                  [
                    null,
                    [
                      {"t":"New iPhone 18 Pro Max battery draining fast in the first days (why and fix)","u":[],"v":"BGR, Sep 2026","m":["18"]},
                      {"t":"iPhone 18 Pro battery drains fast while gaming","u":[],"v":"reviewers found it worse than 17 Pro","m":["18"]},
                      {"t":"iPhone Duo battery draining fast on the inner screen (use the outer screen)","u":[],"v":"","m":["Duo"]},
                      {"t":"iPhone Air battery not lasting a full day, settings that help","u":[],"v":"","m":["Air"]},
                      {"t":"iPhone 17 battery draining fast with normal use","u":[],"v":"long Apple Community thread","m":["17"]},
                      {"t":"Save battery on iPhone 18 Pro Max (best settings)","u":["Wanna Save Battery on Your iPhone 18 Pro Max? Do This NOW!"],"v":"","m":["18"]}
                    ]
                  ]
                ]
              },
              {
                n: "Apps and background",
                c: 4,
                ex: ["This iPhone 18 Pro Setting Reveals Your Biggest Battery Drainers! Check Battery Usage!","How to Solve Battery Drain Issue on iPhone | Fix iPhone Battery Draining Fast","How to Turn Off Background App Refresh on iPhone | Save Battery Life","How to Delete or Remove Battery Usage History on iPhone | Clear Battery Stats"],
                p: [
                  [
                    null,
                    [
                      {"t":"Find which app is draining your iPhone 18 Pro battery (Battery usage)","u":["This iPhone 18 Pro Setting Reveals Your Biggest Battery Drainers! Check Battery Usage!"],"v":"","m":["18"]},
                      {"t":"iPhone battery draining fast","u":["How to Solve Battery Drain Issue on iPhone | Fix iPhone Battery Draining Fast"],"v":"8.1K US searches a month"},
                      {"t":"iPhone battery draining overnight while not in use (standby drain)","u":[],"v":""},
                      {"t":"Always On Display draining iPhone 18 Pro battery, turn it off or tune it","u":[],"v":"","m":["18"]},
                      {"t":"iPhone battery draining on 5G or weak signal (switch to LTE or 5G Auto)","u":[],"v":""},
                      {"t":"Location Services and Significant Locations draining iPhone battery","u":[],"v":""},
                      {"t":"Live Activities and widgets draining iPhone battery","u":[],"v":""},
                      {"t":"\"Home & Lock Screen\" or \"System\" using high battery on iPhone","u":[],"v":""},
                      {"t":"Turn off Background App Refresh to save iPhone battery","u":["How to Turn Off Background App Refresh on iPhone | Save Battery Life"],"v":""},
                      {"t":"Delete battery usage history on iPhone","u":["How to Delete or Remove Battery Usage History on iPhone | Clear Battery Stats"],"v":""}
                    ]
                  ]
                ]
              },
              {
                n: "Power modes",
                c: 2,
                ex: ["How to Turn On Low Power Mode on iPhone | Save Battery Life","How to Disable Low Power Mode on iPhone | Turn Off Low Power Mode"],
                p: [
                  [
                    null,
                    [
                      {"t":"Turn on Adaptive Power on iPhone 15 Pro and iPhone 16 (and what it does)","u":[],"v":"1K US searches a month","m":["15","16","17","18","Air","Duo"]},
                      {"t":"Adaptive Power vs Low Power Mode on iPhone, which one to use","u":[],"v":"","m":["15","16","17","18","Air","Duo"]},
                      {"t":"Stop the \"Adaptive Power is on\" notification on iPhone","u":[],"v":"","m":["15","16","17","18","Air","Duo"]},
                      {"t":"Low Power Mode keeps turning on by itself on iPhone","u":[],"v":""},
                      {"t":"Turn Low Power Mode on automatically at any battery % (Shortcuts)","u":[],"v":""},
                      {"t":"Turn Low Power Mode on or off on iPhone","u":["How to Turn On Low Power Mode on iPhone | Save Battery Life","How to Disable Low Power Mode on iPhone | Turn Off Low Power Mode"],"v":""}
                    ]
                  ]
                ]
              }
            ]
          },
          {
            n: "Battery health",
            c: 7,
            ex: ["How to Check REAL Battery Health on iPhone 18 Pro & Pro Max","How to Check Battery Cycle Count of iPhone | View iPhone Battery Health","how to check iPhone cycle count | Check How many iPhone is charged | check battery count cycle","How to Solve Battery Health Dropping on iPhone | Fix iPhone Battery Issues"],
            apps: [
              {
                n: "Health and cycle count",
                c: 7,
                ex: ["How to Check REAL Battery Health on iPhone 18 Pro & Pro Max","How to Check Battery Cycle Count of iPhone | View iPhone Battery Health","how to check iPhone cycle count | Check How many iPhone is charged | check battery count cycle","How to Solve Battery Health Dropping on iPhone | Fix iPhone Battery Issues"],
                p: [
                  [
                    null,
                    [
                      {"t":"Check real battery health on iPhone 18 Pro and Pro Max","u":["How to Check REAL Battery Health on iPhone 18 Pro & Pro Max"],"v":"6.6K US searches a month","m":["18"]},
                      {"t":"Check battery cycle count on iPhone","u":["How to Check Battery Cycle Count of iPhone | View iPhone Battery Health","how to check iPhone cycle count | Check How many iPhone is charged | check battery count cycle"],"v":""},
                      {"t":"iPhone 17 battery health dropped to 99% at low cycle count, is it normal?","u":[],"v":"many Apple Community threads","m":["17"]},
                      {"t":"iPhone cycle count already 2 or jumping fast on a new iPhone, explained","u":[],"v":""},
                      {"t":"iPhone battery health dropping fast","u":["How to Solve Battery Health Dropping on iPhone | Fix iPhone Battery Issues","Fixing iPhone Battery Health Drop in iOS 17 (Easy Solutions)"],"v":""},
                      {"t":"Keep iPhone battery health at 100% (charging habits)","u":["How to Maintain Battery Health 100% on iPhone"],"v":"480 US searches a month"},
                      {"t":"What iPhone battery health % is bad? When to replace (80%, 85%, 75%)","u":[],"v":"590 a month + many \"is 85 good\" searches"},
                      {"t":"\"Service\" warning or \"battery health significantly degraded\" on iPhone","u":[],"v":""},
                      {"t":"Battery Health not showing or \"Unavailable\" on iPhone","u":[],"v":""},
                      {"t":"iPhone shuts down unexpectedly and Peak Performance Capability, turn off throttling","u":[],"v":""},
                      {"t":"Check if a used iPhone's battery health is fake or boosted","u":["Is Your iPhone Battery Boosted | Check or find boosted battery on iPhone| Find real battery health"],"v":""},
                      {"t":"See battery manufacture date and first use on iPhone 15 and later","u":[],"v":"","m":["15","16","17","18","Air","Duo"]},
                      {"t":"Check Battery 1 and Battery 2 health on iPhone Duo","u":[],"v":"","m":["Duo"]}
                    ]
                  ]
                ]
              },
              {
                n: "Replacement and genuine parts",
                c: 0,
                ex: [],
                p: [
                  [
                    null,
                    [
                      {"t":"iPhone battery replacement cost 2026 (iPhone 18 Pro $129, Duo $229) and when it's free","u":[],"v":"14.8K US searches a month","m":["Duo"]},
                      {"t":"\"Unable to verify this iPhone has a genuine Apple battery\" message","u":[],"v":""},
                      {"t":"\"Unknown Part\" or \"Used\" battery in iPhone Parts and Service History","u":[],"v":""},
                      {"t":"\"Finish Repair\" next to Battery after replacement (Repair Assistant)","u":[],"v":""},
                      {"t":"Book an iPhone battery replacement with Apple (Support app), what to expect","u":[],"v":""},
                      {"t":"iPhone battery swollen or screen lifting, what to do","u":[],"v":""}
                    ]
                  ]
                ]
              }
            ]
          },
          {
            n: "Not charging",
            c: 3,
            ex: ["How to Fix Battery Charging But Percentage Not Increasing on iPhone | Battery issues on iPhone","Fix iPhone charging but battery percentage not increasing | battery percentage stuck after IOS 17","How to Solve Charging Stuck at Red Battery Logo on iPhone"],
            apps: [
              {
                n: "Wired charging",
                c: 2,
                ex: ["How to Fix Battery Charging But Percentage Not Increasing on iPhone | Battery issues on iPhone","Fix iPhone charging but battery percentage not increasing | battery percentage stuck after IOS 17"],
                p: [
                  [
                    null,
                    [
                      {"t":"iPhone not charging when plugged in (USB-C)","u":[],"v":"18.1K + 4.4K US searches a month","m":["15","16","17","18","Air","Duo"]},
                      {"t":"iPhone 17 or iPhone Air won't charge after the battery fully dies","u":[],"v":"bug fixed in iOS 26.5.1","m":["17","Air"]},
                      {"t":"iPhone charges on MagSafe but not with the cable","u":[],"v":"","m":["12","13","14","15","16","17","18","Air","Duo"]},
                      {"t":"iPhone not charging after iOS 27 update","u":[],"v":""},
                      {"t":"iPhone charging but percentage not increasing","u":["How to Fix Battery Charging But Percentage Not Increasing on iPhone | Battery issues on iPhone","Fix iPhone charging but battery percentage not increasing | battery percentage stuck after IOS 17"],"v":""},
                      {"t":"iPhone not charging past 1%","u":[],"v":""},
                      {"t":"\"Accessory may not be supported\" on iPhone","u":[],"v":""},
                      {"t":"iPhone keeps connecting and disconnecting from the charger","u":[],"v":""},
                      {"t":"iPhone not charging from a MacBook or computer USB port","u":[],"v":""},
                      {"t":"iPhone not charging in the car or with CarPlay","u":[],"v":""},
                      {"t":"iPhone only charges when it's turned off","u":[],"v":""}
                    ]
                  ]
                ]
              },
              {
                n: "Liquid detected and port",
                c: 0,
                ex: [],
                p: [
                  [
                    null,
                    [
                      {"t":"\"Liquid Detected in USB-C Connector\" on iPhone, what to do","u":[],"v":"6.6K US searches a month","m":["15","16","17","18","Air","Duo"]},
                      {"t":"Liquid detected on iPhone but it's not wet (false alert)","u":[],"v":"590 a month"},
                      {"t":"iPhone Emergency Override when liquid is detected, is it safe?","u":[],"v":""},
                      {"t":"Clean iPhone USB-C port safely (lint stops charging)","u":[],"v":"","m":["15","16","17","18","Air","Duo"]},
                      {"t":"iPhone not charging after getting wet or rain","u":[],"v":"320 a month"}
                    ]
                  ]
                ]
              },
              {
                n: "Dead iPhone",
                c: 1,
                ex: ["How to Solve Charging Stuck at Red Battery Logo on iPhone"],
                p: [
                  [
                    null,
                    [
                      {"t":"Dead iPhone won't charge or turn on","u":[],"v":"1.9K US searches a month"},
                      {"t":"iPhone stuck on red battery or charging screen","u":["How to Solve Charging Stuck at Red Battery Logo on iPhone"],"v":""},
                      {"t":"iPhone stuck on Apple logo while charging from 0%","u":[],"v":""},
                      {"t":"iPhone shuts down at 20% or 30% battery","u":[],"v":""},
                      {"t":"iPhone dies in cold weather with battery left","u":[],"v":""}
                    ]
                  ]
                ]
              }
            ]
          },
          {
            n: "Charging speed and limits",
            c: 4,
            ex: ["How to Fix Slow Charging Problem on Your iPhone | Resolve Slow Charging Issues","IOS 17 Slow Charging Fix for iPhone | How to Fast Charge iPhone","How to Limit Charging on iPhone | Prevent Overcharging on iPhone","How to Solve Can't Limit Charging to 80% | Fix 80% Charging Limit Not Working on iPhone"],
            apps: [
              {
                n: "Charging speed",
                c: 2,
                ex: ["How to Fix Slow Charging Problem on Your iPhone | Resolve Slow Charging Issues","IOS 17 Slow Charging Fix for iPhone | How to Fast Charge iPhone"],
                p: [
                  [
                    null,
                    [
                      {"t":"iPhone charging slowly","u":["How to Fix Slow Charging Problem on Your iPhone | Resolve Slow Charging Issues","IOS 17 Slow Charging Fix for iPhone | How to Fast Charge iPhone"],"v":""},
                      {"t":"Fast charge iPhone 18 Pro at 60W (which charger and cable)","u":[],"v":"50% in 15 min with the right adapter","m":["18"]},
                      {"t":"Does a 20W or 35W charger fast charge iPhone 18 Pro?","u":[],"v":"","m":["18"]},
                      {"t":"\"Slow Charger\" message on iPhone Lock Screen","u":[],"v":""},
                      {"t":"See time to full charge on iPhone (and why the estimate is missing)","u":[],"v":""},
                      {"t":"Charge iPhone with a MacBook or iPad charger, is it safe?","u":[],"v":""}
                    ]
                  ]
                ]
              },
              {
                n: "80% limit and Charging On Hold",
                c: 2,
                ex: ["How to Limit Charging on iPhone | Prevent Overcharging on iPhone","How to Solve Can't Limit Charging to 80% | Fix 80% Charging Limit Not Working on iPhone"],
                p: [
                  [
                    null,
                    [
                      {"t":"iPhone not charging past 80%","u":[],"v":"590 US searches a month"},
                      {"t":"Set iPhone charge limit (80, 85, 90, 95%)","u":["How to Limit Charging on iPhone | Prevent Overcharging on iPhone"],"v":"","m":["15","16","17","18","Air","Duo"]},
                      {"t":"Can't limit iPhone charging to 80%","u":["How to Solve Can't Limit Charging to 80% | Fix 80% Charging Limit Not Working on iPhone"],"v":"","m":["15","16","17","18","Air","Duo"]},
                      {"t":"\"Charging On Hold\" on iPhone (temperature), how to fix","u":[],"v":""},
                      {"t":"Optimized Battery Charging: turn off or \"Charge Now\" on iPhone","u":[],"v":""},
                      {"t":"iPhone not charging to 100% overnight","u":[],"v":""},
                      {"t":"Should you use the 80% limit on iPhone 18 Pro? Worth it or not","u":[],"v":"","m":["18"]},
                      {"t":"Can you leave iPhone 18 Pro charging overnight?","u":[],"v":"","m":["18"]},
                      {"t":"iPhone getting hot while charging","u":[],"v":""},
                      {"t":"Clean Energy Charging on iPhone explained (US)","u":[],"v":""}
                    ]
                  ]
                ]
              }
            ]
          },
          {
            n: "Wireless and MagSafe",
            c: 2,
            ex: ["Wireless Charging BROKEN After iOS 26 Update FIXED NOW","Wireless Charging Failed After iOS 26 Update? Fix It NOW Before It’s Too Late!"],
            p: [
              [
                null,
                [
                  {"t":"iPhone wireless charging not working after iOS 26 update","u":["Wireless Charging BROKEN After iOS 26 Update FIXED NOW","Wireless Charging Failed After iOS 26 Update? Fix It NOW Before It’s Too Late!"],"v":""},
                  {"t":"MagSafe not charging iPhone 18 Pro after iOS 27","u":[],"v":"\"magsafe not charging\" 320 a month","m":["18"]},
                  {"t":"MagSafe charging stops after a few minutes on iPhone","u":[],"v":"","m":["12","13","14","15","16","17","18","Air","Duo"]},
                  {"t":"Get 25W MagSafe or Qi2.2 charging on iPhone 17 and 18 Pro (which charger)","u":[],"v":"","m":["17","18"]},
                  {"t":"MagSafe charging slow on iPhone (Qi2 15W vs Qi2.2 25W)","u":[],"v":"","m":["12","13","14","15","16","17","18","Air","Duo"]},
                  {"t":"iPhone not charging on a wireless pad with a case on","u":[],"v":"390 a month"},
                  {"t":"iPhone hot on MagSafe charger","u":[],"v":"","m":["12","13","14","15","16","17","18","Air","Duo"]},
                  {"t":"iPhone Duo MagSafe not charging (alignment when folded)","u":[],"v":"","m":["Duo"]},
                  {"t":"MagSafe battery pack not charging iPhone Air","u":[],"v":"","m":["Air"]}
                ]
              ]
            ]
          },
          {
            n: "Battery icon and widgets",
            c: 6,
            ex: ["Want to Show or Hide Battery Percentage on iPhone 18 Pro? Do This!","How to Turn On and Off Battery Percentage on iPhone | Change iPhone Battery Settings","How to Hide Battery Percentage on iPhone | Disable Battery Percentage Display","How to Add Battery Widget on iPhone Home Screen | Monitor Battery Easily"],
            p: [
              [
                null,
                [
                  {"t":"Show or hide battery percentage on iPhone 18 Pro","u":["Want to Show or Hide Battery Percentage on iPhone 18 Pro? Do This!","How to Turn On and Off Battery Percentage on iPhone | Change iPhone Battery Settings","How to Hide Battery Percentage on iPhone | Disable Battery Percentage Display"],"v":"","m":["18"]},
                  {"t":"iPhone battery icon turned yellow, what it means","u":[],"v":""},
                  {"t":"Battery percentage wrong or jumping on iPhone (calibrate it)","u":[],"v":""},
                  {"t":"Add a battery widget to iPhone Home Screen","u":["How to Add Battery Widget on iPhone Home Screen | Monitor Battery Easily"],"v":""},
                  {"t":"Add a battery widget to iPhone Lock Screen","u":["How to Add Battery Widget on iPhone Lock Screen | Customize iPhone Widgets"],"v":""},
                  {"t":"Change iPhone battery icon color","u":["How to Change iPhone Battery Color | Change iPhone Battery Icon Color"],"v":""},
                  {"t":"Turn off or change the charging sound on iPhone","u":[],"v":""}
                ]
              ]
            ]
          },
          {
            n: "Charging other devices",
            c: 0,
            ex: [],
            p: [
              [
                null,
                [
                  {"t":"Charge AirPods or Apple Watch from iPhone with a USB-C cable","u":[],"v":"","m":["15","16","17","18","Air","Duo"]},
                  {"t":"Does iPhone 18 Pro have reverse wireless charging? What works instead","u":[],"v":"many \"can iphone 18 pro charge airpods\" searches","m":["18"]},
                  {"t":"Power bank not charging iPhone","u":[],"v":""}
                ]
              ]
            ]
          }
        ]
      },
      {
        f: "Camera",
        ph: 1,
        items: [
          {
            n: "Camera not working or black",
            c: 34,
            ex: ["Master the iOS 26 Camera App | Shoot Like a Pro Instantly","Fix Camera App Not Working Properly After iOS 26 Update | Troubleshoot Camera App Problems","Top 5 Differences and Perks - iOS 18 Camera VS iOS 26 Camera | What’s New in iOS 26 Camera?","How to Use Camera Filters on WhatsApp Video Call on iPhone | WhatsApp Filter Tips"],
            p: [
              [
                null,
                [
                  {"t":"iPhone 18 Pro Max camera not working","u":[],"m":["18"]},
                  {"t":"iPhone 18 Pro Max camera black screen","u":[],"m":["18"]},
                  {"t":"iPhone 18 Pro Max camera slow to open","u":[],"m":["18"]}
                ]
              ]
            ]
          },
          {
            n: "Photo quality and blur",
            c: 52,
            ex: ["How to Make iPhone 18 Pro Max Photos More Vivid & Colorful!","Before You Transfer ALL Photos & Videos to iPhone 18 Pro Max — WATCH THIS!","New Photo App Style After iOS 26 | What’s Changed in iPhone Photos App?","How to Find Hidden Photos on iOS 26 | Access Hidden Album on iPhone"],
            p: [
              [
                null,
                [
                  {"t":"iPhone 18 Pro Max camera blurry or shaking","u":[],"m":["18"]},
                  {"t":"Lens flare in iPhone 18 Pro Max photos","u":[],"m":["18"]},
                  {"t":"iPhone 18 Pro Max photos overexposed","u":[],"m":["18"]},
                  {"t":"iPhone 18 Pro Max camera exposure changing by itself","u":[],"m":["18"]},
                  {"t":"Use AI to reframe and extend photos on iPhone 18 Pro Max","u":[],"m":["18"]},
                  {"t":"Let iPhone 18 Pro Max rate and sort your photos automatically","u":[],"m":["18"]}
                ]
              ]
            ]
          },
          {
            n: "Video recording",
            c: 17,
            ex: ["Before You Transfer ALL Photos & Videos to iPhone 18 Pro Max — WATCH THIS!","How to Fix Overheating While Gaming or Video Recording After iOS 26 | iPhone Heating Problem Solved","How to Fix Can't Save Photos and Videos on WhatsApp on iPhone | This Media Cannot Be Saved","How to Use Camera Filters on WhatsApp Video Call on iPhone | WhatsApp Filter Tips"]
          },
          {
            n: "Camera Control button",
            c: 34,
            ex: ["Master the iOS 26 Camera App | Shoot Like a Pro Instantly","Fix Camera App Not Working Properly After iOS 26 Update | Troubleshoot Camera App Problems","Top 5 Differences and Perks - iOS 18 Camera VS iOS 26 Camera | What’s New in iOS 26 Camera?","How to Use Camera Filters on WhatsApp Video Call on iPhone | WhatsApp Filter Tips"],
            p: [
              [
                null,
                [
                  {"t":"How to use the Camera Control button on iPhone 18 Pro Max","u":[],"m":["18"]},
                  {"t":"Variable aperture switching problems on iPhone 18 Pro Max","u":[],"m":["18"]}
                ]
              ]
            ]
          },
          {
            n: "Portrait, Night and ProRAW",
            c: 1,
            ex: ["How to Fix Portrait Mode Not Working on iPhone After iOS 18 Update | Missing Portrait on iPhone"]
          },
          {
            n: "Front camera and selfies",
            c: 34,
            ex: ["Master the iOS 26 Camera App | Shoot Like a Pro Instantly","Fix Camera App Not Working Properly After iOS 26 Update | Troubleshoot Camera App Problems","Top 5 Differences and Perks - iOS 18 Camera VS iOS 26 Camera | What’s New in iOS 26 Camera?","How to Use Camera Filters on WhatsApp Video Call on iPhone | WhatsApp Filter Tips"]
          },
          {
            n: "Flashlight and flash",
            c: 5,
            ex: ["How to Fix WhatsApp Call Is Coming but No Light on iPhone | WhatsApp Call No Flash Alert Fix","How to Fix Apple Logo Keeps Flashing on iPhone | Apple Logo Blinking Issue Solved","How To Solve \"Flash Is Disabled! This iPhone Needs to Cool Down\" Issue on iPhone","How to Make Your iPhone Flash When You Get a Text or Call"]
          }
        ]
      },
      {
        f: "Display",
        ph: 1,
        items: [
          {
            n: "Touch not responding",
            c: 1,
            ex: ["iPhone Touch Screen Not Working After iOS 17 update | Touch screen glitch issues"],
            p: [
              [
                null,
                [
                  {"t":"iPhone 18 Pro and Pro Max screen not responding to touch","u":[],"m":["18"]},
                  {"t":"iPhone 18 Pro Max touch response delayed","u":[],"m":["18"]},
                  {"t":"iPhone 18 Pro Max Haptic Touch not working properly","u":[],"m":["18"]}
                ]
              ]
            ]
          },
          {
            n: "Brightness, True Tone and Night Shift",
            c: 3,
            ex: ["How to Turn On and Use Night Shift on iPhone | Reduce Blue Light Exposure","How to Fix Auto Brightness Issue While Playing Call of Duty on iPhone | Disable Auto Dimming","How to fix Auto brightness issue while playing PUBG Mobile on iPhone | Disable Auto Brightness"],
            p: [
              [
                null,
                [
                  {"t":"iPhone 18 Pro Max screen brightness changing by itself","u":[],"m":["18"]},
                  {"t":"Turn off Auto-Brightness on iPhone 18 Pro Max","u":[],"m":["18"]},
                  {"t":"Turn on Dark Mode on iPhone 18 Pro Max","u":[],"m":["18"]}
                ]
              ]
            ]
          },
          {
            n: "Always On Display",
            c: 8,
            ex: ["Telegram Media Not Displaying on iPhone? Try This!","ow to Change Display Language on Netflix iPhone","How to Change Display Name or Username on TikTok on iPhone | Update TikTok Profile Name","How to Hide Battery Percentage on iPhone | Disable Battery Percentage Display"]
          },
          {
            n: "Lock Screen and wallpaper",
            c: 36,
            ex: ["iOS 27 Just Changed the iPhone Lock Screen… Are You Missing This?","Instagram Notification Not Showing Up on iPhone Lock Screen? Fix It Fast!","How to Hide WhatsApp Messages on Lock Screen iPhone | WhatsApp Notification Privacy iPhone","Fix Can't Reply to WhatsApp from Lock Screen or Notification on iPhone | Quick Reply Not Working"]
          },
          {
            n: "Flicker, lines and green tint",
            c: 4,
            ex: ["iPhone 18 Pro Screen Flickering? Try This Before It Gets Worse!","Remove Green Screen in CapCut on iPhone! Try This Cool CapCut Features!","Fix Videos Turning Green After Importing on iPhone | Fix Green Screen Video Problem on iPhone","How to Fix Screen Shaking Issue on Instagram on iPhone | Screen Flickering Insta Login Page"],
            p: [
              [
                null,
                [
                  {"t":"iPhone 18 Pro Max green or pink tint on the screen","u":[],"m":["18"]},
                  {"t":"iPhone 18 Pro Max black screen but the phone is on","u":[],"m":["18"]},
                  {"t":"iPhone 18 Pro and Pro Max screen flickering","u":[],"m":["18"]}
                ]
              ]
            ]
          },
          {
            n: "Dynamic Island",
            c: 2,
            ex: ["How to Solve Dynamic Wallpaper Not Working on iPhone","How to Use Dynamic Wallpaper on iPhone with iOS 18"]
          },
          {
            n: "StandBy",
            c: 1,
            ex: ["Standby Feature Not Working on iOS 17? Here's What to Do"]
          },
          {
            n: "Screen rotation",
            c: 0,
            ex: []
          },
          {
            n: "iPhone Duo inner screen",
            c: 0,
            ex: []
          }
        ]
      },
      {
        f: "Sound",
        ph: 2,
        items: [
          {
            n: "Speaker problems",
            c: 6,
            ex: ["How to Fix The Speaker Icon Grayed Out When Making Calls On iPhone After iOS 18 Update","How to Turn On Speakerphone Mode to Automatically Activate on iPhone After iOS 18 Update","How to Fix If iPhone Automatically Goes to Speaker Mode After Receiving Call","How to Fix Can't Hear Unless Turning on Speaker on iPhone After iOS 18 Update"],
            p: [
              [
                null,
                [
                  {"t":"iPhone 18 Pro Max speaker too quiet","u":[],"m":["18"]},
                  {"t":"iPhone 18 Pro Max no sound in videos","u":[],"m":["18"]}
                ]
              ]
            ]
          },
          {
            n: "Microphone",
            c: 12,
            ex: ["How to Fix Microphone Not Working on WhatsApp on iPhone | WhatsApp Voice Issue iPhone Solution","How to Fix Microphone Not Working on TikTok iPhone | Solve TikTok Audio Issues","How to Fix Missing Microphone Icon or Option on iPhone | Restore Your Microphone Functionality","How to Fix Call of Duty Microphone Not Working on iPhone | COD Mobile Mic Not Working"],
            p: [
              [
                null,
                [
                  {"t":"iPhone 18 Pro Max microphone not working","u":[],"m":["18"]},
                  {"t":"People can't hear me on calls on iPhone 18 Pro Max","u":[],"m":["18"]}
                ]
              ]
            ]
          },
          {
            n: "Ringtone and vibration",
            c: 14,
            ex: ["How to Fix Vibration Not Working in Silent Mode on iPhone","How to Fix Enable Vibration on iPhone | Restore Vibration Features on Your iPhone","How to Fix Low Sound Issues for Ringtones on iPhone | Restore Loud Ringtone Volume","How to Create Your Own Vibration on iPhone | Personalize iPhone Vibrations"],
            p: [
              [
                null,
                [
                  {"t":"Notification sound not working on iPhone 18 Pro Max","u":[],"m":["18"]},
                  {"t":"Turn any audio file into a ringtone without an app on iPhone 18 Pro Max","u":[],"m":["18"]}
                ]
              ]
            ]
          },
          {
            n: "Volume and sound settings",
            c: 41,
            ex: ["CapCut Sound Missing in Preview on iPhone? FIX IT in Minutes!","Top 3 CapCut Audio Settings That Make iPhone Videos Sound PROFESSIONAL!","How to Make Your Own Sound on TikTok iPhone | Create Custom TikTok Audio","How to Fix Inappropriate or Weird Sounds During WhatsApp Calls on iPhone"],
            p: [
              [
                null,
                [
                  {"t":"Control app volumes separately on iPhone 18 Pro Max","u":[],"m":["18"]}
                ]
              ]
            ]
          },
          {
            n: "Call audio",
            c: 34,
            ex: ["CapCut Audio Fade Not Working? Here's the Fix on iPhone!","Top 3 CapCut Audio Settings That Make iPhone Videos Sound PROFESSIONAL!","CapCut Audio Not Working After Export on iPhone? Here’s The Fix","Extract Audio from Video in CapCut on iPhone! CHeckout This CapCut Hack!"],
            p: [
              [
                null,
                [
                  {"t":"iPhone 18 Pro Max calls dropping","u":[],"m":["18"]},
                  {"t":"Record phone calls on iPhone 18 Pro Max","u":[],"m":["18"]}
                ]
              ]
            ]
          }
        ]
      },
      {
        f: "Connectivity",
        ph: 2,
        items: [
          {
            n: "Wi-Fi",
            c: 13,
            ex: ["How to Fix Network Status Bar Missing on iPhone | Restore Signal & Wi-Fi Icons on iOS","How to Activate 5G on Your Router Using iPhone | Enable 5GHz Wi-Fi Easily","How to Change Wi-Fi Password Using an iPhone | Easy Router Settings Guide","How to Change Wi-Fi Name from iPhone | Rename Your Wi-Fi Network Easily"],
            p: [
              [
                null,
                [
                  {"t":"Connect to Wi-Fi on iPhone 18 Pro Max (hidden and captive networks)","u":[],"m":["18"]},
                  {"t":"Wi-Fi not auto-connecting on iPhone 18 Pro Max","u":[],"m":["18"]},
                  {"t":"iPhone 18 Pro Max slow Wi-Fi","u":[],"m":["18"]}
                ]
              ]
            ]
          },
          {
            n: "Bluetooth",
            c: 3,
            ex: ["iPhone Cannot Find Bluetooth Devices? Here’s the Fix!","How to Fix Can't Find Bluetooth Device Name on iPhone | Bluetooth Can't Find New Device","How to Fix Bluetooth Can't Find New Device on iPhone | iPhone Not Detecting Bluetooth Devices"],
            p: [
              [
                null,
                [
                  {"t":"iPhone 18 Pro Max Bluetooth not working","u":[],"m":["18"]},
                  {"t":"AirPods not connecting to iPhone 18 Pro Max","u":[],"m":["18"]}
                ]
              ]
            ]
          },
          {
            n: "Cellular and signal",
            c: 17,
            ex: ["How to Fix Network Status Bar Missing on iPhone | Restore Signal & Wi-Fi Icons on iOS","How to Fix Cellular Data Issues on iPhone | Solve Mobile Data Problems","How to Solve Cellular Data Stuck on Searching on iPhone | Fix iPhone Network Issues","An Update Required to Use Cellular Data on iPhone | Fix Cellular Data Update Error"],
            p: [
              [
                null,
                [
                  {"t":"iPhone 18 Pro and Pro Max \"No Service\" error","u":[],"m":["18"]}
                ]
              ]
            ]
          },
          {
            n: "eSIM and SIM",
            c: 3,
            ex: ["Why Your iPhone eSIM Option Vanished and How to Fix It Quickly","How to Solve eSIM Card Not Working on iPhone | Quick Fixes","How to Fix eSIM Option Missing on iPhone | Easy Solutions"],
            p: [
              [
                null,
                [
                  {"t":"iPhone 18 Pro and Pro Max \"No SIM\" or \"SIM Failure\" error","u":[],"m":["18"]}
                ]
              ]
            ]
          },
          {
            n: "Personal Hotspot",
            c: 3,
            ex: ["Can't Find Your iPhone 18 Pro Max Hotspot? Here's the Fix!","How to Speed Up iPhone Hotspot | Boost Your Hotspot Performance","iOS 17 Hotspot Not Working | Fix iPhone Hotspot Greyed Out"],
            p: [
              [
                null,
                [
                  {"t":"iPhone 18 Pro Max hotspot not working or missing","u":[],"m":["18"]}
                ]
              ]
            ]
          },
          {
            n: "AirDrop",
            c: 2,
            ex: ["AirDrop Not Working on iPhone 18 Pro? Fix It Now!","Airdrop Not Working on iPhone After iOS 17? Quick Fix Tutorial!"],
            p: [
              [
                null,
                [
                  {"t":"AirDrop not working on iPhone 18 Pro Max","u":[],"m":["18"]}
                ]
              ]
            ]
          },
          {
            n: "CarPlay",
            c: 2,
            ex: ["How to Fix CarPlay Not Working on iPhone | Troubleshoot iPhone CarPlay Connection","Fix CarPlay Not Working on iPhone: iOS 17 Update"],
            p: [
              [
                null,
                [
                  {"t":"iPhone 18 Pro Max can't find your car for wireless CarPlay","u":[],"m":["18"]}
                ]
              ]
            ]
          },
          {
            n: "Satellite",
            c: 0,
            ex: []
          }
        ]
      },
      {
        f: "Storage",
        ph: 2,
        items: [
          {
            n: "Storage full",
            c: 11,
            ex: ["CapCut Storage Full? Clear CapCut Storage On iPhone!","CapCut Insufficient Storage Error on iPhone? Fix It Fast","How to Fix \"Not Enough iPhone Storage\" for WhatsApp Backup | Free Up Space","How to Fix \"Storage is Full\" Issue on WhatsApp for iPhone | Free Up Space"],
            p: [
              [
                null,
                [
                  {"t":"Clear cache on iPhone 18 Pro Max","u":[],"m":["18"]}
                ]
              ]
            ]
          },
          {
            n: "System Data",
            c: 1,
            ex: ["How to remove system data on iPhone | Clear iPhone system data"],
            p: [
              [
                null,
                [
                  {"t":"Remove System Data on iPhone 18 Pro Max","u":[],"m":["18"]}
                ]
              ]
            ]
          },
          {
            n: "Photos and videos storage",
            c: 12,
            ex: ["CapCut Storage Full? Clear CapCut Storage On iPhone!","CapCut Insufficient Storage Error on iPhone? Fix It Fast","How to Fix \"Not Enough iPhone Storage\" for WhatsApp Backup | Free Up Space","How to Fix \"Storage is Full\" Issue on WhatsApp for iPhone | Free Up Space"]
          },
          {
            n: "Offload and delete apps",
            c: 1,
            ex: ["How to Delete iMessages or Messages from iCloud on iPhone | Manage iCloud Storage"]
          }
        ]
      },
      {
        f: "Updates (iOS)",
        ph: 2,
        items: [
          {
            n: "Update stuck or failed",
            c: 159,
            ex: ["How to Install iOS 27 on iPhone! Do This Before You Update!","Fix CapCut Project Not Loading Effects on iPhone (Latest Update)","How to Change Netflix Profile on iPhone | Switch, Edit & Update Profile Fast!","CapCut Not Updating on iPhone | ESV2 Update Problem Solved"],
            p: [
              [
                null,
                [
                  {"t":"iPhone 18 Pro Max stuck during software update","u":[],"m":["18"]},
                  {"t":"iPhone 18 Pro Max stuck on \"Software Update Complete\"","u":[],"m":["18"]},
                  {"t":"iPhone 18 Pro Max update not installing or not showing","u":[],"m":["18"]},
                  {"t":"iPhone 18 Pro Max slow after update","u":[],"m":["18"]},
                  {"t":"Features missing after update on iPhone 18 Pro Max","u":[],"m":["18"]}
                ]
              ]
            ]
          },
          {
            n: "iOS 27 new features",
            c: 255,
            ex: ["iOS 27 Just Changed the iPhone Lock Screen… Are You Missing This?","NEW iOS 27 Liquid Glass Slider! Make Your iPhone Look AMAZING","How to Install iOS 27 on iPhone! Do This Before You Update!","This iOS 27 Setting Makes Liquid Glass Look INSANE! Checkout This!"]
          },
          {
            n: "Beta install and remove",
            c: 15,
            ex: ["How to Install iOS 27 on iPhone! Do This Before You Update!","iOS 26 Beta Not Showing Up on iPhone? Here’s the REAL FIX","iPhone Overheating After iOS 26 Beta? Here’s How to Fix It Fast!","Install iOS 26 on iPhone Now! Easy & Safe Tutorial"]
          },
          {
            n: "Downgrade iOS",
            c: 1,
            ex: ["How to Downgrade iPhone from iOS 26 to iOS 18 | Step-by-Step Guide"]
          }
        ]
      },
      {
        f: "Settings and Features",
        ph: 3,
        items: [
          {
            n: "Control Center",
            c: 6,
            ex: ["Fix Your iPhone Control Center NOW | Control Center Not Working After iOS 26 Update","How to Stop Giving Access to Control Panel on iPhone | Disable Control Center Access","How to Add Tap to Apple Cash on Control Center on iPhone","How to Customize the Control Panel on iOS 18 on iPhone | Change the Control Center on iOS 18"]
          },
          {
            n: "Action Button",
            c: 1,
            ex: ["Customize Your iPhone 15 Pro Max: Action Button Guide | Customize your Action button"]
          },
          {
            n: "Focus and notifications",
            c: 46,
            ex: ["Gmail Notifications Not Working on iPhone 18 Pro Max? Here's the Fix!","iPhone 18 Pro Notifications Coming Late? Fix It Now!","iPhone 18 Pro Focus Mode Not Blocking Notifications? You're Missing This Setting!","My Instagram Notifications Only Show Account Suggestions on iPhone? Fix It Fast!"],
            p: [
              [
                null,
                [
                  {"t":"Notifications not coming on iPhone 18 Pro Max","u":[],"m":["18"]},
                  {"t":"Can't read notifications on the Lock Screen on iPhone 18 Pro Max (previews hidden)","u":[],"m":["18"]}
                ]
              ]
            ]
          },
          {
            n: "Home Screen and widgets",
            c: 15,
            ex: ["iPhone 18 Pro: Unlock FULL-SIZE Widgets!","5 New iOS 27 Widgets You Should Try! Watch This!","Fix WhatsApp Notifications Not Showing on iPhone Home Screen","How to Add Your Own Photo to Photos Widget on iPhone | Personalize Your Home Screen"],
            p: [
              [
                null,
                [
                  {"t":"Make AI wallpapers on iPhone 18 Pro Max","u":[],"m":["18"]}
                ]
              ]
            ]
          },
          {
            n: "Siri AI and Apple Intelligence",
            c: 9,
            ex: ["Want to Use ChatGPT with Siri on Your iPhone 18 Pro? Watch This!","Siri Not Working on iPhone 18 Pro? Do This Now!","How to Activate 'Hey Siri' on iPhone 18 Pro Max (Don't Miss This!)","How to Use Siri Voice on TikTok Using iPhone | Add Siri Voiceover to Your TikTok Videos"],
            p: [
              [
                null,
                [
                  {"t":"Change Siri voice and speaking speed on iPhone 18 Pro Max","u":[],"m":["18"]}
                ]
              ]
            ]
          },
          {
            n: "Keyboard and typing",
            c: 8,
            ex: ["iPhone 18 Pro Keyboard Lag? Fix Delayed Typing NOW!","iPhone Keyboard Lag FIXED! iOS 2025 Update Causes Typing Delay","How to Add a Different Language to Keyboard on iPhone | Change Keyboard Language","How to Solve Keyboard Vibration Not Working on iPhone"],
            p: [
              [
                null,
                [
                  {"t":"Keyboard slow or lagging on iPhone 18 Pro Max","u":[],"m":["18"]}
                ]
              ]
            ]
          },
          {
            n: "Shortcuts and automations",
            c: 0,
            ex: [],
            p: [
              [
                null,
                [
                  {"t":"Create Shortcuts by just describing them on iPhone 18 Pro Max","u":[],"m":["18"]},
                  {"t":"Custom voice alert when battery reaches a set % on iPhone 18 Pro Max","u":[],"m":["18"]}
                ]
              ]
            ]
          }
        ]
      },
      {
        f: "Face ID and Security",
        ph: 3,
        items: [
          {
            n: "Face ID",
            c: 37,
            ex: ["How to Set Face ID on Messages App on iPhone 18 Pro Max!","How to Set Up Face ID on iPhone 18 Pro & Pro Max! Checkout This!","How to Reset Face ID on iPhone 18 Pro & Pro Max (Fix It Fast!)","How to Add a 2nd Face ID on iPhone 18 Pro & Pro Max!"],
            p: [
              [
                null,
                [
                  {"t":"Face ID stopped working after water damage on iPhone 18 Pro Max","u":[],"m":["18"]},
                  {"t":"Face ID not working after screen or front camera replacement on iPhone 18 Pro Max","u":[],"m":["18"]},
                  {"t":"Face ID not working for App Store downloads on iPhone 18 Pro Max","u":[],"m":["18"]},
                  {"t":"Face ID not working for Apple Pay on iPhone 18 Pro Max","u":[],"m":["18"]},
                  {"t":"Face ID not working in banking apps on iPhone 18 Pro Max","u":[],"m":["18"]},
                  {"t":"Face ID not working for locked apps on iPhone 18 Pro Max","u":[],"m":["18"]},
                  {"t":"Face ID not working for password AutoFill on iPhone 18 Pro Max","u":[],"m":["18"]},
                  {"t":"Face ID alternate appearance won't set up on iPhone 18 Pro Max","u":[],"m":["18"]}
                ]
              ]
            ]
          },
          {
            n: "Passcode and disabled iPhone",
            c: 12,
            ex: ["How to Turn OFF Passcode on iPhone 18 Pro & Pro Max! (Do This Now)","How to Set Up Lock Screen Passcode on iPhone | Secure Your iPhone with a Passcode","How to Turn Off Passcode on iPhone | Remove Lock Screen Passcode","How to Change Lock Screen Passcode on iPhone | Update Your iPhone Passcode"],
            p: [
              [
                null,
                [
                  {"t":"Forgot iPhone 18 Pro Max passcode, how to unlock","u":[],"m":["18"]},
                  {"t":"\"iPhone Unavailable\" or \"Security Lockout\" on iPhone 18 Pro Max","u":[],"m":["18"]}
                ]
              ]
            ]
          },
          {
            n: "Stolen Device Protection",
            c: 4,
            ex: ["Your iPhone 18 Pro Needs This Security Setting! Turn Stolen Device Protection Now!","How to Turn On/Off Stolen Device Protection on iPhone | Enable or Disable Activation Lock","How to Turn Off Stolen Device Protection to Reset Face ID | Can't Reset Face ID on iPhone","How to Use Another iPhone to Find Your Stolen iPhone | Step-by-Step Guide"],
            p: [
              [
                null,
                [
                  {"t":"Turn on Stolen Device Protection on iPhone 18 Pro Max","u":[],"m":["18"]}
                ]
              ]
            ]
          },
          {
            n: "Privacy settings",
            c: 9,
            ex: ["How to Hide WhatsApp Messages on Lock Screen iPhone | WhatsApp Notification Privacy iPhone","How to Hide a Specific Person from Viewing Your WhatsApp Story on iPhone | WhatsApp Privacy Settings","How to Stop Others from Adding You to WhatsApp Groups on iPhone | WhatsApp Privacy Settings","How to Turn On/Off Read Receipts on WhatsApp on iPhone | Blue Ticks Privacy Setting"],
            p: [
              [
                null,
                [
                  {"t":"App permissions not working on iPhone 18 Pro Max","u":[],"m":["18"]}
                ]
              ]
            ]
          }
        ]
      },
      {
        f: "Performance",
        ph: 3,
        items: [
          {
            n: "Overheating",
            c: 11,
            ex: ["iPhone Overheating After iOS 26 Beta? Here’s How to Fix It Fast!","How to Fix Overheating While Gaming or Video Recording After iOS 26 | iPhone Heating Problem Solved","How to Solve iPhone Overheating While Updating | iPhone overheating when updating","How to Fix Overheating Issue on iPhone After iOS 18 Update | Heating Problem on iPhone"],
            p: [
              [
                null,
                [
                  {"t":"iPhone 18 Pro Max overheating while gaming","u":[],"m":["18"]}
                ]
              ]
            ]
          },
          {
            n: "Lag and freezing",
            c: 3,
            ex: ["CapCut Freezing on iPhone? Here’s the Real Fix","How to Fix TikTok Crashing on iPhone | TikTok Keeps Closing or Freezing","How to Fix Camera Keep Crashing Issue on iPhone After iOS 18 Update | Fix Camera Freezing Problem"],
            p: [
              [
                null,
                [
                  {"t":"Apps crashing on iPhone 18 Pro Max","u":[],"m":["18"]},
                  {"t":"Apps slow to open on iPhone 18 Pro Max","u":[],"m":["18"]},
                  {"t":"Settings app freezing on iPhone 18 Pro Max (iOS 27)","u":[],"m":["18"]}
                ]
              ]
            ]
          },
          {
            n: "Restarts and boot loop",
            c: 0,
            ex: [],
            p: [
              [
                null,
                [
                  {"t":"iPhone 18 Pro Max stuck on Apple logo after restart","u":[],"m":["18"]},
                  {"t":"iPhone 18 Pro and Pro Max stuck on white screen","u":[],"m":["18"]},
                  {"t":"iPhone 18 Pro and Pro Max stuck on \"Setting Up\"","u":[],"m":["18"]},
                  {"t":"iPhone 18 Pro and Pro Max not turning on","u":[],"m":["18"]}
                ]
              ]
            ]
          },
          {
            n: "Reset and restore",
            c: 39,
            ex: ["How to Reset Face ID on iPhone 18 Pro & Pro Max (Fix It Fast!)","See Instagram Password on iPhone Without Resetting! Here's How!","How to Reset Netflix Profile History on iPhone | Clear Netflix Profile History on iPhone Fast","How to Recover Deleted Call History on iPhone | Restore All iPhone Call Logs"],
            p: [
              [
                null,
                [
                  {"t":"Reset iPhone 18 Pro Max: Reset All Settings, Network, Keyboard and Home Screen explained","u":[],"m":["18"]}
                ]
              ]
            ]
          }
        ]
      },
      {
        f: "Accessibility",
        ph: 3,
        items: [
          {
            n: "AssistiveTouch and Back Tap",
            c: 0,
            ex: []
          },
          {
            n: "Display and text size",
            c: 1,
            ex: ["How to Change Font Size on Safari Browser on iPhone | Adjust Text Size in Safari"],
            p: [
              [
                null,
                [
                  {"t":"Use Hover Text on iPhone 18 Pro Max","u":[],"m":["18"]}
                ]
              ]
            ]
          },
          {
            n: "Hearing and audio",
            c: 0,
            ex: []
          },
          {
            n: "Voice Control and VoiceOver",
            c: 3,
            ex: ["Control Your iPhone With Just Your Voice! iPhone Has a Hidden Voice Control Feature!","Can’t Add Voiceover in CapCut? Fix It on iPhone Now!","How to Use Siri Voice on TikTok Using iPhone | Add Siri Voiceover to Your TikTok Videos"]
          }
        ]
      },
      {
        f: "Hidden tricks",
        ph: 3,
        items: [
          {
            n: "Hidden settings",
            c: 18,
            ex: ["Is Your iPhone From the USA or Japan? Check This Hidden Code!","Hidden iPhone Setting to Make Text BIGGER & BOLDER! Watch This!","Control Your iPhone With Just Your Voice! iPhone Has a Hidden Voice Control Feature!","Use CapCut Mask Tool on iPhone Like a Pro! Unlock Hidden Editing Tricks!"],
            p: [
              [
                null,
                [
                  {"t":"Make iPhone 18 Pro Max ask callers why they're calling (Call Screening)","u":[],"m":["18"]}
                ]
              ]
            ]
          },
          {
            n: "Tips for new iPhone owners",
            c: 1,
            ex: ["How to Check iPhone Original or Refurbished or Fake (3 ways) | tips and tricks"],
            p: [
              [
                null,
                [
                  {"t":"Transfer all data from Google Pixel to iPhone 18 Pro Max","u":[],"m":["18"]},
                  {"t":"Transfer all data from Xiaomi or Redmi to iPhone 18 Pro Max","u":[],"m":["18"]},
                  {"t":"Transfer data from OnePlus, Vivo or Realme to iPhone 18 Pro Max","u":[],"m":["18"]},
                  {"t":"Move data from a new iPhone 18 Pro Max back to your old iPhone","u":[],"m":["18"]},
                  {"t":"Transfer messages from old iPhone to iPhone 18 Pro Max","u":[],"m":["18"]},
                  {"t":"Transfer photos and videos from old iPhone to iPhone 18 Pro Max","u":[],"m":["18"]}
                ]
              ]
            ]
          }
        ]
      },
      {
        f: "AirTag (hardware)",
        ph: 3,
        items: [
          {
            n: "AirTag battery",
            c: 0,
            ex: []
          },
          {
            n: "AirTag sound and pairing",
            c: 0,
            ex: []
          }
        ]
      }
    ],
    note: "Researched so far: Battery and Charging. Other folders show – until researched."
  },
  {
    d: "iPad",
    folders: [
      {
        f: "Battery and Charging",
        ph: 1,
        items: [
          {
            n: "Battery drain",
            c: 0,
            ex: []
          },
          {
            n: "Not charging",
            c: 0,
            ex: []
          },
          {
            n: "Battery health",
            c: 0,
            ex: []
          }
        ]
      },
      {
        f: "Display",
        ph: 1,
        items: [
          {
            n: "Touch and screen",
            c: 0,
            ex: []
          },
          {
            n: "Brightness and color",
            c: 0,
            ex: []
          }
        ]
      },
      {
        f: "Apple Pencil",
        ph: 1,
        items: [
          {
            n: "Pairing and charging",
            c: 0,
            ex: []
          },
          {
            n: "Not writing or lag",
            c: 0,
            ex: []
          },
          {
            n: "Apple Pencil features",
            c: 0,
            ex: []
          }
        ]
      },
      {
        f: "Keyboard and Trackpad",
        ph: 2,
        items: [
          {
            n: "Magic Keyboard",
            c: 0,
            ex: []
          },
          {
            n: "Trackpad and mouse",
            c: 0,
            ex: []
          }
        ]
      },
      {
        f: "Multitasking and windows",
        ph: 2,
        items: [
          {
            n: "Stage Manager and windows",
            c: 0,
            ex: []
          },
          {
            n: "Split View and Slide Over",
            c: 0,
            ex: []
          }
        ]
      },
      {
        f: "Connectivity",
        ph: 2,
        items: [
          {
            n: "Wi-Fi",
            c: 0,
            ex: []
          },
          {
            n: "Bluetooth",
            c: 0,
            ex: []
          },
          {
            n: "Cellular and eSIM",
            c: 0,
            ex: []
          },
          {
            n: "External display",
            c: 0,
            ex: []
          }
        ]
      },
      {
        f: "Storage",
        ph: 2,
        items: [
          {
            n: "Storage full",
            c: 0,
            ex: []
          },
          {
            n: "Files and USB drives",
            c: 0,
            ex: []
          }
        ]
      },
      {
        f: "Updates (iPadOS)",
        ph: 3,
        items: [
          {
            n: "Update problems",
            c: 1,
            ex: ["How to Fix iOS 17 Stuck on Preparing Update on iPhone & iPad | iOS 17 Stuck at papering issues"]
          },
          {
            n: "iPadOS 27 features",
            c: 0,
            ex: []
          }
        ]
      },
      {
        f: "Sound and Camera",
        ph: 3,
        items: [
          {
            n: "Speaker and mic",
            c: 0,
            ex: []
          },
          {
            n: "Camera and Center Stage",
            c: 0,
            ex: []
          }
        ]
      },
      {
        f: "Performance",
        ph: 3,
        items: [
          {
            n: "Lag and crashes",
            c: 0,
            ex: []
          },
          {
            n: "Overheating",
            c: 0,
            ex: []
          },
          {
            n: "Reset and restore",
            c: 0,
            ex: []
          }
        ]
      },
      {
        f: "Settings and Features",
        ph: 3,
        items: [
          {
            n: "Home Screen and widgets",
            c: 0,
            ex: []
          },
          {
            n: "Siri AI on iPad",
            c: 0,
            ex: []
          }
        ]
      },
      {
        f: "Face ID, Touch ID and Security",
        ph: 3,
        items: [
          {
            n: "Face ID and Touch ID",
            c: 0,
            ex: []
          },
          {
            n: "Passcode and disabled iPad",
            c: 0,
            ex: []
          }
        ]
      },
      {
        f: "Hidden tricks",
        ph: 3,
        items: [
          {
            n: "Hidden settings",
            c: 0,
            ex: []
          }
        ]
      }
    ]
  },
  {
    d: "Apple Watch",
    folders: [
      {
        f: "Battery and Charging",
        ph: 1,
        items: [
          {
            n: "Battery drain",
            c: 7,
            ex: ["I FIXED Apple Watch Charging Slow After 80% | Battery Stuck While Charging?","Is Your Apple Watch Battery Draining Fast? Here’s How to Check Cycle Count","Apple Watch Stuck on Battery Cycle Count | Fix Battery Cycle Info Not Updating on Apple Watch","How to Fix Battery Health Dropping on Apple Watch | Improve Apple Watch Battery Life"]
          },
          {
            n: "Not charging",
            c: 5,
            ex: ["I FIXED Apple Watch Charging Slow After 80% | Battery Stuck While Charging?","Apple Watch Stuck on Snake Charging Logo | Fix Apple Watch Charging Screen Freeze","How to Fast Charge Your Apple Watch | Quick Charging Tips for Faster Power-Up","How to Fix Apple Watch Not Charging at All | Troubleshoot Charging Issues"]
          },
          {
            n: "Battery health",
            c: 7,
            ex: ["I FIXED Apple Watch Charging Slow After 80% | Battery Stuck While Charging?","Is Your Apple Watch Battery Draining Fast? Here’s How to Check Cycle Count","Apple Watch Stuck on Battery Cycle Count | Fix Battery Cycle Info Not Updating on Apple Watch","How to Fix Battery Health Dropping on Apple Watch | Improve Apple Watch Battery Life"]
          }
        ]
      },
      {
        f: "Pairing and setup",
        ph: 1,
        items: [
          {
            n: "Pair and unpair",
            c: 9,
            ex: ["I Disconnected my Apple Watch from my old iPhone and paired with my new iPhone","Can’t Unpair Your Apple Watch? Do This to Fix the Error FAST","Unable to Pair Apple Watch with Old iPhone – Here's the Fix","Your Apple Watch Could Not Pair with iPhone? Do This Now"]
          },
          {
            n: "Set up for a family member",
            c: 0,
            ex: []
          }
        ]
      },
      {
        f: "Notifications",
        ph: 1,
        items: [
          {
            n: "Notifications not working",
            c: 6,
            ex: ["Notifications Show but No Sound on Apple Watch? Here’s How to Fix","How to Fix WhatsApp Notifications Not Coming on Apple Watch | WhatsApp Alert Issue Solution","How to Receive Notifications Both on Apple Watch and iPhone | Apple Watch Notification Sync Fix","How to Receive Notifications Only on Apple Watch But Not on iPhone"]
          },
          {
            n: "Calls and messages on Watch",
            c: 9,
            ex: ["What If You Could Make Calls from Your Apple Watch WITHOUT iPhone?","Apple Watch Not Getting iPhone Messages? Do This First","How to Stop Calls and Texts on Your Apple Watch Immediately | Manage Calls & Messages on Apple Watch","How to Use WhatsApp on Apple Watch | Send and Read Messages Easily"]
          }
        ]
      },
      {
        f: "Health and Fitness",
        ph: 2,
        items: [
          {
            n: "Heart rate and ECG",
            c: 2,
            ex: ["Don't Miss This SIMPLE Trick to Track Heart Rate on Apple Watch","The #1 Mistake You're Making When Measuring Breathing Rate on Apple Watch | Check Respiratory Rate"]
          },
          {
            n: "Sleep and blood pressure",
            c: 2,
            ex: ["STOP Making This MISTAKE with Blood Oxygen on Apple Watch","How to Use Sleep Mode on Apple Watch | Enable & Customize Sleep Tracking Easily"]
          },
          {
            n: "Activity rings",
            c: 1,
            ex: ["How to Use Fitness & Activity App on Apple Watch | Track Workouts & Stay Active Easily"],
            p: [
              [
                null,
                [
                  {"t":"Set up Health and Fitness on Apple Watch with iPhone 18 Pro Max","u":[]},
                  {"t":"Apple Health not syncing between Apple Watch and iPhone 18 Pro Max","u":[]}
                ]
              ]
            ]
          }
        ]
      },
      {
        f: "Workouts",
        ph: 2,
        items: [
          {
            n: "Workout tracking",
            c: 2,
            ex: ["How to Use Fitness & Activity App on Apple Watch | Track Workouts & Stay Active Easily","How to Use Fitness Apps on iPhone Without an Apple Watch | Track Workouts Without Apple Watch"]
          },
          {
            n: "GPS and route",
            c: 0,
            ex: []
          }
        ]
      },
      {
        f: "Display and Watch faces",
        ph: 2,
        items: [
          {
            n: "Watch faces",
            c: 0,
            ex: []
          },
          {
            n: "Always On and brightness",
            c: 2,
            ex: ["How to Increase Apple Watch Brightness | Boost Display Visibility on watchOS","How to Increase Maximum Brightness on Apple Watch | Make Screen Brighter Easily"]
          }
        ]
      },
      {
        f: "Connectivity",
        ph: 2,
        items: [
          {
            n: "Wi-Fi and cellular",
            c: 3,
            ex: ["How to Fix Wi-Fi Connected But No Internet on Apple Watch | No Internet Access on watchOS","How to Fix Apple Watch Wi-Fi Grayed Out Issue | Solve WiFi Not Turning On Problem on Apple Watch","How to Fix Wi-Fi Not Connecting to Apple ID on Apple Watch | Solve Wi-Fi Connection Issue"]
          },
          {
            n: "Bluetooth and iPhone link",
            c: 2,
            ex: ["How to Fix Bluetooth Greyed Out on Apple Watch | Apple Watch Bluetooth Not Turning On","How to Fix Bluetooth Not Working on Apple Watch | Apple Watch Bluetooth Issue"]
          }
        ]
      },
      {
        f: "Updates (watchOS)",
        ph: 3,
        items: [
          {
            n: "Update stuck or failed",
            c: 9,
            ex: ["3 Simple Tricks to Get Your Apple Watch UPDATE Unstuck FAST","How to Fix Unable to Verify Update Issue on Apple Watch | Apple Watch Update Problem Solved","How to Update Your Apple Watch from iPhone | Apple Watch Software Update Guide","How to Fix Apps Not Updating on Apple Watch | Apple Watch App Update Problem Solved"]
          },
          {
            n: "watchOS 27 features",
            c: 9,
            ex: ["Fix Software Update Failed Issues on Apple Watch | Solve WatchOS Update Problem Easily","How to Fix Can't Install Apps on Apple Watch | App Installation Problem watchOS Solution","How to Fix Wi-Fi Connected But No Internet on Apple Watch | No Internet Access on watchOS","How to Fix Cannot Connect to App Store on Apple Watch | App Store Not Working watchOS Solution"]
          }
        ]
      },
      {
        f: "Passcode and Security",
        ph: 3,
        items: [
          {
            n: "Passcode and unlock",
            c: 9,
            ex: ["Unlock Full Notification View on Your Apple Watch | No More Cut-Offs","How to Add Screen Lock on Apple Watch | Set Passcode on Apple Watch","How to Unlock Apple Watch with Face ID | Easy Unlock with iPhone Face ID","How to Fix Wrong Password Problem on Apple Watch | Apple Watch Unlock Issue Solved"]
          },
          {
            n: "Activation Lock on Watch",
            c: 2,
            ex: ["How to Add Screen Lock on Apple Watch | Set Passcode on Apple Watch","How to Solve Wrong Passcode Try Again Issue on Apple Watch | Fix Apple Watch Locked Out"]
          }
        ]
      },
      {
        f: "Performance",
        ph: 3,
        items: [
          {
            n: "Lag and restarts",
            c: 0,
            ex: []
          },
          {
            n: "Reset Apple Watch",
            c: 1,
            ex: ["How to Reset Apple Watch Without Password | bypass apple watch passcode"]
          }
        ]
      },
      {
        f: "Hidden tricks",
        ph: 3,
        items: [
          {
            n: "Hidden settings",
            c: 0,
            ex: []
          }
        ]
      }
    ]
  },
  {
    d: "Mac",
    folders: [
      {
        f: "Battery and Charging (MacBook)",
        ph: 1,
        items: [
          {
            n: "Battery drain",
            c: 1,
            ex: ["MacBook Battery Draining Fast After macOS 27? Fix It Now!"]
          },
          {
            n: "Not charging",
            c: 0,
            ex: []
          },
          {
            n: "Battery health",
            c: 1,
            ex: ["MacBook Battery Draining Fast After macOS 27? Fix It Now!"],
            p: [
              [
                null,
                [
                  {"t":"Macbook Air M4- How to Charge Properly","u":[],"m":["MBA4"]}
                ]
              ]
            ]
          }
        ]
      },
      {
        f: "Display and external monitors",
        ph: 1,
        items: [
          {
            n: "External display",
            c: 1,
            ex: ["Mac Mini Keeps Sleeping When the Display Is Off? Here's the Fix!"]
          },
          {
            n: "Brightness and color",
            c: 1,
            ex: ["Mac Screen Looks Washed Out? FIX Faded Colors on Mac Mini!"]
          },
          {
            n: "Built-in screen",
            c: 0,
            ex: [],
            p: [
              [
                null,
                [
                  {"t":"MacBook Air M4 Screen Flickering ?- Fix","u":[],"m":["MBA4"]},
                  {"t":"How to Get More Screen Space on MacBook Air M4","u":[],"m":["MBA4"]}
                ]
              ]
            ]
          }
        ]
      },
      {
        f: "Keyboard, Trackpad and Mouse",
        ph: 1,
        items: [
          {
            n: "Keyboard",
            c: 0,
            ex: [],
            p: [
              [
                null,
                [
                  {"t":"Macbook Air M4-Fix Keyboard Not Working","u":[],"m":["MBA4"]}
                ]
              ]
            ]
          },
          {
            n: "Trackpad",
            c: 0,
            ex: [],
            p: [
              [
                null,
                [
                  {"t":"Macbook Air M4-Double Tap touchpad Not working -Fixrd","u":[],"m":["MBA4"]},
                  {"t":"How to Change Trackpad Speed on MacBook Air M4","u":[],"m":["MBA4"]},
                  {"t":"How to Enable Right Click on MacBook Air M4","u":[],"m":["MBA4"]}
                ]
              ]
            ]
          },
          {
            n: "Mouse",
            c: 0,
            ex: []
          }
        ]
      },
      {
        f: "Sound",
        ph: 2,
        items: [
          {
            n: "Speakers",
            c: 0,
            ex: [],
            p: [
              [
                null,
                [
                  {"t":"Macbook Air M4-How to Fix Sound Not Working on Mac","u":[],"m":["MBA4"]}
                ]
              ]
            ]
          },
          {
            n: "Microphone",
            c: 0,
            ex: [],
            p: [
              [
                null,
                [
                  {"t":"How to Enable Voice Isolation on MacBook Air M4","u":[],"m":["MBA4"]}
                ]
              ]
            ]
          }
        ]
      },
      {
        f: "Wi-Fi and Bluetooth",
        ph: 2,
        items: [
          {
            n: "Wi-Fi",
            c: 23,
            ex: ["Is Your Mac mini M4 Wi-Fi Broken? Here's How to Fix It!","How to Hide Bluetooth or Wi-Fi Icon from Menu Bar on Mac Mini (M4, M2 & M1)","The Fastest Way to Change Your Wi-Fi Password on Mac Mini M4, M2 & M1","How To Fix W-Fi Icon Missing in The Menu Bar on Mac Mini M4,M2, & M1 | Get Wi-Fi Icon Back on Mac"],
            p: [
              [
                null,
                [
                  {"t":"Macbook Air M4- How to Fix Wi-Fi Network  Issues on mac! [Troubleshoot]","u":[],"m":["MBA4"]}
                ]
              ]
            ]
          },
          {
            n: "Bluetooth",
            c: 11,
            ex: ["Bluetooth Not Working on Mac Mini? Here's the Real Fix!","Bluetooth Connected But No Sound on Mac mini M4, M2 or M1? Fix It Fast!","Mac Mini Bluetooth Not Working? Watch This First!","How to Rename Bluetooth Device on Mac Mini M4, M2 & M1 (Latest macOS)"],
            p: [
              [
                null,
                [
                  {"t":"Airpods Pro Not Connecting to macBook Air M4- Fix","u":[],"m":["MBA4"]},
                  {"t":"How to Fix Bluetooth Not Working on MacBook Air M4- Quick Fix","u":[],"m":["MBA4"]},
                  {"t":"Macbook Air M4- How to Connect Apple Airpods","u":[],"m":["MBA4"]}
                ]
              ]
            ]
          }
        ]
      },
      {
        f: "Storage",
        ph: 2,
        items: [
          {
            n: "Storage full",
            c: 1,
            ex: ["Mac Mini Storage Full Even After Deleting Files? Do This!"]
          },
          {
            n: "System Data",
            c: 0,
            ex: []
          }
        ]
      },
      {
        f: "Updates (macOS)",
        ph: 2,
        items: [
          {
            n: "Update stuck or failed",
            c: 10,
            ex: ["MacBook Screen Stuck on Spinning Wheel After macOS 27 Update? Fix Frozen and Unresponsive Screen","Just Updated to macOS 27? Change These 5 Settings NOW!","Mac Mini M4, M3, M2 or M1 Not Turning On After Update? Fix It in Minutes!","How to Install macOS Updates on Mac Mini (Easy Step-by-Step Guide)"]
          },
          {
            n: "macOS 27 Golden Gate features",
            c: 16,
            ex: ["Still Using the Default Liquid Glass on macOS 27? Turn It OFF NOW!","MacBook Screen Stuck on Spinning Wheel After macOS 27 Update? Fix Frozen and Unresponsive Screen","MacBook Battery Draining Fast After macOS 27? Fix It Now!","Wanna Add Photo Widgets to Your Mac Desktop in macOS 27? Do This!"]
          }
        ]
      },
      {
        f: "Performance and heat",
        ph: 3,
        items: [
          {
            n: "Slow Mac",
            c: 5,
            ex: ["Mac mini M4 Running Slow? Do THIS to Speed It Up!","Mac Mini (M4, M2, or M1) Wi-Fi Slow After An Update? Here's the Fix!","How to Turn On or Off Low Data Mode on Mac Mini M4, M2 & M1 | Fix Slow Internet & Save Data","Fix Slow Wi-Fi on Mac mini M4, M2 & M1! Speed Up Internet Fast"],
            p: [
              [
                null,
                [
                  {"t":"How to Force Restart Macbook Air M4[Frozen Screen Fix]","u":[],"m":["MBA4"]},
                  {"t":"How to Clean and Speed Up Your MacBook Air M4","u":[],"m":["MBA4"]}
                ]
              ]
            ]
          },
          {
            n: "Overheating and fans",
            c: 1,
            ex: ["Mac mini M4 Overheating? Fix the Loud Fan & High Temps NOW!"],
            p: [
              [
                null,
                [
                  {"t":"Macbooks Air M4- Overheating here's the Fix","u":[],"m":["MBA4"]}
                ]
              ]
            ]
          },
          {
            n: "Apps crashing",
            c: 0,
            ex: []
          }
        ]
      },
      {
        f: "Startup and login",
        ph: 3,
        items: [
          {
            n: "Won't turn on or boot",
            c: 1,
            ex: ["How to Turn On or Off Low Data Mode on Mac Mini M4, M2 & M1 | Fix Slow Internet & Save Data"],
            p: [
              [
                null,
                [
                  {"t":"Macbook Air M4 Stuck on Apple Logo or progress Bar [Fixed]","u":[],"m":["MBA4"]},
                  {"t":"Macbook Air M4 stuck in black screen -Fix","u":[],"m":["MBA4"]},
                  {"t":"Macbook Air M4: How to Open Recovery Mode","u":[],"m":["MBA4"]},
                  {"t":"Macbook Air M4 Stuck in Recovery Mode- How to Exit","u":[],"m":["MBA4"]},
                  {"t":"How to Turn off Apple Macbook Air M4[Shutdown]","u":[],"m":["MBA4"]}
                ]
              ]
            ]
          },
          {
            n: "Login problems",
            c: 1,
            ex: ["How to Change Apple ID 2FA Number on Mac Mini | Fix Apple ID Login & Verification Issues"],
            p: [
              [
                null,
                [
                  {"t":"Macbook Air M4 not Accepting Password - Reset Login Password","u":[],"m":["MBA4"]}
                ]
              ]
            ]
          },
          {
            n: "User accounts and Touch ID",
            c: 0,
            ex: [],
            p: [
              [
                null,
                [
                  {"t":"How to Set Up Touch Id on Macbook Air M4","u":[],"m":["MBA4"]},
                  {"t":"How to Disable Password Authentication on MacBook Air M4","u":[],"m":["MBA4"]},
                  {"t":"How to Create a New User Account on Macbook Air M4","u":[],"m":["MBA4"]},
                  {"t":"Macbook Air M4- How to Delete User Account","u":[],"m":["MBA4"]}
                ]
              ]
            ]
          }
        ]
      },
      {
        f: "Finder and files",
        ph: 3,
        items: [
          {
            n: "Finder",
            c: 0,
            ex: []
          },
          {
            n: "Files and folders",
            c: 2,
            ex: ["Mac Mini Storage Full Even After Deleting Files? Do This!","How to Transfer DJI Osmo Files to Mac Mini or MacBook | Easy Osmo Pocket & Pocket 3,2,1 Guide"],
            p: [
              [
                null,
                [
                  {"t":"Macbook Air M4-How to Transfer Photos & Videos to External Drives[SSD, PenDrive, ]","u":[],"m":["MBA4"]},
                  {"t":"How to Foramat External Drive on Macbook Air M4","u":[],"m":["MBA4"]},
                  {"t":"How to Change Folder Icons on MacBook Air M4","u":[],"m":["MBA4"]}
                ]
              ]
            ]
          }
        ]
      },
      {
        f: "Continuity",
        ph: 3,
        items: [
          {
            n: "iPhone Mirroring",
            c: 1,
            ex: ["How to Fix MacBook Screen Mirroring to Google TV |MacBook Not Casting to Google TV?"],
            p: [
              [
                null,
                [
                  {"t":"How to Use iPhone Mirroring on MacBook Air M4","u":[],"m":["MBA4"]},
                  {"t":"How to Get iPhone Notifications on MacBook Air M4","u":[],"m":["MBA4"]}
                ]
              ]
            ]
          },
          {
            n: "AirDrop and Handoff",
            c: 1,
            ex: ["How to Enable Handoff on Mac Mini M4, M2 & M1 (Connect Mac to iPhone & iPad!)"]
          },
          {
            n: "Universal Clipboard",
            c: 0,
            ex: []
          }
        ]
      },
      {
        f: "Settings and Features",
        ph: 3,
        items: [
          {
            n: "Desktop and Dock",
            c: 2,
            ex: ["Wanna Add Photo Widgets to Your Mac Desktop in macOS 27? Do This!","These Mac Widgets Setting Will Change Your Desktop! Watch This!"],
            p: [
              [
                null,
                [
                  {"t":"Macbook Air M4-How to Add Clock Widget on mac Desktop","u":[],"m":["MBA4"]},
                  {"t":"Macbook Air M4- How to Add or Remove Menu Bar items on Mac","u":[],"m":["MBA4"]},
                  {"t":"How to Auto-Hide the Dock on MacBook Air M4","u":[],"m":["MBA4"]},
                  {"t":"How to Get Amazing Apple Wallpapers on MacBook Air M4","u":[],"m":["MBA4"]},
                  {"t":"How to Change Accent Color on MacBook Air M4","u":[],"m":["MBA4"]},
                  {"t":"How to Customize the Menu Bar on MacBook Air M4","u":[],"m":["MBA4"]},
                  {"t":"How to Add Widgets to Your MacBook Air M4 Desktop","u":[],"m":["MBA4"]},
                  {"t":"How to Organize Your MacBook Air M4 Desktop with Stacks","u":[],"m":["MBA4"]}
                ]
              ]
            ]
          },
          {
            n: "Mission Control and Spaces",
            c: 1,
            ex: ["Most Mac mini M4 Users Don’t Know This Control Center Trick!"],
            p: [
              [
                null,
                [
                  {"t":"How to Snap Windows on MacBook Air M4","u":[],"m":["MBA4"]},
                  {"t":"How to Remove Window Gaps When Tiling on MacBook Air M4","u":[],"m":["MBA4"]},
                  {"t":"How to Set Up Hot Corners on MacBook Air M4","u":[],"m":["MBA4"]},
                  {"t":"How to Enable App Exposé on MacBook Air M4","u":[],"m":["MBA4"]}
                ]
              ]
            ]
          },
          {
            n: "Siri AI on Mac",
            c: 0,
            ex: [],
            p: [
              [
                null,
                [
                  {"t":"How to enable 'Hey siri' on Macbook Air M4","u":[],"m":["MBA4"]},
                  {"t":"Fix-Siri not Working on Macbook Air M4","u":[],"m":["MBA4"]}
                ]
              ]
            ]
          },
          {
            n: "Voice Dictation and Accessibility",
            c: 0,
            ex: [],
            p: [
              [
                null,
                [
                  {"t":"How to Use Voice Dictation on MacBook Air M4 [Speech to Text]","u":[],"m":["MBA4"]},
                  {"t":"Voice Dictaton Not Working on Macbook Air M4- Fixed","u":[],"m":["MBA4"]},
                  {"t":"Macbook Air M4- How to turn Off Voiceover","u":[],"m":["MBA4"]}
                ]
              ]
            ]
          },
          {
            n: "Date, Time and System",
            c: 0,
            ex: [],
            p: [
              [
                null,
                [
                  {"t":"Macbook Air M4 -How to change Date and Time on MacOS","u":[],"m":["MBA4"]}
                ]
              ]
            ]
          }
        ]
      },
      {
        f: "Mac mini and iMac",
        ph: 3,
        items: [
          {
            n: "Mac mini",
            c: 96,
            ex: ["Mac mini M4 Firewall Blocking You? Turn It Off Like This!","How to Set a Password on Mac mini M4 — Do This Before You Regret It!","Mac mini M4 Going to Sleep Too Fast? Change This Setting!","Mac mini M4 Has Hidden Resolution Options — Here’s How to Unlock Them!"]
          },
          {
            n: "iMac",
            c: 0,
            ex: []
          }
        ]
      },
      {
        f: "Apps and Software",
        ph: 2,
        items: [
          {
            n: "Install, close and uninstall apps",
            c: 0,
            ex: [],
            p: [
              [
                null,
                [
                  {"t":"Macbook Air M4- How to Install Apps on Mac","u":[],"m":["MBA4"]},
                  {"t":"How to Install YouTube on Macbook Air M4","u":[],"m":["MBA4"]},
                  {"t":"Macbook Air M4- How to Close Apps","u":[],"m":["MBA4"]},
                  {"t":"How to Uninstall Apps Permanently on Macbook Air M4","u":[],"m":["MBA4"]}
                ]
              ]
            ]
          }
        ]
      },
      {
        f: "Camera and FaceTime",
        ph: 3,
        items: [
          {
            n: "Camera settings and effects",
            c: 0,
            ex: [],
            p: [
              [
                null,
                [
                  {"t":"Change These Camera Settings on Your MacBook Air M4","u":[],"m":["MBA4"]},
                  {"t":"How to Change Your Camera Background on MacBook Air M4","u":[],"m":["MBA4"]}
                ]
              ]
            ]
          }
        ]
      },
      {
        f: "Hidden tricks",
        ph: 3,
        items: [
          {
            n: "Hidden settings and shortcuts",
            c: 2,
            ex: ["Mac mini M4 Has Hidden Resolution Options — Here’s How to Unlock Them!","This Hidden Mac Mini Feature Makes Zooming Easy! Watch This!"]
          }
        ]
      }
    ]
  },
  {
    d: "AirPods",
    folders: [
      {
        f: "Connection and pairing",
        ph: 1,
        items: [
          {
            n: "Won't connect",
            c: 9,
            ex: ["AirPods Disconnecting Repeatedly on MacBook | Fix AirPods Not Staying Connected on macOS","AirPods Connection Keeps Dropping or Failing? Do This","Don't Make These 3 HUGE Mistakes with Your AirPods Connection","How to Set Up AirPods on Android | Connect Any AirPods to Android Phone"]
          },
          {
            n: "Switching between devices",
            c: 0,
            ex: []
          }
        ]
      },
      {
        f: "Sound and noise control",
        ph: 1,
        items: [
          {
            n: "Sound problems",
            c: 4,
            ex: ["AirPods High Pitched Noise FIXED! Best Sound Solution","Fix Spiritual Audio Not Working on AirPods | No Sound in Meditation or Healing Tracks","How to Fix Right AirPod Not Working | How to Solve Right AirPod Not Connecting or No Sound","AirPods Connected But No Sound | Fix AirPods No Audio Issue on iPhone & Apple Watch"]
          },
          {
            n: "Noise cancellation and Transparency",
            c: 1,
            ex: ["AirPods High Pitched Noise FIXED! Best Sound Solution"]
          }
        ]
      },
      {
        f: "Battery and case",
        ph: 1,
        items: [
          {
            n: "Battery drain",
            c: 3,
            ex: ["Check Your AirPods Battery Easily with These SIMPLE Tricks","What If You Could Check AirPods Battery Life on Android in SECONDS?","2 Minute Fix for AirPods Battery Pop-Up Not Working on iPhone"]
          },
          {
            n: "Case not charging",
            c: 4,
            ex: ["Why Is My Airpod Case NOT Charging Even When Plugged In?","Perfect Watt for AirPods Charging | Best Charger Watt for AirPods & AirPods Pro","Left AirPod Not Charging | How to Fix Left AirPod Charging Issue Easily","Fix Right AirPod Not Charging Issue | How to Solve AirPod Charging Problem Easily"]
          }
        ]
      },
      {
        f: "Microphone and calls",
        ph: 2,
        items: [
          {
            n: "Mic not working",
            c: 0,
            ex: []
          },
          {
            n: "Call quality",
            c: 2,
            ex: ["Why Do AirPods Fail on iPhone Calls Every Time?","How to Answer, Reject, and Hang Up Calls Using Your AirPods"]
          }
        ]
      },
      {
        f: "Controls and gestures",
        ph: 2,
        items: [
          {
            n: "Controls",
            c: 0,
            ex: []
          },
          {
            n: "Head gestures",
            c: 2,
            ex: ["How to Use Gesture to Navigate Music on AirPods | Control Music with AirPods Gestures","Head Gesture Feature Not Working on AirPods | Fix AirPods Head Movements Not Responding"]
          }
        ]
      },
      {
        f: "Health and hearing",
        ph: 2,
        items: [
          {
            n: "Hearing aid and test",
            c: 0,
            ex: []
          },
          {
            n: "Heart rate",
            c: 0,
            ex: []
          }
        ]
      },
      {
        f: "Firmware updates",
        ph: 2,
        items: [
          {
            n: "Update AirPods firmware",
            c: 1,
            ex: ["How to Update AirPods Firmware | Step-by-Step AirPods Firmware Update Guide"]
          }
        ]
      },
      {
        f: "Hidden tricks",
        ph: 3,
        items: [
          {
            n: "Hidden settings",
            c: 1,
            ex: ["Airpod Nose Cracking The Hidden DANGER You Need to Know"]
          }
        ]
      }
    ]
  },
  {
    d: "Apple TV",
    folders: [
      {
        f: "Setup",
        ph: 1,
        items: [
          {
            n: "Set up Apple TV",
            c: 0,
            ex: []
          },
          {
            n: "Account and profiles",
            c: 0,
            ex: []
          }
        ]
      },
      {
        f: "Siri Remote",
        ph: 1,
        items: [
          {
            n: "Remote not working",
            c: 0,
            ex: []
          },
          {
            n: "Remote settings",
            c: 0,
            ex: []
          }
        ]
      },
      {
        f: "Picture and sound",
        ph: 1,
        items: [
          {
            n: "Picture",
            c: 0,
            ex: []
          },
          {
            n: "Sound",
            c: 0,
            ex: []
          }
        ]
      },
      {
        f: "Connectivity",
        ph: 2,
        items: [
          {
            n: "Wi-Fi and Ethernet",
            c: 0,
            ex: []
          },
          {
            n: "Bluetooth devices",
            c: 0,
            ex: []
          }
        ]
      },
      {
        f: "AirPlay and mirroring",
        ph: 2,
        items: [
          {
            n: "AirPlay",
            c: 0,
            ex: []
          },
          {
            n: "Screen mirroring",
            c: 0,
            ex: []
          }
        ]
      },
      {
        f: "Updates (tvOS)",
        ph: 2,
        items: [
          {
            n: "Update problems",
            c: 0,
            ex: []
          }
        ]
      },
      {
        f: "Performance",
        ph: 2,
        items: [
          {
            n: "Lag and freezing",
            c: 0,
            ex: []
          },
          {
            n: "Reset Apple TV",
            c: 0,
            ex: []
          }
        ]
      },
      {
        f: "Home hub",
        ph: 3,
        items: [
          {
            n: "Home hub",
            c: 0,
            ex: []
          }
        ]
      }
    ]
  },
  {
    d: "HomePod",
    folders: [
      {
        f: "Setup",
        ph: 1,
        items: [
          {
            n: "Set up HomePod",
            c: 0,
            ex: []
          }
        ]
      },
      {
        f: "Wi-Fi and connection",
        ph: 1,
        items: [
          {
            n: "Wi-Fi problems",
            c: 0,
            ex: []
          }
        ]
      },
      {
        f: "Siri and voice",
        ph: 1,
        items: [
          {
            n: "Siri on HomePod",
            c: 0,
            ex: []
          }
        ]
      },
      {
        f: "Sound and stereo pair",
        ph: 2,
        items: [
          {
            n: "Sound",
            c: 0,
            ex: []
          },
          {
            n: "Stereo pair and TV audio",
            c: 0,
            ex: []
          }
        ]
      },
      {
        f: "Home hub and Intercom",
        ph: 2,
        items: [
          {
            n: "Home hub",
            c: 0,
            ex: []
          },
          {
            n: "Intercom",
            c: 0,
            ex: []
          }
        ]
      },
      {
        f: "Updates and reset",
        ph: 2,
        items: [
          {
            n: "Update and reset",
            c: 0,
            ex: []
          }
        ]
      }
    ]
  },
  {
    d: "Vision Pro",
    folders: [
      {
        f: "Setup and fit",
        ph: 1,
        items: [
          {
            n: "Setup",
            c: 0,
            ex: []
          },
          {
            n: "Fit and comfort",
            c: 0,
            ex: []
          }
        ]
      },
      {
        f: "Eyes and hands",
        ph: 1,
        items: [
          {
            n: "Eye tracking",
            c: 0,
            ex: []
          },
          {
            n: "Hand gestures",
            c: 0,
            ex: []
          }
        ]
      },
      {
        f: "Display",
        ph: 1,
        items: [
          {
            n: "Display and comfort",
            c: 0,
            ex: []
          }
        ]
      },
      {
        f: "Persona and FaceTime",
        ph: 2,
        items: [
          {
            n: "Persona",
            c: 0,
            ex: []
          }
        ]
      },
      {
        f: "Mac Virtual Display",
        ph: 2,
        items: [
          {
            n: "Mac Virtual Display",
            c: 0,
            ex: []
          }
        ]
      },
      {
        f: "Battery",
        ph: 2,
        items: [
          {
            n: "Battery",
            c: 0,
            ex: []
          }
        ]
      },
      {
        f: "Updates (visionOS)",
        ph: 2,
        items: [
          {
            n: "Update problems",
            c: 0,
            ex: []
          }
        ]
      }
    ]
  },
  {
    d: "Trending",
    note: "Updated 7 Dec 2026. Only hot trends that fit Joy Studio Plus (Apple devices). Dead trends get removed.",
    folders: [
      {
        f: "Trending now",
        ph: 1,
        items: [
          {
            n: "iPhone 18 Pro Max",
            ic: "phone",
            heat: 5,
            since: "18 Sep, still growing",
            today: true,
            dev: "iPhone 18 Pro and Pro Max",
            why: "About 1M US searches a month for the phone. Earpiece crackle and camera ring wear are still not fixed, AT&T units are being replaced, and Christmas buyers are searching how-tos now.",
            c: 45,
            ex: ["Picture in Picture Not Working on iPhone 18 Pro? FIX It Now!","Netflix Screen Mirroring Not Working on iPhone 18 Pro? Here's Why!","Netflix Not Working But Internet Is Fine on Your 18 Pro? Try These iPhone Fixes!","WhatsApp Calls Not Ringing on iPhone 18 Pro Max? Fix This NOW!"],
            p: [
              [
                "Known launch bugs",
                [
                  {"t":"iPhone 18 Pro Max earpiece speaker crackling or popping (still not fixed)","u":[],"v":"open since launch"},
                  {"t":"iPhone 18 Pro Max no service or SOS on AT&T: check yours and get a replacement","u":[],"v":"Apple replaces affected units"},
                  {"t":"iPhone 18 Pro Max freezes or restarts when Face ID fails","u":["iPhone 18 Pro Max GLITCH FOUND! Your Screen Could Freeze!"],"v":""},
                  {"t":"iPhone 18 Pro Max Face ID setup error or Face ID stopped working","u":["How to Reset Face ID on iPhone 18 Pro & Pro Max (Fix It Fast!)"],"v":""},
                  {"t":"iPhone 18 Pro Face ID slow in low light","u":[],"v":""},
                  {"t":"iPhone 18 Pro Max paint wearing off around the camera (burgundy and black)","u":[],"v":"no fix from Apple"},
                  {"t":"iPhone 18 Pro Max screen freezes after pulling down Notification Center","u":[],"v":""},
                  {"t":"iPhone 18 Pro Max getting hot, is it normal?","u":[],"v":""},
                  {"t":"iPhone 18 Pro Max touch not responding with a screen protector","u":[],"v":""}
                ]
              ],
              [
                "Not working (what people type)",
                [
                  {"t":"iPhone 18 Pro Max not ringing on incoming calls","u":[],"v":""},
                  {"t":"iPhone 18 Pro Max not vibrating on silent or for notifications","u":[],"v":""},
                  {"t":"iPhone 18 Pro Max not getting 5G or not showing 5G","u":[],"v":""},
                  {"t":"iPhone 18 Pro Max not receiving SMS or verification codes","u":[],"v":""},
                  {"t":"iPhone 18 Pro Max Wi-Fi keeps disconnecting","u":[],"v":""},
                  {"t":"iPhone 18 Pro Max not connecting to wired CarPlay","u":[],"v":""},
                  {"t":"iPhone 18 Pro Max not pairing with Apple Watch","u":[],"v":""},
                  {"t":"iPhone 18 Pro Max not auto locking or screen not going to sleep","u":[],"v":""},
                  {"t":"iPhone 18 Pro Max screen not bright enough","u":[],"v":""},
                  {"t":"iPhone 18 Pro Max camera not focusing up close","u":[],"v":""}
                ]
              ],
              [
                "New features and how-tos",
                [
                  {"t":"Use the variable aperture camera on iPhone 18 Pro Max (f/1.48 to f/4)","u":[],"v":"people can't find it"},
                  {"t":"Pro camera controls on iPhone 18 Pro Max: shutter speed, white balance, histogram","u":[],"v":""},
                  {"t":"Turn off or change the Camera Control button on iPhone 18 Pro Max","u":[],"v":""},
                  {"t":"Use and customize the Dynamic Island on iPhone 18 Pro Max","u":[],"v":""},
                  {"t":"Turn silent mode on or off on iPhone 18 Pro Max (no switch)","u":[],"v":""},
                  {"t":"Activate or move your eSIM to iPhone 18 Pro Max","u":[],"v":""},
                  {"t":"Where's the SIM tray on iPhone 18 Pro Max? eSIM only by country","u":["Most iPhone 18 Pro Max Users Miss This SIM Card Detail!"],"v":""},
                  {"t":"Force restart iPhone 18 Pro Max when it freezes","u":[],"v":""},
                  {"t":"Is iPhone 18 Pro Max waterproof? What to do if it gets wet","u":[],"v":""},
                  {"t":"Best camera settings on iPhone 18 Pro Max","u":[],"v":""},
                  {"t":"iPhone 18 Pro Max hidden tips and tricks","u":[],"v":"rising search"}
                ]
              ]
            ]
          },
          {
            n: "iPhone Duo screen and hinge problems",
            ic: "fold",
            heat: 5,
            since: "23 Oct",
            today: true,
            dev: "iPhone Duo",
            why: "Apple's first foldable. Owners report a line or crack on the inner screen near the hinge, and Apple says to contact AppleCare for a replacement. We have no Duo video yet.",
            c: 0,
            ex: [],
            p: [
              [
                null,
                [
                  {"t":"iPhone Duo inner screen line or crack near the hinge, what to do","u":[],"v":""},
                  {"t":"iPhone Duo hinge stiff or bowed, stop folding and check this","u":[],"v":""},
                  {"t":"iPhone Duo crease visible, is it normal?","u":[],"v":""},
                  {"t":"Clean dust from the iPhone Duo hinge safely","u":[],"v":""},
                  {"t":"iPhone Duo screen protector and case, which are safe to use","u":[],"v":""},
                  {"t":"Get iPhone Duo inner screen replaced under warranty or AppleCare","u":[],"v":""}
                ]
              ]
            ]
          },
          {
            n: "Siri AI on iOS 27",
            ic: "spark",
            heat: 5,
            since: "14 Sep",
            today: true,
            dev: "iPhone 15 Pro and later",
            why: "The headline iOS 27 feature. The waitlist was dropped on 4 Nov and iOS 27.2 added five new languages, so many people are turning it on now.",
            c: 0,
            ex: [],
            p: [
              [
                null,
                [
                  {"t":"Turn on Siri AI on iPhone (iOS 27)","u":[],"v":""},
                  {"t":"Siri AI not showing on iPhone, why (model, language, region, age)","u":[],"v":""},
                  {"t":"Siri AI stuck on the waitlist","u":[],"v":""},
                  {"t":"Use Siri AI in Spanish, French, Japanese, Korean or Portuguese (iOS 27.2)","u":[],"v":""},
                  {"t":"Siri AI not available in the EU, why","u":[],"v":""},
                  {"t":"Use the new Siri app on iPhone","u":[],"v":""},
                  {"t":"Turn off Siri AI and go back to classic Siri","u":[],"v":""}
                ]
              ]
            ]
          },
          {
            n: "iOS 27.2.1 lag and bugs",
            ic: "cloud",
            heat: 4,
            since: "9 Nov",
            today: false,
            dev: "iPhone",
            why: "Latest update. People report lag, slow animations and restarts. Battery drain topics live in the Battery list, not here.",
            c: 5,
            ex: ["iOS 27 Just Changed the iPhone Lock Screen… Are You Missing This?","NEW iOS 27 Liquid Glass Slider! Make Your iPhone Look AMAZING","How to Install iOS 27 on iPhone! Do This Before You Update!","This iOS 27 Setting Makes Liquid Glass Look INSANE! Checkout This!"],
            p: [
              [
                null,
                [
                  {"t":"iPhone lag and slow animations after iOS 27","u":[],"v":""},
                  {"t":"Moving widgets crashes iPhone on iOS 27","u":[],"v":""},
                  {"t":"iPhone restarting randomly after iOS 27","u":[],"v":""},
                  {"t":"Can you downgrade from iOS 27 to iOS 26?","u":[],"v":""},
                  {"t":"Should you update from iOS 26 to iOS 27 now?","u":[],"v":""}
                ]
              ]
            ]
          },
          {
            n: "New Apple gifts for Christmas",
            ic: "gift",
            heat: 4,
            since: "early Dec, peaks 25 Dec",
            today: false,
            dev: "iPhone, Watch, AirPods, Mac",
            why: "Setup searches jump every December when people open new iPhones, Watches and AirPods.",
            c: 40,
            ex: ["How to Set Up Face ID on iPhone 18 Pro & Pro Max! Checkout This!","Transfer ALL Data from Android to iPhone 18 Pro Max Without Losing ANYTHING!","How to Transfer ALL Data from Samsung to iPhone 18 Pro & Pro Max! (Easy Method)","The Easiest Way to Transfer ALL Contacts to iPhone 18 Pro Max"],
            p: [
              [
                null,
                [
                  {"t":"Set up a new iPhone 18 and move everything from your old iPhone","u":[],"v":""},
                  {"t":"Move from Android to iPhone 18 Pro","u":["Transfer ALL Data from Android to iPhone 18 Pro Max Without Losing ANYTHING!","How to Transfer ALL Data from Samsung to iPhone 18 Pro & Pro Max! (Easy Method)"],"v":""},
                  {"t":"Set up iPhone Duo for the first time","u":[],"v":""},
                  {"t":"Set up a new Apple Watch for a child or parent (Family Setup)","u":[],"v":""},
                  {"t":"Pair new AirPods with iPhone and Mac","u":[],"v":""},
                  {"t":"Settings to change first on a new iPhone 18 Pro","u":["Don’t Use Your iPhone 18 Pro Max Until You Do This!"],"v":""},
                  {"t":"Move from Windows to a new Mac (Migration Assistant)","u":[],"v":""}
                ]
              ]
            ]
          },
          {
            n: "macOS 27 Golden Gate bugs",
            ic: "laptop",
            heat: 3,
            since: "14 Sep",
            today: false,
            dev: "Mac",
            why: "Mac owners report a broken Mission Control, a frozen keyboard after opening the lid and Wi-Fi drops.",
            c: 5,
            ex: ["Still Using the Default Liquid Glass on macOS 27? Turn It OFF NOW!","MacBook Screen Stuck on Spinning Wheel After macOS 27 Update? Fix Frozen and Unresponsive Screen","MacBook Battery Draining Fast After macOS 27? Fix It Now!","Wanna Add Photo Widgets to Your Mac Desktop in macOS 27? Do This!"],
            p: [
              [
                null,
                [
                  {"t":"Mission Control lag or broken on macOS 27 Golden Gate","u":[],"v":""},
                  {"t":"MacBook keyboard and trackpad not responding after opening the lid (macOS 27)","u":[],"v":""},
                  {"t":"Mac frozen or spinning wheel after macOS 27 update","u":["MacBook Screen Stuck on Spinning Wheel After macOS 27 Update? Fix Frozen and Unresponsive Screen"],"v":""},
                  {"t":"Wi-Fi dropping on Mac after macOS 27","u":[],"v":""},
                  {"t":"\"Install Rosetta\" prompt on macOS 27 for Intel apps","u":[],"v":""}
                ]
              ]
            ]
          },
          {
            n: "watchOS 27 battery drain",
            ic: "watch",
            heat: 3,
            since: "14 Sep",
            today: false,
            dev: "Apple Watch",
            why: "Steady complaints after watchOS 27 and 27.2, and the new feature that pauses unused features confuses people.",
            c: 0,
            ex: [],
            p: [
              [
                null,
                [
                  {"t":"Apple Watch battery draining after watchOS 27","u":[],"v":""},
                  {"t":"Apple Watch Series 11 battery worse after watchOS 27.2","u":[],"v":""},
                  {"t":"watchOS 27 \"paused to save battery\" notifications explained","u":[],"v":""},
                  {"t":"Apple Watch restarting randomly on watchOS 27","u":[],"v":""}
                ]
              ]
            ]
          },
          {
            n: "Apple HomeView",
            ic: "home",
            heat: 5,
            since: "launch Nov, 27.3 out 10 Dec",
            today: true,
            dev: "Apple HomeView",
            why: "Apple's new home smart display is the biggest breakout in Apple searches (\"what is Apple HomeView\", \"HomeView wall mount\", \"HomeView price\", Viral Mint 14 Dec). Early owners report setup failures and Siri, timer and Photos complaints (Macworld), and HomeView 27.3 (10 Dec) added Siri control of smart locks and garage doors. Using ChatGPT, Gemini or Claude on it is an AI app topic for Tech Analytics 360.",
            c: 0,
            ex: [],
            p: [
              [
                null,
                [
                  {"t":"What is Apple HomeView, and what can it actually do at home","u":[],"v":"breakout search","hot":1},
                  {"t":"Apple HomeView \"Unable to Set Up\" or \"Setup Failed\": fixes in the right order","u":[],"v":"only the home owner can set it up (Apple)","hot":1},
                  {"t":"Apple HomeView stuck on the software update during setup","u":[],"v":"ships on older software, needs 27.2+"},
                  {"t":"Apple HomeView not showing up in the Home app on iPhone","u":[],"v":""},
                  {"t":"Apple HomeView Wi-Fi alert or keeps losing connection","u":[],"v":"uses your iPhone's Wi-Fi network"},
                  {"t":"Mount Apple HomeView on the wall: what you need and where to put it","u":[],"v":"\"homeview wall mount\" rising"},
                  {"t":"Lock the door and close the garage with Siri on Apple HomeView (27.3)","u":[],"v":"new in 27.3"},
                  {"t":"Apple HomeView timers, alarms or Siri not working right","u":[],"v":"common early complaint"},
                  {"t":"Show your photos on Apple HomeView (and fix Photos not loading)","u":[],"v":""},
                  {"t":"Reset Apple HomeView and set it up again","u":[],"v":""}
                ]
              ]
            ]
          },
          {
            n: "OLED MacBook Pro eye strain",
            ic: "laptop",
            heat: 4,
            since: "6 Nov, Apple checking since early Dec",
            today: true,
            dev: "MacBook Pro (M6, OLED)",
            why: "Some owners of the new OLED MacBook Pro report headaches, eye strain and dizziness. Notebookcheck measured 240 Hz flicker below full brightness, and Apple Support has been contacting owners (MacRumors, Curb Cuts 7 Dec). There's no macOS fix yet, and \"macbook proled\" is a breakout search (Viral Mint). Many owners are still inside the holiday return window.",
            c: 0,
            ex: [],
            p: [
              [
                null,
                [
                  {"t":"New OLED MacBook Pro giving you headaches or eye strain? What to try first","u":[],"v":"Apple is investigating","hot":1},
                  {"t":"Does the OLED MacBook Pro screen flicker? How to check yours","u":[],"v":"flicker is below 100% brightness"},
                  {"t":"Mac display settings that are easier on your eyes (Night Shift, True Tone, Reduce White Point)","u":[],"v":"verify each on macOS 27"},
                  {"t":"Return or exchange a new MacBook Pro during the holiday return window","u":[],"v":"check Apple's current dates"},
                  {"t":"Use the touch screen on the new MacBook Pro (and when the trackpad is better)","u":[],"v":"\"macbook pro touch screen\" rising"},
                  {"t":"Settings to change first on a new MacBook Pro M6","u":[],"v":"gift season"}
                ]
              ]
            ]
          },
          {
            n: "iPhone losing signal after iOS 27.2.1",
            ic: "wifi",
            heat: 4,
            since: "reports since late Nov",
            today: false,
            dev: "iPhone 15, 16 and 17",
            why: "The most reported recent iOS bug: iPhone 15, 16 and 17 dropping to No Service or SOS after iOS 27.2 and 27.2.1, plus some iPhones not showing up on a Mac or PC over USB after 27.2. Apple hasn't confirmed it yet, and these are reader reports, so check before scripting. iOS 27.3 is due this week, so add whether it fixes it. iPhone 18 No Service is already covered elsewhere.",
            c: 0,
            ex: [],
            p: [
              [
                null,
                [
                  {"t":"iPhone keeps losing signal or showing SOS after iOS 27.2.1","u":[],"v":"iPhone 15, 16, 17 reports","hot":1},
                  {"t":"eSIM showing No Service after the iOS update, what to do","u":[],"v":""},
                  {"t":"iPhone signal keeps dropping: 4 checks before you call your carrier","u":[],"v":"carrier settings update, SIM, network reset"},
                  {"t":"Does iOS 27.3 fix the signal drops? What to check after updating","u":[],"v":"Respond on release day"},
                  {"t":"iPhone not showing up on Mac or PC over USB after iOS 27.2","u":[],"v":"reader reports"}
                ]
              ]
            ]
          },
          {
            n: "New AirPods 5 for Christmas",
            ic: "buds",
            heat: 3,
            since: "Black Friday, peaks 25 Dec",
            today: false,
            dev: "AirPods 5 and AirPods Pro 3",
            why: "\"AirPods 5 with wireless charging case\" and \"AirPods Pro 3 vs AirPods 5\" are rising fast as gift searches (Viral Mint 14 Dec). Both AirPods 5 models have noise cancelling, but only the $149 one has the wireless case and Find My speaker (Apple). People are confused about which one they got.",
            c: 0,
            ex: [],
            p: [
              [
                null,
                [
                  {"t":"AirPods 5 vs AirPods 5 with Wireless Charging Case: which one did you get?","u":[],"v":"$129 vs $149","hot":1},
                  {"t":"Turn on noise cancelling on AirPods 5","u":[],"v":"both models have it"},
                  {"t":"AirPods 5 vs AirPods Pro 3: which to buy as a gift","u":[],"v":"rising"},
                  {"t":"Charge the AirPods 5 case on a MagSafe or Apple Watch charger","u":[],"v":"wireless case only"},
                  {"t":"Use the volume swipe on AirPods 5 stems","u":[],"v":"wireless case model"}
                ]
              ]
            ]
          },
          {
            n: "New OLED iPad mini",
            ic: "pad",
            heat: 3,
            since: "out 6 Nov",
            today: false,
            dev: "iPad mini (A20 Pro, OLED)",
            why: "The first OLED iPad mini (A20 Pro, from $699) is a popular holiday gift, and \"iPad mini 8\" and \"iPad mini OLED\" are rising (Viral Mint). Reviews praise the screen, but it's still 60Hz and the nano-texture option dulls the OLED look (Gizmodo). We have no topics for it yet.",
            c: 0,
            ex: [],
            p: [
              [
                null,
                [
                  {"t":"Set up a new iPad mini and move everything from your old iPad","u":[],"v":"gift season","hot":1},
                  {"t":"Set up an iPad mini for your kid with Screen Time","u":[],"v":"gift season"},
                  {"t":"Best display settings for the new OLED iPad mini","u":[],"v":""},
                  {"t":"Clean a nano-texture iPad mini screen without damaging it","u":[],"v":"use Apple's polishing cloth"},
                  {"t":"Pair Apple Pencil Pro with the new iPad mini","u":[],"v":""},
                  {"t":"Make the iPad mini battery last longer","u":[],"v":""}
                ]
              ]
            ]
          },
          {
            n: "New Apple Watch Series 12",
            ic: "watch",
            heat: 3,
            since: "Black Friday, peaks 25 Dec",
            today: false,
            dev: "Apple Watch Series 12",
            why: "Searches for \"Apple Watch Series 12 46mm\" and \"42mm\" are up 600 to 1300% as people buy gifts (Viral Mint 14 Dec). The new parts are the health sensors, Readiness Score, Health Age and fast charging. Battery, restart and skin-redness topics are already in the plan, so this card covers new-owner how-tos only.",
            c: 0,
            ex: [],
            p: [
              [
                null,
                [
                  {"t":"Apple Watch Series 12: 42mm or 46mm, which size to pick","u":[],"v":"top rising search","hot":1},
                  {"t":"First 10 settings to change on a new Apple Watch Series 12","u":[],"v":""},
                  {"t":"Check your Health Age on Apple Watch Series 12","u":[],"v":"new on Series 12"},
                  {"t":"Apple Watch Series 12 vs Series 11: is anything different for you?","u":[],"v":""},
                  {"t":"Fast charge Apple Watch Series 12 (which chargers work)","u":[],"v":"15 min = up to 12 hours"}
                ]
              ]
            ]
          }
        ]
      }
    ]
  },
  {
    d: "Updates",
    note: "Updated 5 Dec 2026. Live versions now and what is coming next. Ask for \"update\" to refresh.",
    folders: [
      {
        f: "Live and coming",
        ph: 1,
        items: [
          {
            n: "iOS 27.3 (coming)",
            ic: "up",
            heat: 5,
            since: "beta 3 now, out in Dec",
            today: true,
            dev: "iPhone",
            why: "Biggest iOS 27 update so far: redesigned Health app, Face unlock for iPhone Duo, new Calendar layout. Make videos on release day.",
            c: 0,
            ex: [],
            p: [
              [
                null,
                [
                  {"t":"iOS 27.3 release date and what's new on iPhone","u":[],"v":""},
                  {"t":"New Health app in iOS 27.3: Longevity, Readiness and Insights","u":[],"v":""},
                  {"t":"Set up Face unlock on iPhone Duo (iOS 27.3)","u":[],"v":""},
                  {"t":"New Calendar layout in iOS 27.3, where things moved","u":[],"v":""},
                  {"t":"Install the iOS 27.3 beta on iPhone, and remove it","u":[],"v":""}
                ]
              ]
            ]
          },
          {
            n: "iOS 27.2.1 (live)",
            ic: "phone",
            heat: 4,
            since: "live 9 Nov",
            today: false,
            dev: "iPhone",
            why: "Current version for every iPhone. Many people are still on iOS 26 and get iOS 26.7.2 security updates instead.",
            c: 0,
            ex: [],
            p: [
              [
                null,
                [
                  {"t":"Update iPhone to iOS 27.2.1 (what it fixes)","u":[],"v":""},
                  {"t":"iOS 27.2.1 not showing in Software Update","u":[],"v":""},
                  {"t":"iOS 27.2.1 stuck on \"Preparing Update\" or \"Verifying Update\"","u":[],"v":""},
                  {"t":"iOS 27.2 features worth turning on","u":[],"v":""},
                  {"t":"Stay on iOS 26 and install iOS 26.7.2 security update","u":[],"v":""}
                ]
              ]
            ]
          },
          {
            n: "macOS Golden Gate 27.2.1",
            ic: "laptop",
            heat: 3,
            since: "live 9 Nov, 27.3 in beta",
            today: false,
            dev: "Mac",
            why: "Current Mac version. Siri AI got memory and new languages in 27.2; 27.3 is in beta with the rest of the 27.3 family.",
            c: 5,
            ex: ["Still Using the Default Liquid Glass on macOS 27? Turn It OFF NOW!","MacBook Screen Stuck on Spinning Wheel After macOS 27 Update? Fix Frozen and Unresponsive Screen","MacBook Battery Draining Fast After macOS 27? Fix It Now!","Wanna Add Photo Widgets to Your Mac Desktop in macOS 27? Do This!"],
            p: [
              [
                null,
                [
                  {"t":"Update Mac mini M4 to macOS Golden Gate 27.2.1","u":[],"v":""},
                  {"t":"macOS 27.2.1 update not showing or failed on Mac","u":[],"v":""},
                  {"t":"Siri AI on Mac after macOS 27.2: memory and new languages","u":[],"v":""}
                ]
              ]
            ]
          },
          {
            n: "watchOS 27.2.1 and 27.3",
            ic: "watch",
            heat: 3,
            since: "27.2.1 live, 27.3 in beta",
            today: false,
            dev: "Apple Watch",
            why: "Siri AI on the watch got memory and languages in 27.2. 27.3 tests Siri Recap and Live Rewind for Series 12 and Ultra 4 only.",
            c: 0,
            ex: [],
            p: [
              [
                null,
                [
                  {"t":"Update Apple Watch Series 10 to watchOS 27.2.1","u":[],"v":""},
                  {"t":"Apple Watch update stuck on watchOS 27","u":[],"v":""},
                  {"t":"Use Siri AI on Apple Watch Series 10 (watchOS 27.2)","u":[],"v":""},
                  {"t":"watchOS 27.3 Siri Recap and Live Rewind: which watches get it","u":[],"v":""}
                ]
              ]
            ]
          },
          {
            n: "AirPods firmware 9B47",
            ic: "music",
            heat: 3,
            since: "out 10 Nov",
            today: false,
            dev: "AirPods with H2 chip",
            why: "New firmware for AirPods Pro 2, Pro 3, AirPods 4, AirPods 5 and AirPods Max 2. There is no update button, so people search how.",
            c: 2,
            ex: ["Find Out the Latest AirPods Software Version","How to Update AirPods Firmware | Step-by-Step AirPods Firmware Update Guide"],
            p: [
              [
                null,
                [
                  {"t":"Update AirPods Pro 3 to firmware 9B47","u":[],"v":""},
                  {"t":"AirPods firmware not updating, how to force it","u":[],"v":""},
                  {"t":"Check which firmware your AirPods 5 have","u":[],"v":""}
                ]
              ]
            ]
          },
          {
            n: "tvOS 27.2 and HomePod 27.2",
            ic: "cloud",
            heat: 3,
            since: "live 26 Oct",
            today: false,
            dev: "Apple TV and HomePod",
            why: "Apple TV can now use four HomePods as surround sound. New Apple TV 4K and HomePod mini 2 owners are setting up.",
            c: 0,
            ex: [],
            p: [
              [
                null,
                [
                  {"t":"Use four HomePods as surround sound with Apple TV (tvOS 27.2)","u":[],"v":""},
                  {"t":"Set up the new Apple TV 4K (4th generation)","u":[],"v":""},
                  {"t":"Set up HomePod mini 2 and turn on Sound Glow","u":[],"v":""}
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
