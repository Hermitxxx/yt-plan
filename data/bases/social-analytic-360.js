// Social Analytic 360 topic base: devices, folders, items, apps and topic lists.
// d = device tab, f = folder, ph = phase, n = name, c = videos on the channel,
// ex = example uploaded titles, p = topic groups [[group, [{ t: title, u: uploaded titles, v: note }]]].
const topics = [
  {
    d: "Windows PC",
    folders: [
      {
        f: "Won't boot / black screen",
        ph: 1,
        items: [
          {
            n: "Windows 11",
            c: 0,
            ex: [],
            p: [
              [
                "Won't start",
                [
                  "Windows 11 stuck on \"Preparing Automatic Repair\" loop",
                  "\"Automatic Repair couldn't repair your PC\" on Windows 11 (SrtTrail.txt)",
                  "Windows 11 boot loop: PC keeps restarting before the login screen",
                  "Windows 11 stuck on spinning dots at startup",
                  "Windows 11 stuck on the motherboard/manufacturer logo after an update",
                  "\"Boot device not found\" / \"No bootable device\" on a Windows 11 PC",
                  "\"Reboot and select proper boot device\" on a Windows 11 PC",
                  "Windows 11 boot error 0xc000000f (Boot Configuration Data missing)",
                  "Windows 11 boot error 0xc0000225 \"Your PC needs to be repaired\"",
                  "Windows 11 boot error 0xc000000e / 0xc0000098 (winload.efi)",
                  "Windows 11 stuck at \"Getting Windows ready, don't turn off your computer\"",
                  "Windows 11 stuck on \"Working on updates 100%\" or \"Undoing changes\"",
                  "Windows 11 won't shut down or restarts instead of shutting down"
                ]
              ],
              [
                "Black screen",
                [
                  "Windows 11 black screen with cursor after login",
                  "Windows 11 black screen after an update",
                  "Windows 11 black screen at startup but PC is on (fans running)",
                  "Windows 11 desktop and taskbar not loading after sign-in (explorer.exe)",
                  "Windows 11 black screen after sleep / PC won't wake up"
                ]
              ],
              [
                "Recovery tools",
                [
                  "Boot Windows 11 into Safe Mode when the PC won't start",
                  "Open the Windows 11 Recovery Environment (WinRE) on a PC that won't boot",
                  "Run Startup Repair on Windows 11",
                  "Uninstall a bad update from WinRE when Windows 11 won't boot",
                  "Use System Restore from the boot menu on Windows 11",
                  "Rebuild the Windows 11 bootloader with bootrec and bcdboot",
                  "Windows 11 Quick Machine Recovery: what it is and how to turn it on"
                ]
              ]
            ],
            ic: "pc"
          },
          {
            n: "Windows 10",
            c: 0,
            ex: [],
            p: [
              [
                "Won't start / black screen",
                [
                  "Windows 10 stuck on \"Preparing Automatic Repair\" loop",
                  "Windows 10 boot loop after an update",
                  "Windows 10 black screen with cursor after login",
                  "Windows 10 stuck on \"Getting Windows ready\"",
                  "Windows 10 stuck on the Welcome screen spinning",
                  "Windows 10 boot error 0xc000000f (BCD missing)",
                  "Windows 10 \"Automatic Repair couldn't repair your PC\"",
                  "Boot Windows 10 into Safe Mode when F8 doesn't work",
                  "Windows 10 black screen after sleep / won't wake up"
                ]
              ]
            ],
            ic: "pc"
          }
        ]
      },
      {
        f: "Blue screen (BSOD) error codes",
        ph: 1,
        items: [
          {
            n: "Windows 11",
            c: 0,
            ex: [],
            p: [
              [
                "Read the crash first",
                [
                  "Windows 11 new Black Screen of Death (\"Your device ran into a problem\"): read the stop code",
                  "Find what caused a blue/black screen on Windows 11 (minidump, Reliability Monitor, WinDbg)"
                ]
              ],
              [
                "Stop codes",
                [
                  "Fix CRITICAL_PROCESS_DIED blue screen on Windows 11",
                  "Fix IRQL_NOT_LESS_OR_EQUAL blue screen on Windows 11",
                  "Fix DRIVER_IRQL_NOT_LESS_OR_EQUAL blue screen on Windows 11",
                  "Fix MEMORY_MANAGEMENT blue screen on Windows 11",
                  "Fix PAGE_FAULT_IN_NONPAGED_AREA blue screen on Windows 11",
                  "Fix SYSTEM_SERVICE_EXCEPTION blue screen on Windows 11",
                  "Fix KERNEL_SECURITY_CHECK_FAILURE blue screen on Windows 11",
                  "Fix DPC_WATCHDOG_VIOLATION blue screen on Windows 11",
                  "Fix WHEA_UNCORRECTABLE_ERROR blue screen on Windows 11",
                  "Fix VIDEO_TDR_FAILURE (nvlddmkm.sys / atikmpag.sys) blue screen on Windows 11",
                  "Fix INACCESSIBLE_BOOT_DEVICE blue screen on Windows 11",
                  "Fix UNEXPECTED_STORE_EXCEPTION blue screen on Windows 11",
                  "Fix CLOCK_WATCHDOG_TIMEOUT blue screen on Windows 11",
                  "Fix KMODE_EXCEPTION_NOT_HANDLED blue screen on Windows 11",
                  "Fix SYSTEM_THREAD_EXCEPTION_NOT_HANDLED blue screen on Windows 11",
                  "Fix CRITICAL_STRUCTURE_CORRUPTION blue screen on Windows 11",
                  "Fix DRIVER_POWER_STATE_FAILURE blue screen on Windows 11",
                  "Fix BAD_POOL_HEADER blue screen on Windows 11",
                  "Fix NTFS_FILE_SYSTEM blue screen on Windows 11",
                  "Fix KERNEL_DATA_INPAGE_ERROR blue screen on Windows 11",
                  "Fix UNMOUNTABLE_BOOT_VOLUME blue screen on Windows 11",
                  "Fix ATTEMPTED_WRITE_TO_READONLY_MEMORY blue screen on Windows 11",
                  "Fix BAD_SYSTEM_CONFIG_INFO blue screen on Windows 11",
                  "Fix HYPERVISOR_ERROR blue screen on Windows 11",
                  "Fix ntoskrnl.exe blue screen on Windows 11"
                ]
              ],
              [
                "Patterns",
                [
                  "Windows 11 blue screen only while gaming",
                  "Windows 11 blue screen right after a driver update",
                  "Windows 11 PC restarts randomly with no blue screen (Kernel-Power 41)"
                ]
              ]
            ],
            ic: "pc"
          },
          {
            n: "Windows 10",
            c: 0,
            ex: [],
            p: [
              [
                "Stop codes",
                [
                  "Fix CRITICAL_PROCESS_DIED blue screen on Windows 10",
                  "Fix IRQL_NOT_LESS_OR_EQUAL blue screen on Windows 10",
                  "Fix MEMORY_MANAGEMENT blue screen on Windows 10",
                  "Fix SYSTEM_SERVICE_EXCEPTION blue screen on Windows 10",
                  "Fix KERNEL_SECURITY_CHECK_FAILURE blue screen on Windows 10",
                  "Fix DPC_WATCHDOG_VIOLATION blue screen on Windows 10",
                  "Fix PAGE_FAULT_IN_NONPAGED_AREA blue screen on Windows 10",
                  "Fix VIDEO_TDR_FAILURE blue screen on Windows 10",
                  "Fix INACCESSIBLE_BOOT_DEVICE blue screen on Windows 10",
                  "Fix WHEA_UNCORRECTABLE_ERROR blue screen on Windows 10",
                  "Windows 10 \"Your PC ran into a problem\" stuck at 0%",
                  "Read a minidump to find the BSOD cause on Windows 10"
                ]
              ]
            ],
            ic: "pc"
          }
        ]
      },
      {
        f: "Windows Update",
        ph: 1,
        items: [
          {
            n: "Windows 11",
            c: 0,
            ex: [],
            p: [
              [
                "Error codes",
                [
                  "Windows 11 update error 0x80070002",
                  "Windows 11 update error 0x800f0922",
                  "Windows 11 update error 0x80073712",
                  "Windows 11 update error 0x800f081f",
                  "Windows 11 update error 0x80070643",
                  "Windows 11 update error 0x8024a105",
                  "Windows 11 update error 0x800f0831",
                  "Windows 11 update error 0x8007000d",
                  "Windows 11 update error 0x80070422 (update service disabled)"
                ]
              ],
              [
                "Stuck or failing",
                [
                  "Windows 11 update stuck at 0% downloading",
                  "Windows 11 update stuck installing at 99%",
                  "Windows 11 stuck on \"Checking for updates\"",
                  "Windows 11 \"We couldn't complete the updates, undoing changes\" loop",
                  "Reset Windows Update components on Windows 11 (SoftwareDistribution)",
                  "Windows 11 keeps asking to restart for the same update",
                  "Windows 11 \"Your device is missing important security and quality fixes\""
                ]
              ],
              [
                "Control updates",
                [
                  "Pause or stop Windows 11 updates",
                  "Uninstall a recent Windows 11 update (KB)",
                  "Install a Windows 11 update manually from the Microsoft Update Catalog",
                  "Stop Windows 11 from installing drivers automatically",
                  "\"Some settings are managed by your organization\" in Windows 11 Update",
                  "Windows 11 optional preview updates: should you install them?",
                  "Check which Windows 11 version you have (24H2, 25H2, 26H2)"
                ]
              ]
            ],
            apps: [
              {
                n: "26H2 (2026 Update)",
                c: 0,
                ex: [],
                p: [
                  [
                    "Windows 11 2026 Update",
                    [
                      "Get the Windows 11 26H2 update now (enablement package)",
                      "Windows 11 26H2 not showing in Windows Update",
                      "Windows 11 26H2 failed to install: fixes",
                      "Roll back Windows 11 26H2 to 25H2 within 10 days",
                      "Why a Windows 11 26H1 (Snapdragon X2) PC can't get 26H2",
                      "Windows 11 26H2 new features worth turning on"
                    ]
                  ]
                ]
              }
            ],
            ic: "update"
          },
          {
            n: "Windows 10",
            c: 0,
            ex: [],
            p: [
              [
                "ESU (free updates to Oct 2027)",
                [
                  "Windows 10 ESU extended to October 2027: enroll your PC",
                  "Windows 10 ESU \"We can't enroll you right now\" error",
                  "Windows 10 ESU \"Enroll now\" missing in Windows Update"
                ]
              ],
              [
                "Errors and stuck updates",
                [
                  "Windows 10 update error 0x80070643",
                  "Windows 10 update error 0x800f0922",
                  "Windows 10 update error 0x80070002",
                  "Windows 10 update stuck at 0% downloading",
                  "Reset Windows Update components on Windows 10",
                  "Windows 10 not getting updates: check you're on 22H2"
                ]
              ]
            ],
            ic: "update"
          }
        ]
      },
      {
        f: "Drivers",
        ph: 1,
        items: [
          {
            n: "NVIDIA GeForce",
            c: 0,
            ex: [],
            p: [
              [
                "NVIDIA GeForce on Windows 11",
                [
                  "Install NVIDIA GeForce drivers on Windows 11 (NVIDIA App)",
                  "NVIDIA installer failed on Windows 11",
                  "Clean install NVIDIA drivers with DDU on Windows 11",
                  "Roll back an NVIDIA driver on Windows 11",
                  "\"NVIDIA display settings are not available\" on Windows 11",
                  "NVIDIA Control Panel missing on Windows 11",
                  "Windows Update keeps replacing the NVIDIA driver on Windows 11",
                  "NVIDIA GPU Code 43 in Device Manager on Windows 11",
                  "\"Display driver nvlddmkm stopped responding and has recovered\" on Windows 11"
                ]
              ]
            ],
            ic: "chip"
          },
          {
            n: "AMD Radeon",
            c: 0,
            ex: [],
            p: [
              [
                "AMD Radeon on Windows 11",
                [
                  "Install AMD Software: Adrenalin drivers on Windows 11",
                  "AMD driver install Error 182 on Windows 11",
                  "AMD Software won't open: version mismatch after Windows Update",
                  "\"Driver timeout has been detected\" AMD Radeon on Windows 11",
                  "Clean install AMD drivers with AMD Cleanup Utility or DDU",
                  "AMD Radeon Code 43 on Windows 11"
                ]
              ]
            ],
            ic: "chip"
          },
          {
            n: "Intel graphics / Arc",
            c: 0,
            ex: [],
            p: [
              [
                "Intel graphics on Windows 11",
                [
                  "Update Intel graphics drivers on Windows 11 (Intel Driver & Support Assistant)",
                  "Intel driver \"not validated for this computer\" error",
                  "Intel graphics stuck on Microsoft Basic Display Adapter on Windows 11",
                  "Intel Arc driver install and Resizable BAR check on Windows 11"
                ]
              ]
            ],
            ic: "chip"
          },
          {
            n: "Realtek audio",
            c: 0,
            ex: [],
            p: [
              [
                "Realtek audio on Windows 11",
                [
                  "Reinstall the Realtek audio driver on Windows 11",
                  "Realtek Audio Console missing or not opening on Windows 11",
                  "Realtek HD Audio Code 10 \"This device cannot start\" on Windows 11",
                  "Front panel headphone jack not working (Realtek) on Windows 11"
                ]
              ]
            ],
            ic: "sound"
          },
          {
            n: "Device Manager (all devices)",
            c: 0,
            ex: [],
            p: [
              [
                "Device Manager on Windows 11",
                [
                  "Wi-Fi/Ethernet driver missing after reinstalling Windows 11 (no internet to download it)",
                  "Install missing drivers after a clean install of Windows 11",
                  "Install AMD or Intel chipset drivers on Windows 11",
                  "\"PCI Device\" / \"SM Bus Controller\" / Unknown device has no driver on Windows 11",
                  "Device Manager Code 10 \"This device cannot start\" on Windows 11",
                  "Device Manager Code 28 \"drivers not installed\" on Windows 11",
                  "Device Manager Code 45 \"not connected to the computer\" on Windows 11",
                  "Roll back any driver in Device Manager on Windows 11",
                  "Back up and restore all drivers on Windows 11"
                ]
              ]
            ],
            ic: "chip"
          }
        ]
      },
      {
        f: "Sound",
        ph: 2,
        items: [
          {
            n: "Windows 11",
            c: 0,
            ex: [],
            p: [
              [
                "No sound",
                [
                  "No sound on Windows 11: full fix",
                  "Windows 11 \"No audio output device is installed\"",
                  "Windows 11 sound stopped working after an update",
                  "Windows 11 \"Audio services not responding\"",
                  "Windows 11 volume icon not working or greyed out",
                  "HDMI/DisplayPort audio not working on Windows 11 (monitor or TV has no sound)"
                ]
              ],
              [
                "Headphones and mic",
                [
                  "Headphones not detected on Windows 11",
                  "Microphone not working on Windows 11",
                  "Microphone too quiet on Windows 11 (mic boost)",
                  "Hearing yourself / echo in the mic on Windows 11",
                  "Bluetooth headphones connected but no sound on Windows 11",
                  "Bluetooth headphones sound bad on Windows 11 (Hands-Free mode)"
                ]
              ],
              [
                "Sound quality and control",
                [
                  "Windows 11 sound crackling or popping",
                  "Windows 11 sound keeps cutting out",
                  "Windows 11 volume too low (Loudness Equalization)",
                  "Windows 11 keeps switching the audio output by itself",
                  "Set a different audio output per app on Windows 11",
                  "Turn on Dolby Atmos or Windows Sonic spatial sound on Windows 11"
                ]
              ]
            ],
            ic: "sound"
          },
          {
            n: "Windows 10",
            c: 0,
            ex: [],
            p: [
              [
                "Sound",
                [
                  "No sound on Windows 10",
                  "Windows 10 \"No audio output device is installed\"",
                  "Microphone not working on Windows 10",
                  "Headphones not detected on Windows 10",
                  "HDMI audio not working on Windows 10",
                  "Windows 10 \"Audio services not responding\"",
                  "Windows 10 sound crackling",
                  "Bluetooth headphones connected but no sound on Windows 10"
                ]
              ]
            ],
            ic: "sound"
          }
        ]
      },
      {
        f: "Display",
        ph: 2,
        items: [
          {
            n: "Windows 11",
            c: 0,
            ex: [],
            p: [
              [
                "Display settings",
                [
                  "Second monitor not detected on Windows 11",
                  "Recommended resolution missing / stuck at low resolution on Windows 11",
                  "Windows 11 stuck on Microsoft Basic Display Adapter (low resolution)",
                  "Blurry text and wrong scaling on Windows 11",
                  "Windows 11 screen flickering (software side)",
                  "Windows 11 screen goes black for a second randomly",
                  "Set the main display and extend vs duplicate on Windows 11",
                  "Apps open on the wrong monitor on Windows 11",
                  "Show the taskbar on only one monitor in Windows 11",
                  "Windows 11 HDR looks washed out (and Auto HDR settings)",
                  "Fix wrong colors / calibrate the display on Windows 11 (ICC profile)",
                  "Night light not working on Windows 11",
                  "Brightness slider missing on a Windows 11 desktop PC",
                  "Windows 11 screen rotated sideways or upside down",
                  "Windows 11 screen turns off too fast (screen timeout)"
                ]
              ]
            ],
            ic: "monitor"
          },
          {
            n: "Windows 10",
            c: 0,
            ex: [],
            p: [
              [
                "Display settings",
                [
                  "Second monitor not detected on Windows 10",
                  "Windows 10 stuck on low resolution",
                  "Blurry text and scaling on Windows 10",
                  "Windows 10 screen flickering",
                  "Brightness option missing on Windows 10",
                  "Night light not working on Windows 10"
                ]
              ]
            ],
            ic: "monitor"
          }
        ]
      },
      {
        f: "USB and Bluetooth",
        ph: 1,
        items: [
          {
            n: "Windows 11",
            c: 0,
            ex: [],
            p: [
              [
                "USB",
                [
                  "\"USB device not recognized\" on Windows 11",
                  "\"Unknown USB Device (Device Descriptor Request Failed)\" on Windows 11",
                  "USB ports not working on Windows 11",
                  "USB devices keep disconnecting and reconnecting on Windows 11 (selective suspend)",
                  "\"USB device over current status detected\" at startup",
                  "USB flash drive not showing in File Explorer on Windows 11",
                  "External hard drive not showing up on Windows 11",
                  "USB drive is write protected on Windows 11",
                  "Phone not showing in File Explorer over USB on Windows 11 (MTP)"
                ]
              ],
              [
                "Bluetooth",
                [
                  "Bluetooth option missing in Windows 11 Settings",
                  "Bluetooth won't turn on in Windows 11",
                  "Bluetooth device won't pair with Windows 11",
                  "Bluetooth keeps disconnecting on Windows 11",
                  "Add Bluetooth to a desktop PC with a USB adapter (Windows 11)"
                ]
              ]
            ],
            ic: "usb"
          },
          {
            n: "Windows 10",
            c: 0,
            ex: [],
            p: [
              [
                "USB and Bluetooth",
                [
                  "\"USB device not recognized\" on Windows 10",
                  "Device Descriptor Request Failed on Windows 10",
                  "USB drive not showing on Windows 10",
                  "External hard drive not showing on Windows 10",
                  "Bluetooth missing on Windows 10",
                  "Bluetooth device won't connect on Windows 10"
                ]
              ]
            ],
            ic: "usb"
          }
        ]
      },
      {
        f: "Wi-Fi and Ethernet",
        ph: 2,
        items: [
          {
            n: "Windows 11",
            c: 0,
            ex: [],
            p: [
              [
                "Wi-Fi",
                [
                  "Wi-Fi option missing on Windows 11",
                  "Wi-Fi adapter missing in Device Manager on Windows 11",
                  "Windows 11 \"No internet, secured\"",
                  "Windows 11 connected to Wi-Fi but no internet",
                  "Windows 11 \"Can't connect to this network\"",
                  "Wi-Fi keeps disconnecting on Windows 11",
                  "Windows 11 can't see 5 GHz or Wi-Fi 6E (6 GHz) networks",
                  "Internet slow on the Windows 11 PC but fine on the phone",
                  "See a saved Wi-Fi password on Windows 11",
                  "Mobile hotspot not working on Windows 11"
                ]
              ],
              [
                "Ethernet and network",
                [
                  "Ethernet \"Unidentified network\" on Windows 11",
                  "Ethernet \"doesn't have a valid IP configuration\" on Windows 11",
                  "Ethernet speed stuck at 100 Mbps on Windows 11",
                  "\"DNS server not responding\" on Windows 11",
                  "Change DNS (and turn on DNS over HTTPS) on Windows 11",
                  "Network reset on Windows 11",
                  "Can't see other PCs or shared folders on the network in Windows 11",
                  "Metered connection blocking downloads and updates on Windows 11"
                ]
              ]
            ],
            ic: "wifi"
          },
          {
            n: "Windows 10",
            c: 0,
            ex: [],
            p: [
              [
                "Network",
                [
                  "Windows 10 \"No internet, secured\"",
                  "Wi-Fi option missing on Windows 10",
                  "Ethernet \"Unidentified network\" on Windows 10",
                  "\"DNS server not responding\" on Windows 10",
                  "Wi-Fi keeps disconnecting on Windows 10",
                  "Network reset on Windows 10",
                  "\"Doesn't have a valid IP configuration\" on Windows 10"
                ]
              ]
            ],
            ic: "wifi"
          }
        ]
      },
      {
        f: "Performance and storage",
        ph: 2,
        items: [
          {
            n: "Windows 11",
            c: 0,
            ex: [],
            p: [
              [
                "Slow or frozen",
                [
                  "Windows 11 100% disk usage",
                  "Windows 11 high CPU usage (Service Host, System, Antimalware Service Executable)",
                  "Windows 11 high RAM usage",
                  "Windows 11 slow startup",
                  "Windows 11 freezes randomly",
                  "Windows 11 File Explorer slow or not responding",
                  "Windows 11 Start menu not opening",
                  "Windows 11 taskbar frozen or not working",
                  "Windows 11 search not working",
                  "Windows 11 Settings app won't open or crashes",
                  "Disable startup apps on Windows 11",
                  "Optimize Windows 11 for gaming (Game Mode, power plan, background apps)",
                  "Set virtual memory (page file) on Windows 11"
                ]
              ],
              [
                "Storage",
                [
                  "C drive full on Windows 11: free up space",
                  "\"System & reserved\" taking huge space on Windows 11",
                  "Delete Windows.old and temporary files on Windows 11",
                  "Turn on Storage Sense on Windows 11",
                  "Turn off hibernation to free space on Windows 11",
                  "Extend the C drive in Disk Management on Windows 11",
                  "Move installed apps to another drive on Windows 11"
                ]
              ],
              [
                "Repair",
                [
                  "Repair Windows 11 with SFC and DISM",
                  "Reset this PC on Windows 11 (keep my files)",
                  "\"There was a problem resetting your PC\" on Windows 11"
                ]
              ]
            ],
            ic: "pc"
          },
          {
            n: "Windows 10",
            c: 0,
            ex: [],
            p: [
              [
                "Performance",
                [
                  "Windows 10 100% disk usage",
                  "Windows 10 high CPU usage",
                  "Windows 10 slow startup",
                  "C drive full on Windows 10",
                  "Windows 10 Start menu not working",
                  "Windows 10 taskbar frozen",
                  "Windows 10 search not working",
                  "Repair Windows 10 with SFC and DISM",
                  "\"There was a problem resetting your PC\" on Windows 10"
                ]
              ]
            ],
            ic: "pc"
          }
        ]
      },
      {
        f: "Settings and hidden features",
        ph: 3,
        items: [
          {
            n: "Windows 11",
            c: 0,
            ex: [],
            p: [
              [
                "Windows 11 settings and hidden features",
                [
                  "Customize the Windows 11 right-click menu (new 2026 option)",
                  "Move the Windows 11 taskbar to the top or side (2026 Update)",
                  "Make the Windows 11 Start menu smaller (new Start layout)",
                  "Turn off ads and recommendations in Windows 11",
                  "Remove built-in bloatware apps from Windows 11",
                  "Use AI actions in File Explorer on Windows 11",
                  "Turn Recall on or off on a Windows 11 Copilot+ PC",
                  "Remap or turn off the Copilot key on Windows 11",
                  "Set up Dynamic Lighting for RGB devices on Windows 11",
                  "Turn on the Ultimate Performance power plan on Windows 11",
                  "Clipboard history on Windows 11 (Win + V)",
                  "Record your screen with Snipping Tool on Windows 11",
                  "Snap layouts and virtual desktops on Windows 11",
                  "Back up Windows 11 settings and restore them on a new PC (Windows Backup)",
                  "Turn on Windows Sandbox on Windows 11",
                  "Windows 11 God Mode"
                ]
              ]
            ],
            ic: "pc"
          }
        ]
      },
      {
        f: "Security (Defender, BitLocker)",
        ph: 2,
        items: [
          {
            n: "Windows 11",
            c: 0,
            ex: [],
            p: [
              [
                "BitLocker",
                [
                  "BitLocker recovery key screen at startup on Windows 11: get past it",
                  "BitLocker asks for the recovery key after a BIOS update or hardware change",
                  "Turn off BitLocker / device encryption on Windows 11"
                ]
              ],
              [
                "Windows Security (Defender)",
                [
                  "Windows Security app won't open or is blank on Windows 11",
                  "Microsoft Defender won't turn on (\"Threat service has stopped\")",
                  "\"Virus & threat protection is managed by your organization\" on Windows 11",
                  "Defender quarantined a file: restore it and add an exclusion on Windows 11",
                  "Run a Microsoft Defender Offline scan on Windows 11",
                  "\"Local Security Authority protection is off\" warning on Windows 11",
                  "Controlled folder access blocking files on Windows 11",
                  "Smart App Control blocking apps on Windows 11",
                  "\"Windows protected your PC\" SmartScreen: run the app anyway",
                  "Allow an app through the firewall / reset firewall on Windows 11",
                  "Remove fake virus warning pop-ups on Windows 11"
                ]
              ]
            ],
            ic: "shield"
          }
        ]
      },
      {
        f: "Windows 10 → 11",
        ph: 2,
        items: [
          {
            n: "Upgrade Windows 10 to 11",
            c: 0,
            ex: [],
            p: [
              [
                "Upgrade",
                [
                  "Upgrade Windows 10 to Windows 11 for free (2026)",
                  "\"This PC doesn't currently meet Windows 11 system requirements\": fix",
                  "Turn on TPM 2.0 (fTPM / Intel PTT) in BIOS for Windows 11",
                  "Turn on Secure Boot and convert MBR to GPT (MBR2GPT) for Windows 11",
                  "Install Windows 11 on an unsupported PC (registry method and risks)",
                  "Windows 11 Installation Assistant error 0x8007007f",
                  "Windows 11 upgrade error 0xc1900101 (driver problem)",
                  "Windows 11 upgrade not showing in Windows Update",
                  "Go back to Windows 10 from Windows 11 (10-day rollback)"
                ]
              ]
            ],
            ic: "update"
          },
          {
            n: "Clean install / reinstall Windows 11",
            c: 0,
            ex: [],
            p: [
              [
                "Clean install / reinstall",
                [
                  "Make a Windows 11 bootable USB with the Media Creation Tool",
                  "Clean install Windows 11 from USB (2026)",
                  "Windows 11 setup \"We couldn't find any drives\" (Intel RST/VMD driver)",
                  "\"Windows cannot be installed to this disk. The selected disk has an MBR partition table\"",
                  "Windows 11 setup \"A media driver your computer needs is missing\"",
                  "Windows 11 setup stuck on \"Let's connect you to a network\" (no Wi-Fi driver)",
                  "Windows 11 not activated after reinstall (error 0xC004F213)",
                  "Repair-install Windows 11 without losing files (in-place upgrade)"
                ]
              ]
            ],
            ic: "update"
          }
        ]
      }
    ]
  },
  {
    d: "Windows laptops",
    folders: [
      {
        f: "Battery and charging",
        ph: 1,
        items: [
          {
            n: "Dell",
            c: 0,
            ex: [],
            ic: "laptop"
          },
          {
            n: "HP",
            c: 0,
            ex: [],
            ic: "laptop"
          },
          {
            n: "Lenovo",
            c: 0,
            ex: [],
            ic: "laptop"
          },
          {
            n: "ASUS",
            c: 0,
            ex: [],
            ic: "laptop"
          },
          {
            n: "Acer",
            c: 0,
            ex: [],
            ic: "laptop"
          }
        ]
      },
      {
        f: "Won't turn on / won't boot",
        ph: 2,
        items: [
          {
            n: "Dell",
            c: 0,
            ex: [],
            ic: "laptop"
          },
          {
            n: "HP",
            c: 0,
            ex: [],
            ic: "laptop"
          },
          {
            n: "Lenovo",
            c: 0,
            ex: [],
            ic: "laptop"
          },
          {
            n: "ASUS",
            c: 0,
            ex: [],
            ic: "laptop"
          },
          {
            n: "Acer",
            c: 0,
            ex: [],
            ic: "laptop"
          }
        ]
      },
      {
        f: "Wi-Fi and Bluetooth",
        ph: 2,
        items: [
          {
            n: "Dell",
            c: 0,
            ex: [],
            ic: "laptop"
          },
          {
            n: "HP",
            c: 0,
            ex: [],
            ic: "laptop"
          },
          {
            n: "Lenovo",
            c: 0,
            ex: [],
            ic: "laptop"
          },
          {
            n: "ASUS",
            c: 0,
            ex: [],
            ic: "laptop"
          },
          {
            n: "Acer",
            c: 0,
            ex: [],
            ic: "laptop"
          }
        ]
      },
      {
        f: "Keyboard and touchpad",
        ph: 2,
        items: [
          {
            n: "Dell",
            c: 0,
            ex: [],
            ic: "laptop"
          },
          {
            n: "HP",
            c: 0,
            ex: [],
            ic: "laptop"
          },
          {
            n: "Lenovo",
            c: 0,
            ex: [],
            ic: "laptop"
          },
          {
            n: "ASUS",
            c: 0,
            ex: [],
            ic: "laptop"
          },
          {
            n: "Acer",
            c: 0,
            ex: [],
            ic: "laptop"
          }
        ]
      },
      {
        f: "Display and brightness",
        ph: 2,
        items: [
          {
            n: "Dell",
            c: 0,
            ex: [],
            ic: "laptop"
          },
          {
            n: "HP",
            c: 0,
            ex: [],
            ic: "laptop"
          },
          {
            n: "Lenovo",
            c: 0,
            ex: [],
            ic: "laptop"
          },
          {
            n: "ASUS",
            c: 0,
            ex: [],
            ic: "laptop"
          },
          {
            n: "Acer",
            c: 0,
            ex: [],
            ic: "laptop"
          }
        ]
      },
      {
        f: "Sound, mic and webcam",
        ph: 2,
        items: [
          {
            n: "Dell",
            c: 0,
            ex: [],
            ic: "laptop"
          },
          {
            n: "HP",
            c: 0,
            ex: [],
            ic: "laptop"
          },
          {
            n: "Lenovo",
            c: 0,
            ex: [],
            ic: "laptop"
          },
          {
            n: "ASUS",
            c: 0,
            ex: [],
            ic: "laptop"
          },
          {
            n: "Acer",
            c: 0,
            ex: [],
            ic: "laptop"
          }
        ]
      },
      {
        f: "BIOS, recovery and reset",
        ph: 2,
        items: [
          {
            n: "Dell",
            c: 0,
            ex: [],
            ic: "laptop"
          },
          {
            n: "HP",
            c: 0,
            ex: [],
            ic: "laptop"
          },
          {
            n: "Lenovo",
            c: 0,
            ex: [],
            ic: "laptop"
          },
          {
            n: "ASUS",
            c: 0,
            ex: [],
            ic: "laptop"
          },
          {
            n: "Acer",
            c: 0,
            ex: [],
            ic: "laptop"
          }
        ]
      },
      {
        f: "Heat, fan and performance",
        ph: 2,
        items: [
          {
            n: "Dell",
            c: 0,
            ex: [],
            ic: "laptop"
          },
          {
            n: "HP",
            c: 0,
            ex: [],
            ic: "laptop"
          },
          {
            n: "Lenovo",
            c: 0,
            ex: [],
            ic: "laptop"
          },
          {
            n: "ASUS",
            c: 0,
            ex: [],
            ic: "laptop"
          },
          {
            n: "Acer",
            c: 0,
            ex: [],
            ic: "laptop"
          }
        ]
      }
    ]
  },
  {
    d: "PC parts",
    folders: [
      {
        f: "RAM",
        ph: 1,
        items: [
          {
            n: "PC won't boot after RAM upgrade",
            c: 0,
            ex: [],
            ic: "chip"
          },
          {
            n: "DDR5 (XMP / EXPO)",
            c: 0,
            ex: [],
            ic: "chip"
          },
          {
            n: "DDR4",
            c: 0,
            ex: [],
            ic: "chip"
          }
        ]
      },
      {
        f: "Graphics card (GPU)",
        ph: 1,
        items: [
          {
            n: "NVIDIA GeForce card",
            c: 0,
            ex: [],
            ic: "chip"
          },
          {
            n: "AMD Radeon card",
            c: 0,
            ex: [],
            ic: "chip"
          },
          {
            n: "New GPU installed, no display",
            c: 0,
            ex: [],
            ic: "chip"
          }
        ]
      },
      {
        f: "SSD and hard drive",
        ph: 1,
        items: [
          {
            n: "NVMe SSD",
            c: 0,
            ex: [],
            ic: "chip"
          },
          {
            n: "SATA SSD / HDD",
            c: 0,
            ex: [],
            ic: "chip"
          },
          {
            n: "Clone Windows to a new SSD",
            c: 0,
            ex: [],
            ic: "chip"
          }
        ]
      },
      {
        f: "Motherboard and BIOS",
        ph: 1,
        items: [
          {
            n: "ASUS",
            c: 0,
            ex: [],
            ic: "chip"
          },
          {
            n: "MSI",
            c: 0,
            ex: [],
            ic: "chip"
          },
          {
            n: "Gigabyte",
            c: 0,
            ex: [],
            ic: "chip"
          },
          {
            n: "ASRock",
            c: 0,
            ex: [],
            ic: "chip"
          }
        ]
      },
      {
        f: "CPU and cooling",
        ph: 2,
        items: [
          {
            n: "Intel Core",
            c: 0,
            ex: [],
            ic: "chip"
          },
          {
            n: "AMD Ryzen",
            c: 0,
            ex: [],
            ic: "chip"
          }
        ]
      },
      {
        f: "Power supply",
        ph: 2,
        items: [
          {
            n: "PC won't turn on / shuts off",
            c: 0,
            ex: [],
            ic: "chip"
          }
        ]
      },
      {
        f: "New PC build first boot",
        ph: 2,
        items: [
          {
            n: "New gaming PC build",
            c: 0,
            ex: [],
            ic: "pc"
          }
        ]
      }
    ]
  },
  {
    d: "Monitors",
    folders: [
      {
        f: "No signal and cables",
        ph: 1,
        items: [
          {
            n: "HDMI",
            c: 0,
            ex: [],
            ic: "monitor"
          },
          {
            n: "DisplayPort",
            c: 0,
            ex: [],
            ic: "monitor"
          },
          {
            n: "USB-C / Thunderbolt",
            c: 0,
            ex: [],
            ic: "monitor"
          }
        ]
      },
      {
        f: "Refresh rate, G-Sync and FreeSync",
        ph: 1,
        items: [
          {
            n: "With NVIDIA GPU",
            c: 0,
            ex: [],
            ic: "monitor"
          },
          {
            n: "With AMD GPU",
            c: 0,
            ex: [],
            ic: "monitor"
          }
        ]
      },
      {
        f: "HDR and color",
        ph: 2,
        items: [
          {
            n: "Gaming monitor (any brand)",
            c: 0,
            ex: [],
            ic: "monitor"
          }
        ]
      },
      {
        f: "Flicker, lines and dead pixels",
        ph: 2,
        items: [
          {
            n: "Gaming monitor (any brand)",
            c: 0,
            ex: [],
            ic: "monitor"
          }
        ]
      },
      {
        f: "Monitor menu (OSD) and settings",
        ph: 2,
        items: [
          {
            n: "Samsung Odyssey",
            c: 0,
            ex: [],
            ic: "monitor"
          },
          {
            n: "LG UltraGear",
            c: 0,
            ex: [],
            ic: "monitor"
          },
          {
            n: "ASUS ROG / TUF",
            c: 0,
            ex: [],
            ic: "monitor"
          },
          {
            n: "Dell / Alienware",
            c: 0,
            ex: [],
            ic: "monitor"
          },
          {
            n: "AOC / MSI",
            c: 0,
            ex: [],
            ic: "monitor"
          }
        ]
      }
    ]
  },
  {
    d: "Smart TV",
    folders: [
      {
        f: "Picture and display",
        ph: 1,
        items: [
          {
            n: "Hisense VIDAA",
            c: 0,
            ex: [],
            ic: "tv"
          },
          {
            n: "Hisense Google TV",
            c: 0,
            ex: [],
            ic: "tv"
          },
          {
            n: "Samsung (Tizen)",
            c: 0,
            ex: [],
            ic: "tv"
          },
          {
            n: "LG (webOS)",
            c: 0,
            ex: [],
            ic: "tv"
          },
          {
            n: "Google TV (Sony, TCL)",
            c: 0,
            ex: [],
            ic: "tv"
          },
          {
            n: "Roku TV",
            c: 0,
            ex: [],
            ic: "tv"
          },
          {
            n: "Fire TV",
            c: 0,
            ex: [],
            ic: "tv"
          }
        ]
      },
      {
        f: "Sound, soundbar and eARC",
        ph: 2,
        items: [
          {
            n: "Hisense VIDAA",
            c: 0,
            ex: [],
            ic: "tv"
          },
          {
            n: "Hisense Google TV",
            c: 0,
            ex: [],
            ic: "tv"
          },
          {
            n: "Samsung (Tizen)",
            c: 0,
            ex: [],
            ic: "tv"
          },
          {
            n: "LG (webOS)",
            c: 0,
            ex: [],
            ic: "tv"
          },
          {
            n: "Google TV (Sony, TCL)",
            c: 0,
            ex: [],
            ic: "tv"
          },
          {
            n: "Roku TV",
            c: 0,
            ex: [],
            ic: "tv"
          },
          {
            n: "Fire TV",
            c: 0,
            ex: [],
            ic: "tv"
          }
        ]
      },
      {
        f: "Wi-Fi and internet",
        ph: 2,
        items: [
          {
            n: "Hisense VIDAA",
            c: 0,
            ex: [],
            ic: "tv"
          },
          {
            n: "Hisense Google TV",
            c: 0,
            ex: [],
            ic: "tv"
          },
          {
            n: "Samsung (Tizen)",
            c: 0,
            ex: [],
            ic: "tv"
          },
          {
            n: "LG (webOS)",
            c: 0,
            ex: [],
            ic: "tv"
          },
          {
            n: "Google TV (Sony, TCL)",
            c: 0,
            ex: [],
            ic: "tv"
          },
          {
            n: "Roku TV",
            c: 0,
            ex: [],
            ic: "tv"
          },
          {
            n: "Fire TV",
            c: 0,
            ex: [],
            ic: "tv"
          }
        ]
      },
      {
        f: "Won't turn on / black screen",
        ph: 2,
        items: [
          {
            n: "Hisense VIDAA",
            c: 0,
            ex: [],
            ic: "tv"
          },
          {
            n: "Hisense Google TV",
            c: 0,
            ex: [],
            ic: "tv"
          },
          {
            n: "Samsung (Tizen)",
            c: 0,
            ex: [],
            ic: "tv"
          },
          {
            n: "LG (webOS)",
            c: 0,
            ex: [],
            ic: "tv"
          },
          {
            n: "Google TV (Sony, TCL)",
            c: 0,
            ex: [],
            ic: "tv"
          },
          {
            n: "Roku TV",
            c: 0,
            ex: [],
            ic: "tv"
          },
          {
            n: "Fire TV",
            c: 0,
            ex: [],
            ic: "tv"
          }
        ]
      },
      {
        f: "HDMI, game mode and inputs",
        ph: 2,
        items: [
          {
            n: "Hisense VIDAA",
            c: 0,
            ex: [],
            ic: "tv"
          },
          {
            n: "Hisense Google TV",
            c: 0,
            ex: [],
            ic: "tv"
          },
          {
            n: "Samsung (Tizen)",
            c: 0,
            ex: [],
            ic: "tv"
          },
          {
            n: "LG (webOS)",
            c: 0,
            ex: [],
            ic: "tv"
          },
          {
            n: "Google TV (Sony, TCL)",
            c: 0,
            ex: [],
            ic: "tv"
          },
          {
            n: "Roku TV",
            c: 0,
            ex: [],
            ic: "tv"
          },
          {
            n: "Fire TV",
            c: 0,
            ex: [],
            ic: "tv"
          }
        ]
      },
      {
        f: "Remote and voice",
        ph: 2,
        items: [
          {
            n: "Hisense VIDAA",
            c: 0,
            ex: [],
            ic: "tv"
          },
          {
            n: "Hisense Google TV",
            c: 0,
            ex: [],
            ic: "tv"
          },
          {
            n: "Samsung (Tizen)",
            c: 0,
            ex: [],
            ic: "tv"
          },
          {
            n: "LG (webOS)",
            c: 0,
            ex: [],
            ic: "tv"
          },
          {
            n: "Google TV (Sony, TCL)",
            c: 0,
            ex: [],
            ic: "tv"
          },
          {
            n: "Roku TV",
            c: 0,
            ex: [],
            ic: "tv"
          },
          {
            n: "Fire TV",
            c: 0,
            ex: [],
            ic: "tv"
          }
        ]
      },
      {
        f: "Storage, updates and software",
        ph: 2,
        items: [
          {
            n: "Hisense VIDAA",
            c: 0,
            ex: [],
            ic: "tv"
          },
          {
            n: "Hisense Google TV",
            c: 0,
            ex: [],
            ic: "tv"
          },
          {
            n: "Samsung (Tizen)",
            c: 0,
            ex: [],
            ic: "tv"
          },
          {
            n: "LG (webOS)",
            c: 0,
            ex: [],
            ic: "tv"
          },
          {
            n: "Google TV (Sony, TCL)",
            c: 0,
            ex: [],
            ic: "tv"
          },
          {
            n: "Roku TV",
            c: 0,
            ex: [],
            ic: "tv"
          },
          {
            n: "Fire TV",
            c: 0,
            ex: [],
            ic: "tv"
          }
        ]
      },
      {
        f: "Screen mirroring and casting",
        ph: 2,
        items: [
          {
            n: "Hisense VIDAA",
            c: 0,
            ex: [],
            ic: "tv"
          },
          {
            n: "Hisense Google TV",
            c: 0,
            ex: [],
            ic: "tv"
          },
          {
            n: "Samsung (Tizen)",
            c: 0,
            ex: [],
            ic: "tv"
          },
          {
            n: "LG (webOS)",
            c: 0,
            ex: [],
            ic: "tv"
          },
          {
            n: "Google TV (Sony, TCL)",
            c: 0,
            ex: [],
            ic: "tv"
          },
          {
            n: "Roku TV",
            c: 0,
            ex: [],
            ic: "tv"
          },
          {
            n: "Fire TV",
            c: 0,
            ex: [],
            ic: "tv"
          }
        ]
      },
      {
        f: "Settings and hidden features",
        ph: 2,
        items: [
          {
            n: "Hisense VIDAA",
            c: 0,
            ex: [],
            ic: "tv"
          },
          {
            n: "Hisense Google TV",
            c: 0,
            ex: [],
            ic: "tv"
          },
          {
            n: "Samsung (Tizen)",
            c: 0,
            ex: [],
            ic: "tv"
          },
          {
            n: "LG (webOS)",
            c: 0,
            ex: [],
            ic: "tv"
          },
          {
            n: "Google TV (Sony, TCL)",
            c: 0,
            ex: [],
            ic: "tv"
          },
          {
            n: "Roku TV",
            c: 0,
            ex: [],
            ic: "tv"
          },
          {
            n: "Fire TV",
            c: 0,
            ex: [],
            ic: "tv"
          }
        ]
      }
    ]
  },
  {
    d: "Routers & internet",
    folders: [
      {
        f: "Router setup and admin page",
        ph: 1,
        items: [
          {
            n: "TP-Link (Archer / Deco)",
            c: 0,
            ex: [],
            ic: "wifi"
          },
          {
            n: "Netgear (Nighthawk / Orbi)",
            c: 0,
            ex: [],
            ic: "wifi"
          },
          {
            n: "ASUS",
            c: 0,
            ex: [],
            ic: "wifi"
          },
          {
            n: "Google Nest Wifi",
            c: 0,
            ex: [],
            ic: "wifi"
          },
          {
            n: "eero",
            c: 0,
            ex: [],
            ic: "wifi"
          },
          {
            n: "ISP routers (Xfinity, Spectrum, BT, Starlink)",
            c: 0,
            ex: [],
            ic: "wifi"
          }
        ]
      },
      {
        f: "Slow internet and Wi-Fi drops",
        ph: 2,
        items: [
          {
            n: "TP-Link (Archer / Deco)",
            c: 0,
            ex: [],
            ic: "wifi"
          },
          {
            n: "Netgear (Nighthawk / Orbi)",
            c: 0,
            ex: [],
            ic: "wifi"
          },
          {
            n: "ASUS",
            c: 0,
            ex: [],
            ic: "wifi"
          },
          {
            n: "Google Nest Wifi",
            c: 0,
            ex: [],
            ic: "wifi"
          },
          {
            n: "eero",
            c: 0,
            ex: [],
            ic: "wifi"
          },
          {
            n: "ISP routers (Xfinity, Spectrum, BT, Starlink)",
            c: 0,
            ex: [],
            ic: "wifi"
          }
        ]
      },
      {
        f: "Wi-Fi name, password and security",
        ph: 2,
        items: [
          {
            n: "TP-Link (Archer / Deco)",
            c: 0,
            ex: [],
            ic: "wifi"
          },
          {
            n: "Netgear (Nighthawk / Orbi)",
            c: 0,
            ex: [],
            ic: "wifi"
          },
          {
            n: "ASUS",
            c: 0,
            ex: [],
            ic: "wifi"
          },
          {
            n: "Google Nest Wifi",
            c: 0,
            ex: [],
            ic: "wifi"
          },
          {
            n: "eero",
            c: 0,
            ex: [],
            ic: "wifi"
          },
          {
            n: "ISP routers (Xfinity, Spectrum, BT, Starlink)",
            c: 0,
            ex: [],
            ic: "wifi"
          }
        ]
      },
      {
        f: "Mesh and extenders",
        ph: 2,
        items: [
          {
            n: "TP-Link (Archer / Deco)",
            c: 0,
            ex: [],
            ic: "wifi"
          },
          {
            n: "Netgear (Nighthawk / Orbi)",
            c: 0,
            ex: [],
            ic: "wifi"
          },
          {
            n: "ASUS",
            c: 0,
            ex: [],
            ic: "wifi"
          },
          {
            n: "Google Nest Wifi",
            c: 0,
            ex: [],
            ic: "wifi"
          },
          {
            n: "eero",
            c: 0,
            ex: [],
            ic: "wifi"
          },
          {
            n: "ISP routers (Xfinity, Spectrum, BT, Starlink)",
            c: 0,
            ex: [],
            ic: "wifi"
          }
        ]
      },
      {
        f: "Port forwarding, DNS and advanced",
        ph: 2,
        items: [
          {
            n: "TP-Link (Archer / Deco)",
            c: 0,
            ex: [],
            ic: "wifi"
          },
          {
            n: "Netgear (Nighthawk / Orbi)",
            c: 0,
            ex: [],
            ic: "wifi"
          },
          {
            n: "ASUS",
            c: 0,
            ex: [],
            ic: "wifi"
          },
          {
            n: "Google Nest Wifi",
            c: 0,
            ex: [],
            ic: "wifi"
          },
          {
            n: "eero",
            c: 0,
            ex: [],
            ic: "wifi"
          },
          {
            n: "ISP routers (Xfinity, Spectrum, BT, Starlink)",
            c: 0,
            ex: [],
            ic: "wifi"
          }
        ]
      },
      {
        f: "Firmware, reset and lights",
        ph: 2,
        items: [
          {
            n: "TP-Link (Archer / Deco)",
            c: 0,
            ex: [],
            ic: "wifi"
          },
          {
            n: "Netgear (Nighthawk / Orbi)",
            c: 0,
            ex: [],
            ic: "wifi"
          },
          {
            n: "ASUS",
            c: 0,
            ex: [],
            ic: "wifi"
          },
          {
            n: "Google Nest Wifi",
            c: 0,
            ex: [],
            ic: "wifi"
          },
          {
            n: "eero",
            c: 0,
            ex: [],
            ic: "wifi"
          },
          {
            n: "ISP routers (Xfinity, Spectrum, BT, Starlink)",
            c: 0,
            ex: [],
            ic: "wifi"
          }
        ]
      },
      {
        f: "Internet outages",
        ph: 2,
        items: [
          {
            n: "TP-Link (Archer / Deco)",
            c: 0,
            ex: [],
            ic: "wifi"
          },
          {
            n: "Netgear (Nighthawk / Orbi)",
            c: 0,
            ex: [],
            ic: "wifi"
          },
          {
            n: "ASUS",
            c: 0,
            ex: [],
            ic: "wifi"
          },
          {
            n: "Google Nest Wifi",
            c: 0,
            ex: [],
            ic: "wifi"
          },
          {
            n: "eero",
            c: 0,
            ex: [],
            ic: "wifi"
          },
          {
            n: "ISP routers (Xfinity, Spectrum, BT, Starlink)",
            c: 0,
            ex: [],
            ic: "wifi"
          }
        ]
      }
    ]
  },
  {
    d: "Printers",
    folders: [
      {
        f: "Printer offline",
        ph: 1,
        items: [
          {
            n: "HP",
            c: 0,
            ex: [],
            ic: "printer"
          },
          {
            n: "Canon",
            c: 0,
            ex: [],
            ic: "printer"
          },
          {
            n: "Epson",
            c: 0,
            ex: [],
            ic: "printer"
          },
          {
            n: "Brother",
            c: 0,
            ex: [],
            ic: "printer"
          }
        ]
      },
      {
        f: "Wi-Fi setup",
        ph: 2,
        items: [
          {
            n: "HP",
            c: 0,
            ex: [],
            ic: "printer"
          },
          {
            n: "Canon",
            c: 0,
            ex: [],
            ic: "printer"
          },
          {
            n: "Epson",
            c: 0,
            ex: [],
            ic: "printer"
          },
          {
            n: "Brother",
            c: 0,
            ex: [],
            ic: "printer"
          }
        ]
      },
      {
        f: "Driver and scanning",
        ph: 2,
        items: [
          {
            n: "HP",
            c: 0,
            ex: [],
            ic: "printer"
          },
          {
            n: "Canon",
            c: 0,
            ex: [],
            ic: "printer"
          },
          {
            n: "Epson",
            c: 0,
            ex: [],
            ic: "printer"
          },
          {
            n: "Brother",
            c: 0,
            ex: [],
            ic: "printer"
          }
        ]
      },
      {
        f: "Paper jam and print quality",
        ph: 2,
        items: [
          {
            n: "HP",
            c: 0,
            ex: [],
            ic: "printer"
          },
          {
            n: "Canon",
            c: 0,
            ex: [],
            ic: "printer"
          },
          {
            n: "Epson",
            c: 0,
            ex: [],
            ic: "printer"
          },
          {
            n: "Brother",
            c: 0,
            ex: [],
            ic: "printer"
          }
        ]
      },
      {
        f: "Ink, toner and cartridges",
        ph: 2,
        items: [
          {
            n: "HP",
            c: 0,
            ex: [],
            ic: "printer"
          },
          {
            n: "Canon",
            c: 0,
            ex: [],
            ic: "printer"
          },
          {
            n: "Epson",
            c: 0,
            ex: [],
            ic: "printer"
          },
          {
            n: "Brother",
            c: 0,
            ex: [],
            ic: "printer"
          }
        ]
      }
    ]
  },
  {
    d: "Smart home",
    folders: [
      {
        f: "Echo and Alexa devices",
        ph: 1,
        items: [
          {
            n: "Echo Dot / Echo",
            c: 0,
            ex: [],
            ic: "home"
          },
          {
            n: "Echo Show",
            c: 0,
            ex: [],
            ic: "home"
          }
        ]
      },
      {
        f: "Google Home and Nest",
        ph: 1,
        items: [
          {
            n: "Nest Mini / Audio",
            c: 0,
            ex: [],
            ic: "home"
          },
          {
            n: "Nest Hub",
            c: 0,
            ex: [],
            ic: "home"
          }
        ]
      },
      {
        f: "Smart plugs and bulbs",
        ph: 2,
        items: [
          {
            n: "TP-Link Tapo / Kasa",
            c: 0,
            ex: [],
            ic: "home"
          },
          {
            n: "Amazon smart plug",
            c: 0,
            ex: [],
            ic: "home"
          },
          {
            n: "Philips Hue",
            c: 0,
            ex: [],
            ic: "home"
          },
          {
            n: "Wyze",
            c: 0,
            ex: [],
            ic: "home"
          }
        ]
      },
      {
        f: "Security cameras and CCTV",
        ph: 1,
        items: [
          {
            n: "Ring",
            c: 0,
            ex: [],
            ic: "home"
          },
          {
            n: "Blink",
            c: 0,
            ex: [],
            ic: "home"
          },
          {
            n: "Wyze",
            c: 0,
            ex: [],
            ic: "home"
          },
          {
            n: "TP-Link Tapo",
            c: 0,
            ex: [],
            ic: "home"
          },
          {
            n: "eufy",
            c: 0,
            ex: [],
            ic: "home"
          },
          {
            n: "Hikvision / Dahua CCTV (DVR/NVR)",
            c: 0,
            ex: [],
            ic: "home"
          }
        ]
      },
      {
        f: "Video doorbells",
        ph: 2,
        items: [
          {
            n: "Ring Doorbell",
            c: 0,
            ex: [],
            ic: "home"
          },
          {
            n: "Google Nest Doorbell",
            c: 0,
            ex: [],
            ic: "home"
          }
        ]
      },
      {
        f: "Matter and pairing",
        ph: 2,
        items: [
          {
            n: "Matter devices",
            c: 0,
            ex: [],
            ic: "home"
          }
        ]
      }
    ]
  },
  {
    d: "Keyboard / mouse / webcam",
    folders: [
      {
        f: "Keyboard",
        ph: 1,
        items: [
          {
            n: "USB keyboard not working on Windows 11",
            c: 0,
            ex: [],
            ic: "keyboard"
          },
          {
            n: "Wireless / Bluetooth keyboard",
            c: 0,
            ex: [],
            ic: "keyboard"
          },
          {
            n: "Logitech",
            c: 0,
            ex: [],
            ic: "keyboard"
          },
          {
            n: "Razer / Corsair",
            c: 0,
            ex: [],
            ic: "keyboard"
          }
        ]
      },
      {
        f: "Mouse",
        ph: 1,
        items: [
          {
            n: "USB mouse",
            c: 0,
            ex: [],
            ic: "keyboard"
          },
          {
            n: "Wireless / Bluetooth mouse",
            c: 0,
            ex: [],
            ic: "keyboard"
          },
          {
            n: "Logitech",
            c: 0,
            ex: [],
            ic: "keyboard"
          },
          {
            n: "Razer / Corsair",
            c: 0,
            ex: [],
            ic: "keyboard"
          }
        ]
      },
      {
        f: "Webcam",
        ph: 2,
        items: [
          {
            n: "USB webcam on Windows 11",
            c: 0,
            ex: [],
            ic: "cam"
          },
          {
            n: "Logitech webcam",
            c: 0,
            ex: [],
            ic: "cam"
          },
          {
            n: "Phone as webcam on Windows 11",
            c: 0,
            ex: [],
            ic: "cam"
          }
        ]
      }
    ]
  },
  {
    d: "Trending",
    note: "Hot Social Analytic 360 trends from Microsoft release health and tech news (checked Dec 5, 2026).",
    folders: [
      {
        f: "Hot right now",
        ph: 1,
        items: [
          {
            n: "Memory Integrity turned on by itself",
            c: 0,
            ex: [],
            p: [
              [
                null,
                [
                  {"t":"Memory Integrity turned on after the Windows 11 update: check it and the FPS impact","u":[]},
                  {"t":"Turn off Memory Integrity (Core isolation) on Windows 11","u":[]},
                  {"t":"\"A driver can't load on this device\" on Windows 11","u":[]},
                  {"t":"Memory Integrity greyed out: find and remove incompatible drivers on Windows 11","u":[]},
                  {"t":"Windows 11 PC crashes at boot after Memory Integrity was turned on","u":[]}
                ]
              ]
            ],
            ic: "shield",
            dev: "Windows 11 PC",
            since: "Oct 28, 2026",
            heat: 5,
            why: "The October preview and November update (KB5132061) switch Memory Integrity on for more PCs. Gamers see FPS drops and old drivers get blocked.",
            today: true
          },
          {
            n: "November update KB5132061 won't install",
            c: 0,
            ex: [],
            p: [
              [
                null,
                [
                  {"t":"Windows 11 KB5132061 error 0x800f0993","u":[]},
                  {"t":"Windows 11 KB5132061 error 0x80070306","u":[]},
                  {"t":"Windows 11 KB5132061 error 0x800f0989","u":[]},
                  {"t":"Windows 11 November update fails at 99% and rolls back","u":[]},
                  {"t":"Install KB5132061 manually from the Microsoft Update Catalog","u":[]}
                ]
              ]
            ],
            ic: "update",
            dev: "Windows 11 PC",
            since: "Nov 10, 2026",
            heat: 4,
            why: "Microsoft confirmed the November Patch Tuesday update fails on some PCs, often at 99%, with three error codes.",
            today: true
          },
          {
            n: "Windows 11 26H2 now installs itself",
            c: 0,
            ex: [],
            p: [
              [
                null,
                [
                  {"t":"Windows 11 26H2 installed by itself: what changed","u":[]},
                  {"t":"Stay on Windows 11 25H2 and block the 26H2 upgrade","u":[]},
                  {"t":"Windows 11 24H2 Home/Pro out of support: move to 26H2","u":[]},
                  {"t":"Problems after the automatic Windows 11 26H2 install: fixes","u":[]}
                ]
              ]
            ],
            ic: "update",
            dev: "Windows 11 PC",
            since: "Nov 18, 2026",
            heat: 4,
            why: "26H2 started auto-installing on eligible PCs, and 24H2 Home/Pro stopped getting updates on Oct 13, 2026."
          },
          {
            n: "USB headset / DAC no sound (Code 10)",
            c: 0,
            ex: [],
            p: [
              [
                null,
                [
                  {"t":"USB headset no sound after Windows 11 update (Code 10)","u":[]},
                  {"t":"USB DAC only works in stereo (8-channel / 3D audio broken) on Windows 11","u":[]},
                  {"t":"Get the November fix to restore USB audio on Windows 11","u":[]}
                ]
              ]
            ],
            ic: "sound",
            dev: "Windows 11 PC",
            since: "Sep 8, 2026",
            heat: 3,
            why: "A September update broke USB Audio Class 1.0 headsets and DACs. Fixed in KB5132061, but people still search it."
          },
          {
            n: "Secure Boot certificates expiring",
            c: 0,
            ex: [],
            p: [
              [
                null,
                [
                  {"t":"Check if your Windows 11 PC has the new 2023 Secure Boot certificates","u":[]},
                  {"t":"Secure Boot certificate update failed: update the motherboard BIOS","u":[]},
                  {"t":"PC won't boot after the Secure Boot certificate update","u":[]},
                  {"t":"Secure Boot shows Off or Unsupported in System Information","u":[]}
                ]
              ]
            ],
            ic: "shield",
            dev: "Windows 11 / 10 PC",
            since: "Jun 2026",
            heat: 3,
            why: "The 2011 Secure Boot certificates began expiring in June 2026. Some PCs need a BIOS update to take the new 2023 ones."
          }
        ]
      }
    ]
  }
];

export default topics;
