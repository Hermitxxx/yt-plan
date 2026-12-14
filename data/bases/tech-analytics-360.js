// Tech Analytics 360 topic base: devices, folders, items, apps and topic lists.
// d = device tab, f = folder, ph = phase, n = name, c = videos on the channel,
// ex = example uploaded titles, p = topic groups [[group, [{ t: title, u: uploaded titles, v: note }]]].
const topics = [
  {
    d: "iPhone",
    folders: [
      {
        f: "Main Accounts",
        ph: 1,
        dev: ["iPhone","Android","Computer","Watch","TV","Gaming"],
        items: [
          {
            n: "Apple Account",
            c: 40,
            ex: ["How to Sign In CapCut Using Apple ID | Login CapCut with Google Account","Fix CapCut “Apple ID Login Failed” Error on iPhone | Fix Capcut Login Problem","How to Change Phone Number on Apple ID iPhone | Update Apple ID Number","How to Enable Two-Factor Authentication for Apple ID on iPhone | Apple ID Security Settings"],
            apps: [
              {
                n: "iCloud",
                c: 42,
                ex: ["Apple Doesn’t Want You To Delete This From iCloud!","Fix “Sign in to iCloud to Back Up History. Tap Here for Instructions.” Error on WhatsApp on iPhone","How to Fix WhatsApp iCloud Backup Stuck on iPhone | WhatsApp Backup Not Completing","How To Sync Safari Web Browsing History to iCloud | Fix Safari Not Syncing With iCloud"],
                p: [
                  [
                    "Storage and backup",
                    [
                      {"t":"iCloud storage full","u":["How to Check iCloud Storage on iPhone | iCloud Storage Full Fix"],"v":"130K to 160K searches a month","r":"S","q":"icloud and iphone storage"},
                      {"t":"See what is using your iCloud storage","u":["How to Check iCloud Storage on iPhone | iCloud Storage Full Fix"],"v":"","r":"S","q":"icloud and iphone storage"},
                      {"t":"iCloud storage not going down after deleting","u":[],"v":"","r":"S","q":"icloud and iphone storage"},
                      {"t":"Free up iCloud storage without losing photos","u":["How to Delete Apps and Data Out of iCloud on iPhone | Free Up iCloud Storage","How to Fix iCloud Drive Taking Up Too Much Storage on iPhone | Free Up iCloud Space"],"v":"","r":"S","q":"how to icloud backup photos"},
                      {"t":"Delete old iCloud backups of old devices","u":["How to Delete iCloud Backup on iPhone | Find and Delete Unwanted backups"],"v":"","r":"S","q":"how to icloud backup"},
                      {"t":"Can't buy or upgrade iCloud storage","u":["How to Buy or Upgrade iCloud Storage on iPhone | Can't Buy iCloud Storage","How to Fix iCloud Says Your Storage Could Not Be Upgraded on iPhone"],"v":"","r":"S","q":"icloud and iphone storage"},
                      {"t":"iCloud Backup failed","u":["How to Fix iPhone Backup Failed for Not Enough Space in iCloud | iCloud Backup Failed","How to Fix iCloud Backup Not Working on iPhone | iCloud Backup Failed Solution","How to Fix “There Was a Problem Enabling iCloud Backup” on iPhone | iCloud Backup Failed","How to Fix Can't Backup on Mobile Data on iPhone | iCloud Backup Not Working","How to Fix The Last Backup Could Not Be Completed Because of Poor Network Conditions from iCloud"],"v":"130K to 160K a month","r":"S","q":"how to icloud backup"},
                      {"t":"iCloud backup stuck on \"estimating time remaining\"","u":[],"v":"","r":"S","q":"how to icloud backup"},
                      {"t":"\"iPhone not backed up\" notification keeps coming","u":[],"v":"","r":"W"},
                      {"t":"Choose which apps back up to iCloud","u":[],"v":"","r":"S","q":"how to icloud backup"},
                      {"t":"Restore from iCloud backup stuck or failed","u":["How to Fix iCloud Backups Not Restoring on iPhone | iCloud Restore Stuck or Failed"],"v":"","r":"S","q":"how to icloud backup"}
                    ]
                  ],
                  [
                    "New iPhone",
                    [
                      {"t":"Move everything to a new iPhone with iCloud","u":[],"v":"","r":"S","q":"how to icloud backup to new iphone"},
                      {"t":"Free temporary iCloud storage for a new iPhone","u":[],"v":"few people know it exists","r":"S","q":"how to icloud backup to new iphone"}
                    ]
                  ],
                  [
                    "Photos",
                    [
                      {"t":"iCloud Photos not syncing","u":["How to Solve Photos Are Not Showing in Gallery on iPhone | iCloud Photos Not Showing on iOS 18"],"v":"130K to 160K a month","r":"S","q":"how to icloud backup photos"},
                      {"t":"iCloud Photos upload stuck or paused","u":[],"v":"","r":"S","q":"how to icloud backup photos"},
                      {"t":"\"Unable to load photo\" error from iCloud","u":["Unable To Download There Was An Error While Downloading This Photo From iCloud","How to Fix \"Cannot Download Photo from iCloud\" on iPhone | iCloud Photos Not Downloading","Fix \"Unable to Load Photo – An Error Occurred\" on iPhone Photos App | iOS Photo Loading Issue","How to Fix Unable to Load Issues on iPhone Photos | Photos Cannot Load On iCloud Photos in iOS 18"],"v":"","r":"S","q":"how to icloud backup photos"},
                      {"t":"Blurry photos on iPhone (Optimize iPhone Storage)","u":[],"v":"","r":"O","q":"iphone icloud storage photos"},
                      {"t":"Delete photos from iPhone but keep them in iCloud","u":[],"v":"","r":"S","q":"how to icloud backup photos"},
                      {"t":"Turn off iCloud Photos without losing photos","u":[],"v":"","r":"S","q":"how to icloud backup photos"},
                      {"t":"Download all iCloud photos back to iPhone","u":[],"v":"","r":"S","q":"how to icloud backup"},
                      {"t":"Recover deleted photos from iCloud","u":[],"v":"","r":"S","q":"how to icloud backup photos"},
                      {"t":"Shared Album not showing photos","u":["Fix iCloud Shared Album not Showing All Photos on iPhone | Shared Album Photos Missing [Solved]"],"v":"","r":"O","q":"icloud shared album"},
                      {"t":"iCloud Shared Photo Library problems","u":[],"v":"","r":"S","q":"how to icloud backup photos"},
                      {"t":"Move iCloud photos to Google Photos","u":[],"v":"","r":"S","q":"how to icloud backup photos"}
                    ]
                  ],
                  [
                    "iCloud Drive and Files",
                    [
                      {"t":"iCloud Drive not syncing or stuck loading","u":["How to Fix iCloud Drive Loading Issue or iCloud Drive Stuck on Loading on iPhone"],"v":"","r":"S","q":"how to icloud sync"},
                      {"t":"Recover deleted iCloud Drive files","u":[],"v":"","r":"S","q":"icloud deleted messages"},
                      {"t":"Files stuck on \"waiting to upload\"","u":[],"v":"","r":"W"}
                    ]
                  ],
                  [
                    "Sync",
                    [
                      {"t":"Contacts, Calendar or Reminders not syncing","u":["How to Fix Contacts Not Syncing With iCloud on iPhone | Sync iPhone Contacts to iCloud","How to Solve iPhone Calendar Not Syncing with iCloud","How To Solve iPhone Contacts Not Syncing To iCloud | Fix iCloud Contacts Sync Issue"],"v":"","r":"O","q":"icloud calendar not syncing"},
                      {"t":"Recover deleted contacts from iCloud","u":[],"v":"","r":"S","q":"icloud contacts"},
                      {"t":"Notes not syncing with iCloud","u":[],"v":"","r":"S","q":"erase icloud from iphone"},
                      {"t":"Messages in iCloud stuck on syncing","u":[],"v":"","r":"S","q":"how to icloud sync"},
                      {"t":"Safari not syncing with iCloud","u":["How To Sync Safari Web Browsing History to iCloud | Fix Safari Not Syncing With iCloud"],"v":"","r":"S","q":"how to icloud sync"},
                      {"t":"Health data not syncing to iCloud","u":[],"v":"","r":"S","q":"how to icloud sync"},
                      {"t":"Voice Memos not syncing","u":[],"v":"","r":"W"}
                    ]
                  ],
                  [
                    "iCloud Mail",
                    [
                      {"t":"Create an iCloud email address","u":[],"v":"up about 98%","r":"S","q":"how to create icloud iphone 7 plus"},
                      {"t":"iCloud Mail not working","u":[],"v":"","r":"S","q":"erase icloud from iphone"},
                      {"t":"Not receiving emails because iCloud storage is full","u":[],"v":"","r":"S","q":"icloud and iphone storage"}
                    ]
                  ],
                  [
                    "iCloud+ privacy",
                    [
                      {"t":"Hide My Email, how to use it","u":[],"v":"","r":"S","q":"icloud cannot verify email address"},
                      {"t":"iCloud Private Relay not working, websites not loading","u":[],"v":"","r":"O","q":"icloud private relay"},
                      {"t":"Turn on Advanced Data Protection","u":["How to Enable Advanced Data Protection And Encrypt Your iCloud Data"],"v":"","r":"W"},
                      {"t":"Use your own email domain with iCloud+","u":[],"v":"","r":"W"}
                    ]
                  ],
                  [
                    "Settings",
                    [
                      {"t":"\"Cannot Connect to Server\" on iCloud","u":["How to Fix iCloud Verification Failed (There Was a Problem Connecting to the Server)"],"v":"","r":"S","q":"icloud can't connect to server"},
                      {"t":"iCloud settings greyed out","u":["How to Fix iCloud Settings Grayed Out on iPhone | Unable to Click iCloud Settings"],"v":"","r":"S","q":"icloud greyed out in iphone settings"},
                      {"t":"Turn off iCloud on iPhone without losing data","u":[],"v":"","r":"S","q":"icloud data"}
                    ]
                  ],
                  [
                    "Payment and billing (iCloud+ only)",
                    [
                      {"t":"\"Problem with your iCloud+ subscription payment\"","u":[],"v":"","r":"W"},
                      {"t":"iCloud storage payment declined","u":[],"v":"","r":"S","q":"icloud and iphone storage"},
                      {"t":"iCloud still charging an old expired card","u":[],"v":"","r":"W"},
                      {"t":"Cancel or downgrade iCloud+","u":[],"v":"","r":"W"},
                      {"t":"Get a refund for iCloud+","u":[],"v":"","r":"W"},
                      {"t":"Family Sharing iCloud storage billing","u":[],"v":"","r":"S","q":"icloud and iphone storage"}
                    ]
                  ]
                ]
              },
              {
                n: "App Store",
                c: 39,
                ex: ["FIX Roblox Installing Stuck Problem on iPhone | App Store ROBLOX install Problem SOLVED","How To Fix CapCut App Not Opening AFTER INSTALLING From App Store on iPhone","How to Fix “Unable to Install WhatsApp” on iPhone | WhatsApp Not Installing from App Store","How to Fix Can’t Download TikTok from App Store on iPhone"],
                p: [
                  [
                    "Country and region",
                    [
                      {"t":"Change App Store country or region","u":["How To Change Country Code On iPhone | Update iPhone Region & Apple ID Country","How To Change App Store Country | How To Change Region In App Store","How To Change App Store Country Location On iPhone | Change App Store region/country"],"v":"","r":"S","q":"app store can't change region"},
                      {"t":"Can't change country: store balance must be $0","u":[],"v":"people get stuck here","r":"S","q":"app store balance"},
                      {"t":"Can't change country: active subscriptions","u":[],"v":"","r":"S","q":"app store can't change region"},
                      {"t":"Can't change country: Family Sharing group","u":[],"v":"","r":"S","q":"app store can't change region"},
                      {"t":"Can't change country: pre-orders, rentals or pending refunds","u":[],"v":"","r":"S","q":"app store can't change region"},
                      {"t":"\"Not valid for use in this store\" error","u":["Fix \"Account Not in This Store\" error on the iPhone App Store | Your Account is Not Valid [Solved]"],"v":"up about 85%","r":"S","q":"app store"},
                      {"t":"\"This Apple Account has not yet been used with the App Store\"","u":[],"v":"up about 88%","r":"S","q":"app store apple"},
                      {"t":"Download apps not available in your country","u":["Solve This Item Is Not Available In Your Country (Finally) | Fix Apps Not Available in your region"],"v":"","r":"W"}
                    ]
                  ],
                  [
                    "Gift cards and balance",
                    [
                      {"t":"Redeem a gift card and check your balance","u":["How to Redeem Gift Card or Codes In The App Store | Apply Promo Codes And Redeem Gift Cards on iOS"],"v":"","r":"O","q":"app store gift card"},
                      {"t":"Gift card not working or \"already redeemed\"","u":["Fix Redeem iTunes gift card not working on App Store | Apple Gift Card Not Working"],"v":"","r":"O","q":"app store gift card"},
                      {"t":"Use up or clear a leftover store balance","u":[],"v":"","r":"S","q":"app store balance"}
                    ]
                  ],
                  [
                    "Downloads and updates",
                    [
                      {"t":"Apps not downloading or stuck on \"Waiting\"","u":["How to Fix Apps Not Downloading On App Store | Unable To Install Apps From App Store Problem","How to Fix Apps Are Waiting for Download Issue on iPhone | iOS Apps Stuck at Downloading","Fix iPhone Apps Not Downloading | Unable To Install Games and Apps from App Store"],"v":"","r":"W"},
                      {"t":"Apps not updating","u":["How To Fix iPhone App Store Not Updating Applications | App Store Update Error on iOS 18","Fix App Store Apps Not Updating on iPhone | Can't Update iPhone Apps"],"v":"","r":"W"},
                      {"t":"\"Verification Required\" when downloading free apps","u":["How To Fix Verification Required App Store Problem On iPhone | App Store Verification Error"],"v":"","r":"S","q":"app for iphone 6 to download free music offline"},
                      {"t":"\"Your purchase could not be completed\"","u":[],"v":"","r":"O","q":"app store your purchase couldn't be completed"},
                      {"t":"\"Cannot connect to App Store\"","u":["How To Fix Cannot Connect To App Store On iPhone | App Store Connection Error"],"v":"","r":"S","q":"app store cannot connect iphone x"},
                      {"t":"App Store blank or not loading","u":["How To Fix App Store Not Working On iPhone | Solve App Store Glitch on iOS"],"v":"","r":"S","q":"app store can't load"},
                      {"t":"Re-download apps you deleted or bought before","u":[],"v":"","r":"W"},
                      {"t":"Stop asking for a password on free downloads","u":["How To Download Apps Without Apple ID Password | Disable Password For Downloading Apps in App Store"],"v":"","r":"O","q":"app for iphone 6 to download free music offline"}
                    ]
                  ],
                  [
                    "Purchases",
                    [
                      {"t":"Charged but in-app purchase not received","u":[],"v":"","r":"W"},
                      {"t":"In-app purchase failed","u":[],"v":"","r":"S","q":"app store billing problem with previous purchase"},
                      {"t":"Restore purchases on a new iPhone","u":[],"v":"","r":"W"},
                      {"t":"See purchase history and hide purchases","u":["How To See App Purchase History on iPhone App Store | Check The Apps You Bought on iPhone"],"v":"","r":"W"},
                      {"t":"Turn off in-app purchases for a child (Screen Time)","u":[],"v":"","r":"W"}
                    ]
                  ]
                ]
              },
              {
                n: "Apple Pay & Wallet",
                c: 5,
                ex: ["How To Turn On Face ID for Wallet & Apple Pay on iPhone | Enable Face ID for Secure Payments","How to Add a Debit or Credit Card on iPhone | Set Up Apple Pay Easily","How To Fix Could not set up Apple pay Error in iPhone | Apple Pay services are currently unavailable","Fix \"Unable to Add Another Card\" in Apple Wallet | Can't Add Another Card to Apple Pay [Fixed]"],
                p: [
                  [
                    "Add a card and set up",
                    [
                      {"t":"Add a debit or credit card to Apple Pay","u":["How to Add a Debit or Credit Card on iPhone | Set Up Apple Pay Easily"],"v":"","r":"S","q":"apple card 3 cashback"},
                      {"t":"Can't add a card to Apple Pay","u":["How To Fix Can't Add Card to Apple Pay On iPhone | Card Adding Problem to Apple Pay [Solved]"],"v":"","r":"S","q":"apple card 3 cashback"},
                      {"t":"\"Unable to add another card\" (card device limit)","u":["Fix \"Unable to Add Another Card\" in Apple Wallet | Can't Add Another Card to Apple Pay [Fixed]"],"v":"","r":"S","q":"apple cash could not add card"},
                      {"t":"\"Could not set up Apple Pay\" or services unavailable","u":["How To Fix Could not set up Apple pay Error in iPhone | Apple Pay services are currently unavailable"],"v":"","r":"S","q":"apple cash apple pay"},
                      {"t":"Turn on Face ID for Wallet and Apple Pay","u":["How To Turn On Face ID for Wallet & Apple Pay on iPhone | Enable Face ID for Secure Payments"],"v":"","r":"S","q":"apple cash apple pay"},
                      {"t":"\"Could Not Add Card\" or \"Invalid Card\" error","u":[],"v":"","r":"S","q":"apple cash could not add card"},
                      {"t":"Card verification not available, bank code not coming","u":[],"v":"","r":"O","q":"apple pay cannot verify card"},
                      {"t":"Check if your bank supports Apple Pay","u":[],"v":"","r":"S","q":"apple cash apple pay"}
                    ]
                  ],
                  [
                    "Paying",
                    [
                      {"t":"Apple Pay declined in a store","u":[],"v":"","r":"S","q":"apple cash apple pay"},
                      {"t":"Double-click side button not opening Apple Pay","u":[],"v":"","r":"S","q":"apple cash apple pay"},
                      {"t":"Apple Pay not working online or in apps","u":[],"v":"","r":"S","q":"apple cash apple pay"},
                      {"t":"Change your default card","u":[],"v":"","r":"S","q":"apple pay default card"},
                      {"t":"Express Transit card not working","u":[],"v":"","r":"O","q":"apple pay express transit"}
                    ]
                  ],
                  [
                    "Apple Cash and Apple Card (US only)",
                    [
                      {"t":"Set up Apple Cash","u":[],"v":"","r":"S","q":"apple bottom jeans johnny cash"},
                      {"t":"Apple Cash transfer to bank pending or failed","u":[],"v":"","r":"S","q":"apple bottom jeans johnny cash"},
                      {"t":"Apple Cash locked, verify your identity","u":[],"v":"","r":"S","q":"apple bottom jeans johnny cash"},
                      {"t":"Send money in Messages not working","u":[],"v":"","r":"S","q":"apple cash how to send money"},
                      {"t":"Apple Card payment and balance problems","u":[],"v":"","r":"S","q":"apple card 3 cashback"}
                    ]
                  ],
                  [
                    "Wallet passes and ID",
                    [
                      {"t":"Add boarding passes and tickets to Wallet","u":[],"v":"","r":"S","q":"apple wallet add card"},
                      {"t":"Add your ID or driver's license to Wallet","u":[],"v":"","r":"S","q":"apple wallet add card"},
                      {"t":"Wallet passes disappeared after an update","u":[],"v":"","r":"S","q":"apple wallet boarding pass"}
                    ]
                  ],
                  [
                    "Security",
                    [
                      {"t":"Lost iPhone, remove cards from Apple Pay remotely","u":[],"v":"","r":"S","q":"apple card 3 cashback"},
                      {"t":"Unknown Apple Pay transaction, how to dispute it","u":[],"v":"","r":"S","q":"apple cash apple pay"},
                      {"t":"Remove a card from Apple Wallet","u":[],"v":"","r":"S","q":"apple card 3 cashback"}
                    ]
                  ]
                ]
              },
              {
                n: "iMessage",
                c: 36,
                ex: ["They Blocked You? Here’s How To Still Text Them on iMessage","How to Use Siri to Send Text Message on iPhone | Send iMessage With Siri","How to React to a Message on iPhone | iMessage Tapback Guide","How to Reply to a Specific Message on iPhone | iMessage & SMS Guide"],
                p: [
                  [
                    "Activation and setup",
                    [
                      {"t":"iMessage waiting for activation","u":["How to Fix iMessage Waiting for Activation on iPhone | iMessage Not Activating Fix"],"v":"","r":"S","q":"how to imessage activation"},
                      {"t":"iMessage activation error","u":["How to Fix iMessage Activation Error on iPhone | iMessage Not Activating Fix"],"v":"","r":"S","q":"20 questions imessage game"},
                      {"t":"\"This phone number cannot be used by iMessage\"","u":["Fix \"This Phone Number Cannot Be Used by iMessage\" Error on iPhone | iMessage Activation Issue"],"v":"","r":"S","q":"imessage can't add phone number"},
                      {"t":"\"Your carrier may charge for SMS\" alert","u":["Fix \"Your Carrier May Charge for SMS\" Message on iPhone | Stop iMessage Activation Alert"],"v":"","r":"O","q":"imessage your carrier may charge for sms messages used to activate imessage"},
                      {"t":"Activate iMessage with your phone number, not email","u":["Activate iMessage and Facetime With Phone Number | Set Up Phone Number For iMessage and Facetime","How to Change Email to Phone Number in iMessage on iPhone | iMessage Fix"],"v":"","r":"S","q":"how to imessage activation"},
                      {"t":"iMessage and FaceTime greyed out","u":["FaceTime and iMessage Grayed Out on iPhone | Easy Fixes to Restore Functionality"],"v":"","r":"O","q":"activar imessage en facetime"},
                      {"t":"iMessage not activating after a new SIM or eSIM","u":[],"v":"","r":"S","q":"how to imessage activation"},
                      {"t":"Switched to Android, texts not coming (deregister your number)","u":[],"v":"","r":"O","q":"imessage vs android messages"},
                      {"t":"Switched from Android to iPhone, texts not arriving","u":[],"v":"","r":"O","q":"imessage vs android messages"}
                    ]
                  ],
                  [
                    "Sending and delivery",
                    [
                      {"t":"iMessage \"Not Delivered\"","u":["How to Fix iMessage Not Delivered Issue on iPhone | Solve Not Delivered Problem on iOS Message App"],"v":"","r":"S","q":"20 questions imessage game"},
                      {"t":"iMessage sent as a text message","u":["Fix iMessage Sent as Text Message on iPhone"],"v":"","r":"S","q":"imessage can't send message"},
                      {"t":"Switch between iMessage and SMS","u":["How to Enable SMS on iPhone | Turn on Text Message on iOS | Get Back to SMS from iMessage on iPhone","How to Switch Back to iMessage from Text Message on iPhone | Change Your Text Message to iMessage"],"v":"","r":"S","q":"imessage not syncing between mac and iphone"},
                      {"t":"Can't send pictures to Android","u":["How to Fix iPhone Can't Send Pictures to Android | MMS & iMessage Fix"],"v":"","r":"O","q":"imessage can't send message"},
                      {"t":"Pictures not sending in Messages","u":["How to Fix Picture Not Sending on iPhone from Messages App | Troubleshoot iMessage Picture Issues"],"v":"","r":"S","q":"imessage can't send message"},
                      {"t":"Can't send videos on iMessage","u":["How to Fix Can’t Send Video on iMessage | Resolve Video Sending Issues on iPhone"],"v":"","r":"S","q":"imessage can't add phone number"},
                      {"t":"Pictures not downloading or loading in iMessage","u":["How To Fix Can’t download pictures from iMessage on iPhone | Pictures Won't Download in iMessage","iPhone Photos Not Showing Up In iMessages on iPhone | Solve iMessage Image not Loading Issue"],"v":"","r":"S","q":"imessage can't send pictures"},
                      {"t":"iMessage sending low quality photos","u":["How To Fix iMessage Sending Low Quality Image on iPhone | Send High Quality Photos on iMessage"],"v":"","r":"S","q":"imessage can't send message"},
                      {"t":"Turn on RCS messaging with Android, and fix it when it fails","u":[],"v":"","r":"W"},
                      {"t":"Edit or unsend a message not working","u":[],"v":"","r":"O","q":"imessage unsend messages"},
                      {"t":"Schedule a message with Send Later","u":[],"v":"","r":"S","q":"imessage can't send message"},
                      {"t":"Send messages by satellite with no signal","u":[],"v":"","r":"S","q":"imessage can't send message"}
                    ]
                  ],
                  [
                    "Notifications",
                    [
                      {"t":"iMessage notifications not working","u":["Fix FaceTime and iMessage Notification Problems on iPhone | No Alerts or Delayed Notifications"],"v":"","r":"S","q":"20 questions imessage game"},
                      {"t":"Messages silenced by Focus, use \"Notify Anyway\"","u":[],"v":"","r":"W"}
                    ]
                  ],
                  [
                    "Privacy and blocking",
                    [
                      {"t":"Check if someone blocked you on iMessage","u":["How to Check Who Blocked You on iMessage | Find Out If Someone Blocked You"],"v":"","r":"S","q":"how to imessage someone"},
                      {"t":"Text someone who blocked you","u":["They Blocked You? Here’s How To Still Text Them on iMessage"],"v":"","r":"O","q":"imessage when someone blocks you"},
                      {"t":"Turn off read receipts","u":["How to Turn Off Read Receipts on iPhone | Disable iMessage Read Receipts"],"v":"","r":"O","q":"imessage read receipt"},
                      {"t":"Hide your number when sending iMessages","u":["How to Send iMessages Without Showing Your Number on iPhone | Hide Caller ID"],"v":"","r":"W"},
                      {"t":"Lock the Messages app","u":["How to Lock Message Apps on iPhone | Lock iMessage Apps for Privacy"],"v":"","r":"S","q":"i message ပို့နည်း"},
                      {"t":"Filter unknown senders and screen spam texts","u":[],"v":"","r":"O","q":"imessage unknown senders"}
                    ]
                  ],
                  [
                    "Messages and history",
                    [
                      {"t":"Recover deleted messages","u":["How to Recover Deleted Messages on iPhone | Restore Texts & iMessages"],"v":"","r":"W"},
                      {"t":"Recently Deleted not showing in Messages","u":["iPhone Not Showing Recently Deleted Option on iMessage"],"v":"","r":"O","q":"imessage messages not showing up"},
                      {"t":"Find hidden messages","u":["How to Find Hidden Messages on iPhone iMessage | Show Hidden Texts on iMessage App"],"v":"","r":"O","q":"imessage hidden text"},
                      {"t":"Messages showing numbers instead of contact names","u":["Fix iPhone Messages & iMessage Showing Only Numbers | Contact Name Missing on iPhone"],"v":"","r":"O","q":"imessage email instead of number"},
                      {"t":"iMessage search not working","u":["how to fix iMessage Search Not Working on iPhone After iOS 17"],"v":"","r":"S","q":"20 questions imessage game"},
                      {"t":"Messages \"syncing paused\"","u":["How to Fix Syncing Paused on iPhone iOS iMessage | Sync issues on iMessage"],"v":"","r":"W"},
                      {"t":"Get iMessages on two iPhones","u":["How to Receive iMessages on Two iPhones | Sync Messages Across Devices"],"v":"","r":"O","q":"imessage you can receive imessages to and reply from"},
                      {"t":"Forward a text to another iPhone","u":["How to Forward Text Messages to Another iPhone | Send SMS & iMessages Easily"],"v":"","r":"W"},
                      {"t":"Delete photos in iMessage","u":["How to Delete Photos in iMessage | Remove Sent & Received Images on iPhone"],"v":"","r":"O","q":"imessage can't send pictures"}
                    ]
                  ],
                  [
                    "Groups and features",
                    [
                      {"t":"Check In not available in Messages","u":["How To Fix iMessage Check-In Is Not Available issues on iPhone"],"v":"","r":"W"},
                      {"t":"Location not available in Messages","u":["Fix 'Location Not Available on Message' Issue on iPhone | Troubleshoot iMessage Location Sharing"],"v":"","r":"W"},
                      {"t":"Can't leave a group chat (option greyed out), remove someone","u":[],"v":"","r":"O","q":"imessage group chat"},
                      {"t":"Verification codes auto-fill and auto-delete","u":[],"v":"","r":"W"},
                      {"t":"Send with Siri","u":["How to Use Siri to Send Text Message on iPhone | Send iMessage With Siri"],"v":"","r":"S","q":"imessage can't send message"},
                      {"t":"Tapback reactions","u":["How to React to a Message on iPhone | iMessage Tapback Guide"],"v":"","r":"O","q":"imessage reaction sounds"},
                      {"t":"Reply to a specific message","u":["How to Reply to a Specific Message on iPhone | iMessage & SMS Guide"],"v":"","r":"O","q":"imessage reply to specific message"},
                      {"t":"Live stickers, Memoji and text effects","u":["How to Send Live Stickers in iMessage on iPhone","How to Send Memoji in iMessages on iPhone","How to Use or Send Text Effects on iMessage with iOS 18 Update"],"v":"","r":"O","q":"imessage text effects"}
                    ]
                  ]
                ]
              },
              {
                n: "FaceTime",
                c: 54,
                ex: ["How to Fix FaceTime Calls Dropping or Disconnecting Randomly on iPhone | FaceTime Hanging Up Issue","How to Activate FaceTime with Phone Number on iPhone | Fix FaceTime Activation Issue","How To Fix FaceTime Camera Not Working on iPhone | FaceTime Video Issues","How to Fix FaceTime Icon Grayed Out for Contact on iPhone | FaceTime Not Available for Contact"],
                p: [
                  [
                    "Activation and setup",
                    [
                      {"t":"Set up and activate FaceTime","u":["How to Activate FaceTime on iPhone | Set Up FaceTime on Any iPhone"],"v":"","r":"S","q":"can facetime be used on android"},
                      {"t":"Activate FaceTime with your phone number","u":["How to Activate FaceTime with Phone Number on iPhone | Fix FaceTime Activation Issue","How to Activate FaceTime with Phone Number on iPhone | Set Up FaceTime with Phone"],"v":"","r":"S","q":"facetime activation unsuccessful"},
                      {"t":"FaceTime waiting for activation","u":["How To Fix Facetime Waiting For Activation Error on iPhone With iOS 16"],"v":"","r":"O","q":"facetime activation unsuccessful"},
                      {"t":"FaceTime stuck on \"Waiting for Verification\"","u":["How to Fix FaceTime Stuck on \"Waiting for Verification\" on iPhone"],"v":"","r":"W"},
                      {"t":"\"An error occurred during activation\"","u":["How To Fix \"An error occurred during activation\" On FaceTime | FaceTime Activation Issue [Solved]"],"v":"","r":"W"},
                      {"t":"\"Unable to contact the FaceTime server\"","u":["Fix unable to contact the Facetime server Error on iPhone iOS 16"],"v":"","r":"O","q":"facetime eye contact"},
                      {"t":"Phone number missing in FaceTime settings","u":["How To Fix Phone Number Missing In FaceTime Settings on iPhone"],"v":"","r":"O","q":"facetime cannot activate phone number"},
                      {"t":"Remove a phone number from FaceTime","u":["How to Remove Phone Number from FaceTime on iPhone | Unlink Phone Number from FaceTime"],"v":"","r":"O","q":"facetime cannot activate phone number"},
                      {"t":"Call with your email instead of number","u":["How to Make FaceTime Calls Using Email on iPhone | FaceTime with Email ID"],"v":"","r":"W"},
                      {"t":"Reset FaceTime","u":["How to Reset FaceTime on iPhone | Fix FaceTime Not Working"],"v":"","r":"S","q":"can facetime be used on android"},
                      {"t":"FaceTime not working with Dual SIM (remove the inactive SIM)","u":[],"v":"","r":"O","q":"facetime dual camera"},
                      {"t":"FaceTime missing in countries where it is blocked","u":[],"v":"","r":"O","q":"facetime blocked"}
                    ]
                  ],
                  [
                    "FaceTime missing or unavailable",
                    [
                      {"t":"FaceTime unavailable","u":["How to Fix Facetime Unavailable Issue on iPhone | Facetime Icon Not Showing Solved on iOS","How To Fix Facetime Unavailable Issue on iPhone With iOS 16"],"v":"","r":"S","q":"can facetime be used on android"},
                      {"t":"FaceTime app missing from iPhone or Home Screen","u":["How to Fix FaceTime Not Showing on iPhone | FaceTime App Missing on iPhone","How to Fix FaceTime App Not Showing on Home Screen on iPhone | Missing FaceTime App"],"v":"","r":"O","q":"facetime green screen"},
                      {"t":"FaceTime icon greyed out for a contact","u":["How to Fix FaceTime Icon Grayed Out for Contact on iPhone | FaceTime Not Available for Contact"],"v":"","r":"O","q":"facetime eye contact"},
                      {"t":"\"Choose another phone number or email address to call\"","u":["Fix \"Choose Another Phone Number or Email Address to Call\" on FaceTime"],"v":"","r":"O","q":"facetime cannot activate phone number"},
                      {"t":"FaceTime keeps crashing or won't open","u":["How to Fix FaceTime App Keeps Crashing on iPhone | FaceTime Not Opening or Freezing"],"v":"","r":"W"}
                    ]
                  ],
                  [
                    "Calls not working",
                    [
                      {"t":"FaceTime not working","u":["How to Fix FaceTime Not Working on iPhone | FaceTime Call Issues Solved"],"v":"","r":"S","q":"can facetime be used on android"},
                      {"t":"FaceTime video call not working","u":["How to Fix FaceTime Video Call Not Working on iPhone | FaceTime Issues Solved"],"v":"","r":"S","q":"can facetime calls be traced"},
                      {"t":"FaceTime calls dropping","u":["How to Fix FaceTime Calls Dropping or Disconnecting Randomly on iPhone | FaceTime Hanging Up Issue"],"v":"","r":"S","q":"can facetime calls be traced"},
                      {"t":"\"Connection Unstable\" or poor connection","u":["How to Fix \"Connection Unstable\" in Facetime iPhone | Facetime Slow Internet Issue Solved on iOS","How To Fix Facetime poor Internet connection on iPhone | Solve Facetime call loading issue"],"v":"","r":"W"},
                      {"t":"FaceTime loading or lag","u":["How to Fix Loading/Delay Issues on FaceTime Calls on iPhone | Improve FaceTime Performance"],"v":"","r":"W"},
                      {"t":"Rings but the call never connects","u":[],"v":"","r":"W"},
                      {"t":"\"Audio and video paused\" message","u":[],"v":"","r":"W"}
                    ]
                  ],
                  [
                    "Camera and sound",
                    [
                      {"t":"FaceTime camera not working","u":["How To Fix FaceTime Camera Not Working on iPhone | FaceTime Video Issues"],"v":"","r":"S","q":"can facetime be used on android"},
                      {"t":"Microphone not working","u":["How to Fix Microphone Not Working on FaceTime on iPhone | FaceTime Audio Issues"],"v":"","r":"W"},
                      {"t":"No sound on FaceTime","u":["How to Fix FaceTime Audio Call Not Working on iPhone | FaceTime Sound Issues","How to Fix FaceTime Audio Issue on iPhone | No Sound on FaceTime"],"v":"","r":"S","q":"can facetime be used on android"},
                      {"t":"FaceTime too loud","u":["How to Fix Facetime Volume Too Loud on iPhone | Facetime Sound Too Loud Solved on iOS"],"v":"","r":"O","q":"facetime hang up sound loud"},
                      {"t":"Portrait mode blur","u":["How to Turn on/off Portrait Mode on Facetime in iPhone | Blur Background With Portrait Mode"],"v":"","r":"W"},
                      {"t":"Eye contact correction","u":["How to Fake Eye Contact on FaceTime on iPhone | Enable FaceTime Eye Contact Correction"],"v":"","r":"O","q":"facetime eye contact"}
                    ]
                  ],
                  [
                    "Calling people",
                    [
                      {"t":"Use FaceTime with Android or Windows users (call link)","u":["How to Use Apple's Facetime on Android Phone | Open Facetime on Android | iPhone to Android"],"v":"","r":"S","q":"can facetime be used on android"},
                      {"t":"Group FaceTime call","u":["How To Add Multiple People on FaceTime Call on iPhone | How to Do a Conference Call"],"v":"","r":"S","q":"can facetime calls be traced"},
                      {"t":"Leave a video message when no one answers","u":[],"v":"","r":"W"},
                      {"t":"Stop FaceTime calls ringing on your iPad or Mac","u":[],"v":"","r":"S","q":"can facetime calls be traced"}
                    ]
                  ],
                  [
                    "Screen share and SharePlay",
                    [
                      {"t":"Share your screen on FaceTime","u":["How to Share Screen on FaceTime Call on iPhone | Screen Sharing in FaceTime"],"v":"","r":"O","q":"facetime green screen"},
                      {"t":"Screen share greyed out","u":["How to Fix FaceTime Screen Share Greyed Out | Screen Sharing Not Working on iPhone","How to Fix facetime Screen Share Grayed out Issue on iPhone | Facetime Screen is Unavailable on iOS"],"v":"","r":"O","q":"facetime screen share"},
                      {"t":"Turn SharePlay on or off","u":["How to Turn on/turn Off Shareplay in iPhone Facetime | Set-up Shareplay in Facetime iOS"],"v":"","r":"W"},
                      {"t":"SharePlay not working","u":[],"v":"","r":"W"}
                    ]
                  ],
                  [
                    "Privacy and blocking",
                    [
                      {"t":"Block FaceTime calls","u":["How to Block FaceTime Calls on iPhone | Stop Unwanted Calls Easily"],"v":"","r":"S","q":"can facetime calls be traced"},
                      {"t":"Unblock someone on FaceTime","u":["How To Unblock Someone on FaceTime on iPhone | Remove Blocked Contacts on FaceTime"],"v":"","r":"O","q":"facetime unavailable when calling someone"},
                      {"t":"Silence unknown FaceTime callers","u":["How to Silence Unknown FaceTime Callers on iPhone | Block Spam FaceTime Calls"],"v":"","r":"W"},
                      {"t":"Allow FaceTime from contacts only","u":["How to Allow FaceTime from Contacts Only on iPhone | Block Unknown FaceTime Calls"],"v":"","r":"O","q":"facetime eye contact"}
                    ]
                  ],
                  [
                    "Features and history",
                    [
                      {"t":"FaceTime Live Photos not saving","u":["How To Fix FaceTime Photos Not Showing | FaceTime Photos Not Saving on iPhone","Fix Issue Where You Cannot Take Live Photos During FaceTime Call | Enable FaceTime Live Photos","How To Turn On Or Off Live Photos on FaceTime on iPhone | Enable or Disable FaceTime Live Photos"],"v":"","r":"W"},
                      {"t":"FaceTime call history: check or delete","u":["How to Check FaceTime Call History on iPhone | View Your Call Logs Easily","How to Delete FaceTime Call History on iPhone | Clear FaceTime History"],"v":"","r":"S","q":"can facetime calls be traced"},
                      {"t":"Change FaceTime ringtone","u":["How to Change FaceTime Ringtone on iPhone | Customize Your Call Sound"],"v":"","r":"O","q":"facetime ringtone"},
                      {"t":"FaceTime profile picture","u":["How to Set Facetime Profile Picture on iPhone | Change/Remove Profile Picture iOS"],"v":"","r":"W"},
                      {"t":"Change someone's name on FaceTime","u":["How to Change Someone’s Name on FaceTime on iPhone"],"v":"","r":"W"},
                      {"t":"Turn off FaceTime notifications","u":["How To Turn Off FaceTime Notifications on iPhone | Disable FaceTime Alerts"],"v":"","r":"O","q":"facetime notification"},
                      {"t":"FaceTime notifications not working","u":["How to Fix Facetime Notifications Not Working on iPhone | Facetime Notifications Issue"],"v":"","r":"S","q":"can facetime be used on android"},
                      {"t":"Record a FaceTime call with sound","u":[],"v":"","r":"S","q":"can facetime calls be traced"}
                    ]
                  ]
                ]
              },
              {
                n: "Apple Music",
                c: 6,
                ex: ["Apple Music Automix Not Working? Here’s How to Solve It (iOS 26)","How to Fix Apple Music Not Working on iPhone 8 Plus","How to Fix Songs Keep Pausing on iPhone | Apple Music Keeps Pausing on iPhone","How to Enable Crossfade Between Songs in Apple Music on iOS 17"],
                p: [
                  [
                    "Subscription and account",
                    [
                      {"t":"Get an Apple Music free trial or device offer","u":[],"v":"","r":"S","q":"apple music"},
                      {"t":"Cancel Apple Music subscription","u":[],"v":"","r":"S","q":"apple music"},
                      {"t":"Apple Music student plan verification not working","u":[],"v":"","r":"S","q":"apple music"},
                      {"t":"Switch to a Family plan or Apple One","u":[],"v":"","r":"O","q":"apple music family plan"},
                      {"t":"\"Subscription required\" even though you're subscribed","u":[],"v":"","r":"W"}
                    ]
                  ],
                  [
                    "Library and sync",
                    [
                      {"t":"Sync Library missing or library not syncing","u":[],"v":"","r":"O","q":"apple music not syncing library"},
                      {"t":"Songs disappeared from your library","u":[],"v":"","r":"W"},
                      {"t":"Songs greyed out or not available in your country","u":[],"v":"","r":"W"},
                      {"t":"Downloaded songs not playing offline or disappearing","u":[],"v":"","r":"O","q":"apple music can't download songs"},
                      {"t":"Recover deleted playlists","u":[],"v":"","r":"W"},
                      {"t":"Move playlists from Spotify to Apple Music","u":[],"v":"","r":"S","q":"apple music"}
                    ]
                  ],
                  [
                    "Playback problems",
                    [
                      {"t":"Apple Music not working","u":["How to Fix Apple Music Not Working on iPhone 8 Plus"],"v":"","r":"S","q":"apple music"},
                      {"t":"Songs keep pausing","u":["How to Fix Songs Keep Pausing on iPhone | Apple Music Keeps Pausing on iPhone"],"v":"","r":"O","q":"apple music keeps pausing"},
                      {"t":"\"The operation could not be completed\" error","u":["How to Fix Apple Music The Operation Could Not Be Completed Error","Fix \"The Operation Could not be Completed\" error in Apple Music | An Unknown Error Occurred (12171)"],"v":"","r":"W"},
                      {"t":"Lyrics not showing","u":[],"v":"","r":"S","q":"apple music halftime show"},
                      {"t":"Apple Music not working in CarPlay","u":[],"v":"","r":"S","q":"apple music"},
                      {"t":"Lossless or Dolby Atmos not working","u":[],"v":"","r":"O","q":"apple music dolby atmos"}
                    ]
                  ],
                  [
                    "Mixing features",
                    [
                      {"t":"Automix not working","u":["Apple Music Automix Not Working? Here’s How to Solve It (iOS 26)"],"v":"","r":"O","q":"apple music automix"},
                      {"t":"Turn on Crossfade","u":["How to Enable Crossfade Between Songs in Apple Music on iOS 17"],"v":"","r":"O","q":"apple music crossfade"}
                    ]
                  ],
                  [
                    "iTunes Store",
                    [
                      {"t":"iTunes Store app not working","u":["iTunes App Not Working on iPhone | Fix iTunes App Issues on iPhone"],"v":"","r":"W"},
                      {"t":"\"Cannot connect to iTunes Store\"","u":["How To Fix Cannot Connect To iTunes Store Error | Resolve iTunes Store Connectivity Issue"],"v":"","r":"O","q":"apple music cannot connect"},
                      {"t":"Purchased songs missing, download them again","u":[],"v":"","r":"O","q":"apple music can't download songs"}
                    ]
                  ]
                ]
              },
              {
                n: "Apple TV",
                c: 0,
                ex: [],
                p: [
                  [
                    "Subscription and account",
                    [
                      {"t":"Get an Apple TV free trial or device offer","u":[],"v":"","r":"S","q":"add apple tv remote to iphone"},
                      {"t":"Cancel Apple TV subscription","u":[],"v":"","r":"S","q":"add apple tv remote to iphone"},
                      {"t":"Charged for Apple TV or a channel you didn't sign up for","u":[],"v":"","r":"S","q":"add apple tv remote to iphone"},
                      {"t":"Cancel Apple TV Channels (Paramount+, Starz and others)","u":[],"v":"","r":"S","q":"add apple tv remote to iphone"},
                      {"t":"Share Apple TV with Family Sharing","u":[],"v":"","r":"S","q":"add apple tv remote to iphone"},
                      {"t":"Subscribe to or cancel MLS Season Pass","u":[],"v":"","r":"W"}
                    ]
                  ],
                  [
                    "Watching problems",
                    [
                      {"t":"Apple TV app not working or not loading on iPhone","u":[],"v":"","r":"S","q":"add apple tv remote to iphone"},
                      {"t":"\"Not available in your region\" or video won't play","u":[],"v":"","r":"O","q":"apple watch ecg app not available in your region"},
                      {"t":"Downloads not working or downloaded movies disappeared","u":[],"v":"","r":"W"},
                      {"t":"Bought or rented movies missing from your library","u":[],"v":"","r":"W"},
                      {"t":"Rental expired sooner than expected (how rentals work)","u":[],"v":"","r":"W"},
                      {"t":"Subtitles or audio language not working","u":[],"v":"","r":"W"}
                    ]
                  ],
                  [
                    "iPhone with your TV",
                    [
                      {"t":"AirPlay from iPhone to TV not working","u":[],"v":"","r":"S","q":"add apple tv remote to iphone"},
                      {"t":"Apple TV Remote on iPhone not working","u":[],"v":"","r":"S","q":"add apple tv remote to iphone"}
                    ]
                  ],
                  [
                    "Settings and controls",
                    [
                      {"t":"Set parental controls on the Apple TV app","u":[],"v":"","r":"S","q":"add apple tv remote to iphone"}
                    ]
                  ]
                ]
              },
              {
                n: "Find My",
                c: 12,
                ex: ["How to Find My One Lost Air Buds | Here’s How to Find Them Using Your iPhone or Android!","How To Find My Parked Car with Apple Maps on iPhone | Locate Your Car Easily","How to Use Find My iPhone to Track Your Lost Device | Track lost iPhone using Find My","How to Solve Find My Unavailable | Unable to Connect to Server Issues"],
                p: [
                  [
                    "Activation Lock",
                    [
                      {"t":"Bought a used iPhone with Activation Lock, what to do","u":"Activation Lock about 79K a month, up about 49%","v":"","r":"S","q":"activation lock"},
                      {"t":"Ask Apple to remove Activation Lock with proof of purchase","u":[],"v":"","r":"S","q":"activation lock"},
                      {"t":"Remove Activation Lock before selling or giving away your iPhone","u":[],"v":"","r":"S","q":"activation lock"},
                      {"t":"\"iPhone Locked to Owner\" screen, what it means","u":[],"v":"","r":"S","q":"activation lock prevents anyone who is not the owner from using this apple watch"}
                    ]
                  ],
                  [
                    "Set up and settings",
                    [
                      {"t":"Turn on Find My iPhone","u":["How to Turn On Find My iPhone | Must Enable This Setting | Set Up Find My on iPhone"],"v":"","r":"S","q":"airtag precision finding"},
                      {"t":"Turn off Find My iPhone","u":["How To Turn Off/Disable Find My iPhone | Turn On/Off Find My on iPhone"],"v":"","r":"S","q":"airtag precision finding"},
                      {"t":"Can't turn off Find My (greyed out)","u":["Fix Cannot Turn Off Find My iPhone Greyed Out | Gray Out Issues on Find My iPhone","How to Fix Find My iPhone Grayout Issue | Solve Find My iPhone Not Working Problem"],"v":"","r":"S","q":"can i find my iphone if it's turned off"},
                      {"t":"Turn off Find My without the password (what to do)","u":[],"v":"","r":"S","q":"can i find my iphone if it's turned off"}
                    ]
                  ],
                  [
                    "Lost or stolen iPhone",
                    [
                      {"t":"Track a lost iPhone with Find My","u":["How to Use Find My iPhone to Track Your Lost Device | Track lost iPhone using Find My"],"v":"","r":"S","q":"find my iphone disabled on lost phone"},
                      {"t":"Find a lost iPhone from an Android phone","u":["How to Find My Lost iPhone from Android Device | Use Android to Track Lost iPhone"],"v":"","r":"S","q":"airtag for android phone"},
                      {"t":"Mark iPhone as lost (Lost Mode)","u":[],"v":"","r":"O","q":"airtag lost mode"},
                      {"t":"Erase a stolen iPhone remotely","u":[],"v":"","r":"W"},
                      {"t":"Turn on Stolen Device Protection","u":[],"v":"","r":"O","q":"find my iphone is required while stolen device protection is turned on"},
                      {"t":"Find a lost iPhone that is turned off or dead","u":[],"v":"","r":"S","q":"can i find my iphone if it's turned off"}
                    ]
                  ],
                  [
                    "Find My not working",
                    [
                      {"t":"Find My not working","u":["How to Fix Find My iPhone Not Working | Resolve Find My App Issues on iOS"],"v":"","r":"S","q":"airtag precision finding"},
                      {"t":"Find My unavailable or \"unable to connect to server\"","u":["How to Solve Find My Unavailable | Unable to Connect to Server Issues"],"v":"","r":"S","q":"airtag unable to connect"},
                      {"t":"Find My not updating location","u":["Find My iPhone Not Updating Location Error on iPhone | Location update issues on iPhone"],"v":"","r":"S","q":"airtag location not updating"},
                      {"t":"\"No location found\"","u":["Find My Says No Location Found on iPhone | Fix Can't Find My iPhone"],"v":"","r":"S","q":"airtag cannot be found"},
                      {"t":"Remove an old device from Find My","u":[],"v":"","r":"S","q":"find my device"}
                    ]
                  ],
                  [
                    "Location sharing",
                    [
                      {"t":"\"Share My Location unavailable\"","u":["How to Fix \"Share My Location Unavailable, Please Try Again Later\" on iPhone","How to Fix Share Location Unavailable on iPhone | Share My Location Not Working on iOS 18"],"v":"","r":"S","q":"find my can't share location"},
                      {"t":"Share your location with someone","u":["How to Share Your Current Location Easily on iPhone | Step-by-Step Guide to Location Sharing"],"v":"","r":"S","q":"find my can't share location"},
                      {"t":"Someone's location not updating in Find My","u":[],"v":"","r":"S","q":"airtag location not updating"},
                      {"t":"Stop sharing location without them knowing (what they see)","u":[],"v":"","r":"S","q":"find my can't see friends location"}
                    ]
                  ],
                  [
                    "AirTag and items",
                    [
                      {"t":"Set up an AirTag","u":[],"v":"","r":"S","q":"airtag"},
                      {"t":"AirTag not showing location or not updating","u":[],"v":"","r":"S","q":"airtag location"},
                      {"t":"\"AirTag found moving with you\" alert, what to do","u":[],"v":"","r":"S","q":"airtag cannot be found"},
                      {"t":"Share an AirTag location with an airline or someone else","u":[],"v":"","r":"S","q":"airtag location"},
                      {"t":"Find lost AirPods with Find My","u":[],"v":"","r":"S","q":"find my airpods"}
                    ]
                  ]
                ]
              },
              {
                n: "Family Sharing",
                c: 1,
                ex: ["How to Fix 'Cannot Complete Action' on Family Sharing While Inviting Member on iPhone"],
                p: [
                  [
                    "Set up and members",
                    [
                      {"t":"Set up Family Sharing","u":[],"v":"","r":"S","q":"5 family sharing zong package"},
                      {"t":"\"Cannot complete action\" when inviting a family member","u":["How to Fix 'Cannot Complete Action' on Family Sharing While Inviting Member on iPhone"],"v":"","r":"S","q":"cannot start family sharing error"},
                      {"t":"Family Sharing invite not showing up","u":[],"v":"","r":"S","q":"5 family sharing zong package"},
                      {"t":"Remove a member or leave a family group","u":[],"v":"","r":"S","q":"family members sharing"},
                      {"t":"Can't leave Family Sharing (option missing)","u":[],"v":"","r":"S","q":"5 family sharing zong package"},
                      {"t":"Family member in another country can't join","u":[],"v":"","r":"S","q":"family members sharing"},
                      {"t":"\"You can only switch families once a year\"","u":[],"v":"","r":"W"}
                    ]
                  ],
                  [
                    "Child accounts",
                    [
                      {"t":"Create an Apple Account for your child","u":[],"v":"","r":"W"},
                      {"t":"Move a child to another family group","u":[],"v":"","r":"O","q":"family sharing group"}
                    ]
                  ],
                  [
                    "Purchases and subscriptions",
                    [
                      {"t":"Turn on purchase sharing, family can't see purchases","u":[],"v":"","r":"S","q":"5 family sharing zong package"},
                      {"t":"Ask to Buy requests not coming through","u":[],"v":"","r":"W"},
                      {"t":"Stop family members buying with your card","u":[],"v":"","r":"O","q":"family members sharing"},
                      {"t":"Shared subscription (iCloud+, Apple Music) not working for family","u":[],"v":"","r":"S","q":"5 family sharing zong package"},
                      {"t":"Shared app not showing for a family member","u":[],"v":"","r":"S","q":"5 family sharing zong package"}
                    ]
                  ],
                  [
                    "Screen Time and parental controls",
                    [
                      {"t":"Set app time limits","u":["How To Set Time Limits For Apps on iPhone | Enable Parental Controls"],"v":"","r":"S","q":"can screen time cause autism"},
                      {"t":"Screen Time not working","u":["How to Fix Screen Time Not Working on iPhone | Solve iPhone Screen Time Issues Easily"],"v":"","r":"S","q":"can screen time cause autism"},
                      {"t":"Forgot Screen Time passcode","u":["Forgot Your iPhone Screen Time Passcode? Here's How to Recover It!","(iOS 16)Forgot Your iPhone Screen Time Passcode? Here's How to reset it"],"v":"","r":"S","q":"can screen time cause autism"},
                      {"t":"\"Restricted by parental controls\", can't download","u":["Fix parental control restrict downloading of this item"],"v":"","r":"O","q":"family sharing parental controls"},
                      {"t":"Check Screen Time usage","u":["How to Check Screen Time on iPhone | See App Usage on iPhone |iPhone Screen Time Overview"],"v":"","r":"S","q":"can screen time cause autism"},
                      {"t":"Set up Screen Time for your child from your iPhone","u":[],"v":"","r":"S","q":"can screen time cause autism"},
                      {"t":"Screen Time requests not showing on parent's iPhone","u":[],"v":"","r":"S","q":"can screen time cause autism"},
                      {"t":"Stop kids getting around Screen Time limits","u":[],"v":"","r":"S","q":"can screen time cause autism"},
                      {"t":"Block adult websites and apps (Content & Privacy)","u":[],"v":"","r":"W"}
                    ]
                  ]
                ]
              },
              {
                n: "Apple Passwords",
                c: 0,
                ex: [],
                p: [
                  [
                    "Find and manage passwords",
                    [
                      {"t":"Find your saved passwords on iPhone","u":[],"v":"","r":"S","q":"check saved passwords in iphone"},
                      {"t":"Passwords app missing, where to find it","u":[],"v":"","r":"S","q":"find app passwords on iphone"},
                      {"t":"Recover recently deleted passwords","u":[],"v":"","r":"S","q":"delete saved passwords iphone"},
                      {"t":"Move passwords from Google or Chrome to iPhone","u":[],"v":"","r":"O","q":"how to save passwords in chrome iphone"}
                    ]
                  ],
                  [
                    "AutoFill",
                    [
                      {"t":"Password AutoFill not working","u":[],"v":"","r":"S","q":"app password iphone 15"},
                      {"t":"Use Face ID for Password AutoFill","u":["How to Use Face ID for Password AutoFill on iPhone | Enable Face ID for AutoFill"],"v":"","r":"O","q":"password for iphone id"},
                      {"t":"iPhone not asking to save passwords","u":[],"v":"","r":"S","q":"auto save password in iphone"},
                      {"t":"Use another password manager for AutoFill","u":[],"v":"","r":"W"}
                    ]
                  ],
                  [
                    "Security",
                    [
                      {"t":"\"Compromised password\" warning, what to do","u":[],"v":"","r":"W"},
                      {"t":"Set up passkeys","u":[],"v":"","r":"W"},
                      {"t":"Use the Passwords app as your authenticator (2FA codes)","u":[],"v":"","r":"S","q":"how to share wifi password from iphone to android using qr code"}
                    ]
                  ],
                  [
                    "Wi-Fi passwords",
                    [
                      {"t":"See a saved Wi-Fi password","u":["How To View Your Wi-Fi Password on iPhone With iOS 16| See saved WiFi Passwords"],"v":"","r":"S","q":"check saved passwords in iphone"},
                      {"t":"Share Wi-Fi password from iPhone to iPhone","u":["How to Share Wi-Fi Password from iPhone to iPhone"],"v":"","r":"S","q":"how share wifi password iphone iphone"},
                      {"t":"Share Wi-Fi password with an Android phone (QR code)","u":[],"v":"","r":"S","q":"how share wifi password iphone iphone"}
                    ]
                  ],
                  [
                    "Sharing and sync",
                    [
                      {"t":"Share passwords with family or a group","u":[],"v":"","r":"S","q":"how share wifi password iphone iphone"},
                      {"t":"Passwords not syncing between devices (iCloud Keychain)","u":[],"v":"","r":"W"}
                    ]
                  ]
                ]
              }
            ],
            p: [
              [
                "Create an account",
                [
                  {"t":"How to create an Apple Account on iPhone","u":[],"v":"about 239K searches a month","r":"S","q":"apple account"},
                  {"t":"Verification code not coming when creating a new Apple Account on iPhone","u":[],"v":"fast rising, low competition","r":"S","q":"apple account cannot be created at this time macbook"},
                  {"t":"\"Verification codes can't be sent to this phone number at this time\"","u":[],"v":"4K to 5K a month","r":"S","q":"apple account cannot verify phone number"},
                  {"t":"\"Too many verification codes have been sent\"","u":[],"v":"","r":"S","q":"apple account verification code"},
                  {"t":"\"Your account cannot be created at this time\"","u":[],"v":"","r":"S","q":"apple account cannot be created at this time macbook"},
                  {"t":"\"This iPhone has been used to create too many Apple Accounts\"","u":[],"v":"","r":"S","q":"apple account create"},
                  {"t":"Create an Apple Account on iPhone without a credit card","u":[],"v":"","r":"S","q":"apple account card"},
                  {"t":"Create an Apple Developer Account on iPhone (Developer app)","u":[],"v":"about 134K a month","r":"S","q":"apple account create"}
                ]
              ],
              [
                "Sign in and access",
                [
                  {"t":"Apple Account sign in unavailable","u":[],"v":"","r":"S","q":"apple account can't sign in"},
                  {"t":"\"There was an error connecting to the Apple Account server\"","u":[],"v":"","r":"S","q":"apple account cannot connect"},
                  {"t":"\"Verification failed\" error","u":["Verification Failed: There Was a Problem Connecting on iPhone | Fix Apple ID Connection Error"],"v":"verification problems up about 103%","r":"S","q":"apple account cannot verify phone number"},
                  {"t":"\"This Apple Account is not valid or not supported\"","u":[],"v":"","r":"S","q":"apple account is either not valid or not supported"},
                  {"t":"\"This Apple Account is not active\"","u":["How to Fix Verification Failed This Apple ID is Not Active on iPhone","\"Can't Reset Apple ID Because This Apple ID is Not Active\" Problem"],"v":"","r":"S","q":"apple account"},
                  {"t":"Apple Account locked for security reasons","u":["Fix Apple ID Has Been Locked For Security Reasons | Unlock Apple id on iPhone iOS 16"],"v":"","r":"S","q":"apple account disabled activation lock"},
                  {"t":"Apple Account disabled in the App Store and iTunes","u":["Fix Account Has Been Disabled in App Store and iTunes on iPhone","How to Fix Account Has Been Disabled in AppStore and iTunes on iPhone"],"v":"","r":"S","q":"apple account app store"},
                  {"t":"Forgot Apple Account password","u":["How to Reset Apple ID Password Without Old Passcode on iPhone | Reset Forgotten Apple ID Password"],"v":"about 176K a month","r":"S","q":"apple account and password"},
                  {"t":"Forgot Apple Account email","u":[],"v":"","r":"S","q":"apple account change email"},
                  {"t":"Verification code not coming when signing in","u":["How to Fix Apple ID Verification Code Not Coming on iPhone"],"v":"about 9K a month, up 91%","r":"S","q":"apple account verification code"},
                  {"t":"Lost trusted phone number, account recovery","u":[],"v":"","r":"S","q":"apple account cannot verify phone number"},
                  {"t":"\"Apple Account sign in requested\" keeps popping up","u":[],"v":"","r":"S","q":"apple account access requested"},
                  {"t":"Lost Recovery Key","u":[],"v":"","r":"O","q":"apple id forgot password and recovery key"}
                ]
              ],
              [
                "Security",
                [
                  {"t":"Apple Account hacked, how to get it back","u":[],"v":"about 15K a month","r":"O","q":"apple account hacked"},
                  {"t":"Unknown device signed in to my Apple Account","u":[],"v":"","r":"S","q":"apple account can't sign in"},
                  {"t":"Change Apple Account password","u":["How to Change Apple ID Password on iPhone | Reset Apple ID Password"],"v":"","r":"S","q":"apple account and password"},
                  {"t":"Add or change trusted phone number","u":["How to Change Phone Number on Apple ID iPhone | Update Apple ID Number"],"v":"","r":"S","q":"apple account cannot verify phone number"},
                  {"t":"Set up Recovery Contact and Legacy Contact","u":[],"v":"","r":"O","q":"apple account recovery contact"},
                  {"t":"Spot fake Apple emails and scam messages","u":[],"v":"","r":"S","q":"apple account change email"},
                  {"t":"Can't turn off two-factor authentication","u":[],"v":"","r":"S","q":"apple account two factor authentication"}
                ]
              ],
              [
                "Devices",
                [
                  {"t":"Remove Apple Account from iPhone","u":[],"v":"up about 90%","r":"S","q":"apple account"},
                  {"t":"Remove an old device from your Apple Account on iPhone","u":[],"v":"","r":"S","q":"apple account balance remove"},
                  {"t":"Sign out greyed out or not available","u":["How to Fix iCloud Sign Out Not Available on iPhone | Apple ID Sign Out Not Working"],"v":"","r":"W"},
                  {"t":"Sign out of Apple Account without password","u":["How To Sign out/Log out of apple ID Without Password || Remove Your Apple ID"],"v":"","r":"S","q":"apple account and password"}
                ]
              ],
              [
                "Subscriptions and refunds",
                [
                  {"t":"Cancel a subscription on iPhone","u":[],"v":"each app also gets its own cancel video in its list","r":"O","q":"apple id subscriptions not showing"},
                  {"t":"Subscription not showing in the list","u":[],"v":"","r":"O","q":"apple id subscriptions not showing"},
                  {"t":"Request a refund from Apple","u":[],"v":"","r":"S","q":"apple account access requested"},
                  {"t":"Kid bought something by mistake, get a refund","u":[],"v":"","r":"W"},
                  {"t":"What is the \"apple.com/bill\" charge on my bank statement","u":[],"v":"","r":"O","q":"apple account billing problem"},
                  {"t":"Unknown charge from Apple on my card","u":[],"v":"","r":"S","q":"apple account card"},
                  {"t":"Still charged after cancelling","u":[],"v":"","r":"W"}
                ]
              ],
              [
                "Payment and shipping",
                [
                  {"t":"Can't add a card or card declined","u":[],"v":"","r":"W"},
                  {"t":"Can't remove a payment method","u":["How To Fix \"Unable to Remove\" Payment Method on iPhone | Solve Active Subscription Issue"],"v":"","r":"O","q":"apple id your payment method was declined"},
                  {"t":"\"Billing problem with a previous purchase\", can't download even free apps","u":[],"v":"","r":"O","q":"apple id can't download apps"},
                  {"t":"Change billing address","u":[],"v":"","r":"W"},
                  {"t":"Set payment method to None","u":[],"v":"","r":"O","q":"apple id your payment method was declined"}
                ]
              ],
              [
                "Account settings",
                [
                  {"t":"Change Apple Account email","u":["How to Change Apple ID Email Address on iPhone | Update Apple ID Email Address"],"v":"","r":"S","q":"apple account change email"},
                  {"t":"Change date of birth (age limits)","u":["How to Change Birthday on Apple ID | Update Your Date of Birth on iPhone"],"v":"","r":"O","q":"apple id age change"},
                  {"t":"Delete Apple Account permanently","u":["\"Say Goodbye\" to Your Apple ID: Here is How to Permanently Delete Your Apple ID Account"],"v":"","r":"S","q":"apple account kaise delete kare"}
                ]
              ],
              [
                "Sign in with Apple",
                [
                  {"t":"Sign in with Apple not working","u":[],"v":"","r":"S","q":"apple account"},
                  {"t":"Stop using Sign in with Apple for an app","u":[],"v":"","r":"S","q":"apple account can't sign in"},
                  {"t":"Lost access to an app after changing Apple Account","u":[],"v":"","r":"S","q":"apple account access"}
                ]
              ],
              [
                "Support and common questions",
                [
                  {"t":"How to contact Apple Support (chat, phone, Support app)","u":["How To Contact Apple Support | Get Apple Support By Call & Chat"],"v":"","r":"S","q":"apple account cannot verify phone number"},
                  {"t":"Apple Account vs iCloud, what's the difference","u":[],"v":"","r":"O","q":"apple account icloud and more"},
                  {"t":"Use two Apple Accounts on one iPhone","u":["How To Sign In Two Apple IDs on iPhone | How to Use Dual Apple ID Account On Same iPhone"],"v":"","r":"S","q":"apple account"},
                  {"t":"Merge two Apple Accounts or move purchases","u":[],"v":"","r":"O","q":"apple id media and purchases not signed in iphone"}
                ]
              ]
            ]
          },
          {
            n: "Google Account",
            c: 5,
            ex: ["HOW TO DISCONNECT GOOGLE ACCOUNT IN Mobile Legends | Unbind Google Account","How to Sign In CapCut Using Apple ID | Login CapCut with Google Account","How to Unlink Google Account From Pokemon Go on iPhone | Disconnect Google Account to Pokemon Go","How To Unlink Facebook/Google account from PUBG Mobile | Unlink 3rd Link From PUBG"],
            apps: [
              {
                n: "Gmail",
                c: 12,
                ex: ["How to Fix iPhone Email Not Syncing After Update | Fix Apple Mail Not Syncing With Gmail on iPhone","How to Add Email Address on WhatsApp | Add Gmail Account on WhatsApp","How to Stop Gmail Notifications From Snapchat | Disable Emails From Snapchat","How to Stop Unwanted Emails on iPhone | Unsubscribe Emails in Gmail From iPhone | Block Spam Emails"],
                p: [
                  [
                    "Account and sign in",
                    [
                      {"t":"Create a new Gmail account on iPhone","u":[],"v":"","r":"S","q":"gmail new account"},
                      {"t":"Add a second Gmail account in the Gmail app","u":[],"v":"","r":"S","q":"add gmail to iphone"},
                      {"t":"Sign out of Gmail or remove an account on iPhone","u":[],"v":"","r":"S","q":"gmail can't login"},
                      {"t":"Forgot Gmail password, recover it on iPhone","u":[],"v":"","r":"S","q":"gmail app password"},
                      {"t":"\"Couldn't sign you in\" or \"This browser or app may not be secure\"","u":[],"v":"","r":"W"},
                      {"t":"Google sign-in prompt not showing on iPhone","u":[],"v":"","r":"W"},
                      {"t":"Recover a hacked Gmail account","u":["How to Recover Hacked Google account without phone number and Email | Gmail Account Recovery"],"v":"","r":"O","q":"gmail got hacked"},
                      {"t":"Recover Gmail without your phone or recovery email","u":[],"v":"","r":"S","q":"gmail account recovery"},
                      {"t":"\"Too many failed attempts\", locked out of Gmail","u":[],"v":"","r":"O","q":"gmail phone lock"},
                      {"t":"Change your Gmail password on iPhone","u":[],"v":"","r":"S","q":"gmail app password"},
                      {"t":"Gmail verification code not coming","u":[],"v":"","r":"S","q":"gmail 2 step verification iphone"},
                      {"t":"\"Google couldn't verify this account belongs to you\" during recovery","u":[],"v":"","r":"O","q":"gmail can't verify account belongs to me"},
                      {"t":"Stuck in a \"Verify it's you\" loop on iPhone","u":[],"v":"","r":"W"},
                      {"t":"iPhone Mail keeps asking for your Gmail password","u":[],"v":"","r":"S","q":"add gmail to iphone mail"},
                      {"t":"Gmail Mail and Contacts switches turn off by themselves in iPhone Settings","u":[],"v":"","r":"S","q":"add gmail to iphone mail"}
                    ]
                  ],
                  [
                    "Sending and receiving",
                    [
                      {"t":"Gmail not receiving emails on iPhone","u":[],"v":"","r":"S","q":"gmail bulk delete old emails"},
                      {"t":"Emails stuck in Outbox or \"Queued\"","u":[],"v":"","r":"W"},
                      {"t":"Attachments not opening or downloading","u":[],"v":"","r":"W"},
                      {"t":"Gmail storage full, emails not coming in","u":[],"v":"","r":"S","q":"gmail bulk delete old emails"},
                      {"t":"Important emails going to Spam or Promotions","u":[],"v":"","r":"W"},
                      {"t":"Emails disappeared from your inbox","u":[],"v":"","r":"O","q":"gmail emails disappeared from inbox"},
                      {"t":"Images in emails not loading","u":[],"v":"","r":"W"},
                      {"t":"\"Delivery Status Notification (Failure)\" or \"Address not found\" bounce","u":[],"v":"","r":"W"},
                      {"t":"\"You have reached a limit for sending mail\"","u":[],"v":"","r":"W"},
                      {"t":"Can't send photos or big attachments (25 MB limit, Drive link)","u":[],"v":"","r":"S","q":"gmail can't send and receive emails"},
                      {"t":"Emails missing because of a filter or forwarding rule","u":[],"v":"","r":"O","q":"gmail can't send or receive emails because you're out of storage"},
                      {"t":"\"Cannot Get Mail\", Gmail shows on the web but not in iPhone Mail","u":[],"v":"","r":"S","q":"add gmail to iphone mail"},
                      {"t":"Not getting emails from one sender (blocked by mistake)","u":[],"v":"","r":"O","q":"gmail not getting emails"}
                    ]
                  ],
                  [
                    "iPhone Mail app and notifications",
                    [
                      {"t":"Gmail notifications not working","u":["How to Fix Gmail App Notification Not Showing for New Emails on iPhone"],"v":"","r":"S","q":"add gmail to iphone"},
                      {"t":"Set up Gmail in the iPhone Mail app","u":["How To Set Up Gmail on iPhone | Add Email on iPhone"],"v":"","r":"S","q":"add gmail to iphone"},
                      {"t":"Gmail not syncing in the iPhone Mail app","u":["How to Fix iPhone Email Not Syncing After Update | Fix Apple Mail Not Syncing With Gmail on iPhone"],"v":"","r":"S","q":"add gmail to iphone mail"},
                      {"t":"Gmail app crashing or not opening","u":[],"v":"","r":"O","q":"can't open gmail on iphone"},
                      {"t":"Gmail not loading, \"Something went wrong\"","u":[],"v":"","r":"O","q":"gmail won't load"},
                      {"t":"Gmail search not working","u":[],"v":"","r":"S","q":"add gmail to iphone"},
                      {"t":"Gmail in iPhone Mail stuck on \"Checking for mail\" after iOS 26","u":[],"v":"","r":"S","q":"add gmail to iphone mail"}
                    ]
                  ],
                  [
                    "Cleaning up",
                    [
                      {"t":"Unsubscribe and stop spam emails","u":["How to Stop Unwanted Emails on iPhone | Unsubscribe Emails in Gmail From iPhone | Block Spam Emails"],"v":"","r":"O","q":"gmail unsubscribe emails"},
                      {"t":"Delete all emails at once on iPhone","u":[],"v":"","r":"O","q":"gmail bulk delete old emails"},
                      {"t":"Recover deleted emails","u":["How To Recover Permanently/Temporarily Deleted Email from Gmail | Recover Deleted Mails"],"v":"","r":"O","q":"gmail bulk delete old emails"},
                      {"t":"Block a sender in Gmail","u":[],"v":"","r":"O","q":"gmail message blocked problem"}
                    ]
                  ],
                  [
                    "Contacts and profile",
                    [
                      {"t":"Import Gmail contacts to iPhone","u":["How To Import Contacts From Gmail to iPhone | Sync Contacts to iPhone"],"v":"","r":"S","q":"contact gmail vers iphone"},
                      {"t":"Export iPhone contacts to Gmail","u":["How To Export iPhone Contacts To Gmail | Transfer iPhone Contacts to Gmail Easily"],"v":"","r":"S","q":"contact gmail vers iphone"},
                      {"t":"Change the name people see on your Gmail","u":["How To Change Email Address Name on Gmail || Change Your Google Address Name"],"v":"","r":"S","q":"gmail change password"}
                    ]
                  ]
                ]
              },
              {
                n: "YouTube",
                c: 15,
                ex: ["How to Cast YouTube with iPhone to Google TV","Remote Control YouTube Google TV from your iPhone","Fix ''Youtube Url Is Invalid'' In Roblox iPhone | Can't Add YouTube URL in Roblox","Fix YouTube Not Working in Microsoft Edge | Videos Not Loading /Playing"],
                p: [
                  [
                    "Account and sign in",
                    [
                      {"t":"YouTube account switching not working","u":["YouTube an error occurred || YouTube account switch issues || Youtube others account not showing"],"v":"","r":"S","q":"how to delete youtube notification history"},
                      {"t":"YouTube channel hacked, get it back","u":[],"v":"","r":"S","q":"iphone youtube channel"},
                      {"t":"Create a YouTube channel on iPhone","u":[],"v":"","r":"S","q":"iphone youtube channel"},
                      {"t":"YouTube asking to verify your age","u":[],"v":"","r":"S","q":"youtube premium cannot verify country"}
                    ]
                  ],
                  [
                    "YouTube Premium",
                    [
                      {"t":"Cancel YouTube Premium on iPhone","u":[],"v":"","r":"S","q":"how to youtube premium"},
                      {"t":"Background play not working","u":[],"v":"","r":"S","q":"how to fix youtube not playing videos"},
                      {"t":"Downloads not working or disappeared","u":[],"v":"","r":"S","q":"how to download youtube iphone 7"},
                      {"t":"YouTube Premium family plan not working","u":[],"v":"","r":"S","q":"how to youtube premium"}
                    ]
                  ],
                  [
                    "Playback problems",
                    [
                      {"t":"YouTube sound not working","u":["YouTube Sound Not Working on iPhone? Here’s How To FIX It With Some Simple Steps"],"v":"","r":"S","q":"how to delete youtube notification history"},
                      {"t":"Full screen not working","u":["Fix YouTube Video Won't go full screen on iPhone | YouTube Full Screen Problem"],"v":"","r":"S","q":"iphone youtube background play lock screen"},
                      {"t":"\"Something went wrong\" or videos not playing","u":[],"v":"","r":"S","q":"how to fix youtube not playing videos"},
                      {"t":"Picture in Picture for YouTube on iPhone","u":[],"v":"","r":"S","q":"how to delete youtube notification history"},
                      {"t":"Cast YouTube from iPhone to TV","u":["How to Cast YouTube with iPhone to Google TV"],"v":"","r":"S","q":"how to fix youtube not working on smart tv"}
                    ]
                  ],
                  [
                    "Settings and restrictions",
                    [
                      {"t":"Can't turn off Restricted Mode","u":[],"v":"","r":"O","q":"iphone youtube restricted mode"},
                      {"t":"Clear or pause watch history","u":[],"v":"","r":"O","q":"youtube not saving watch history"},
                      {"t":"Change YouTube language","u":["How to Change Language on YouTube on Phone | Change YouTube Language"],"v":"","r":"O","q":"iphone youtube english language"},
                      {"t":"Make captions bigger","u":["How to Increase YouTube Captions on iPhone | Adjust Subtitle Size & Style"],"v":"","r":"W"},
                      {"t":"Find your Watch Later list","u":["How to See Watch Later Videos On YouTube | Find Watch Later Playlist on YouTube"],"v":"","r":"W"},
                      {"t":"Comments not showing or can't comment","u":[],"v":"","r":"O","q":"youtube doesn't show comments"}
                    ]
                  ]
                ]
              },
              {
                n: "Google Drive",
                c: 13,
                ex: ["How To Fix Google Drive Upload Failed On Mobile","Share Google Drive Link on WhatsApp Instantly | No More “File Not Sent” Errors!","How to Add Google Drive to Files App on iPhone | Access Cloud Files Seamlessly","How to Fix Google Drive Won't Delete Files on iPhone | Can't Remove Files From Google Drive"],
                p: [
                  [
                    "Upload from iPhone",
                    [
                      {"t":"Google Drive upload failed on iPhone","u":["How To Fix Google Drive Upload Failed On Mobile"],"v":"","r":"S","q":"access google drive on iphone"},
                      {"t":"Upload photos and videos from iPhone to Google Drive","u":[],"v":"","r":"S","q":"access google drive on iphone"},
                      {"t":"Upload stuck or very slow on iPhone (Wi-Fi only setting)","u":[],"v":"","r":"O","q":"google drive upload speed slow"},
                      {"t":"\"Waiting to upload\" or paused uploads in Google Drive","u":[],"v":"","r":"S","q":"access google drive on iphone"}
                    ]
                  ],
                  [
                    "Download and save to iPhone",
                    [
                      {"t":"Download Drive photos and videos to iPhone","u":["How to Download Google Drive Photos & Videos to Your iPhone"],"v":"","r":"S","q":"como salvar video do google drive no iphone"},
                      {"t":"Google Drive video not saving to Camera Roll","u":[],"v":"","r":"S","q":"access google drive on iphone"},
                      {"t":"Download a whole folder or ZIP from Google Drive to iPhone","u":[],"v":"","r":"S","q":"access google drive on iphone"},
                      {"t":"Open a ZIP file from Google Drive on iPhone","u":[],"v":"","r":"S","q":"access google drive on iphone"},
                      {"t":"\"Unsupported file type\" on iPhone","u":[],"v":"","r":"O","q":"google drive unsupported file type"},
                      {"t":"Make Google Drive files available offline","u":[],"v":"","r":"S","q":"access google drive on iphone"}
                    ]
                  ],
                  [
                    "Errors when opening or downloading",
                    [
                      {"t":"\"Download quota exceeded\" (too many people downloaded the file)","u":[],"v":"","r":"S","q":"google drive download quota limit exceeded bypass"},
                      {"t":"\"You can't view or download this file at this time\"","u":[],"v":"","r":"S","q":"google drive can't download files"},
                      {"t":"\"Can't scan this file for viruses\"","u":[],"v":"","r":"S","q":"google drive can't open file"},
                      {"t":"\"Video is still processing\" on iPhone","u":[],"v":"","r":"S","q":"como salvar video do google drive no iphone"},
                      {"t":"Videos not playing in Google Drive","u":["Solve Google Drive Playback Issues | Fix Audio/Video not playing on google drive"],"v":"","r":"S","q":"access google drive on iphone"},
                      {"t":"\"Unable to access document\" connection error","u":["Fix Unable to access document Reason connection error on Google Drive"],"v":"","r":"W"},
                      {"t":"\"You are offline, some functionality may be unavailable\"","u":[],"v":"","r":"O","q":"google drive you are offline some functionality may be unavailable"},
                      {"t":"\"In violation of our Terms of Service\", file blocked","u":[],"v":"","r":"O","q":"google drive you can't access this item because it is in violation of our terms of service"}
                    ]
                  ],
                  [
                    "Access and sharing",
                    [
                      {"t":"\"You need access\" or \"Request access\" not working","u":[],"v":"","r":"S","q":"google drive request access"},
                      {"t":"\"You don't have permission to edit\"","u":[],"v":"","r":"O","q":"google drive you don't have access to this file"},
                      {"t":"Sharing not working","u":["How To Share Files on Google Drive | Solve File Sharing Not Working Issue"],"v":"","r":"S","q":"google drive photo sharing"},
                      {"t":"Find files in \"Shared with me\" on iPhone","u":[],"v":"","r":"O","q":"google drive shared files"},
                      {"t":"Stop someone's access to a shared file or folder","u":[],"v":"","r":"O","q":"google drive you don't have access to this file"}
                    ]
                  ],
                  [
                    "Storage, delete and recover",
                    [
                      {"t":"Google Drive storage full, free up space from iPhone","u":[],"v":"","r":"S","q":"access google drive on iphone"},
                      {"t":"Can't delete files from Google Drive","u":["How to Fix Google Drive Won't Delete Files on iPhone | Can't Remove Files From Google Drive"],"v":"","r":"S","q":"access google drive on iphone"},
                      {"t":"Delete all files in Google Drive at once","u":[],"v":"","r":"S","q":"access google drive on iphone"},
                      {"t":"Recover deleted files from Google Drive trash","u":[],"v":"","r":"S","q":"access google drive on iphone"},
                      {"t":"Recover permanently deleted Google Drive files","u":[],"v":"","r":"S","q":"access google drive on iphone"}
                    ]
                  ],
                  [
                    "iPhone setup and sync",
                    [
                      {"t":"Add Google Drive to the Files app","u":["How to Add Google Drive to Files App on iPhone | Access Cloud Files Seamlessly"],"v":"","r":"S","q":"access google drive on iphone"},
                      {"t":"Google Drive not syncing on iPhone","u":["How To Fix Synchronization Error In Google Drive"],"v":"","r":"S","q":"access google drive on iphone"},
                      {"t":"Google Drive not working or crashing on iPhone","u":[],"v":"","r":"S","q":"access google drive on iphone"},
                      {"t":"Sign out of Google Drive or switch accounts on iPhone","u":[],"v":"","r":"S","q":"access google drive on iphone"},
                      {"t":"Back up iPhone contacts and calendar with Google","u":[],"v":"","r":"S","q":"backup to google drive whatsapp on iphone"}
                    ]
                  ],
                  [
                    "WhatsApp (people search it with Google Drive)",
                    [
                      {"t":"Restore a WhatsApp Google Drive backup on iPhone: why it doesn't work and what does","u":[],"v":"huge search in many languages","r":"S","q":"access google drive on iphone"}
                    ]
                  ]
                ]
              },
              {
                n: "Google Photos",
                c: 3,
                ex: ["How to Transfer All iPhone Pictures to Google Photos | iPhone to Google Photos Backup","How To Make Google Photos Default On iPhone | Set Google As the Default Photos App on iOS 18","How To Fix Google Photos Storage Full Problem on Phone | Free Up Google Photos Storage"],
                p: [
                  [
                    "Backup",
                    [
                      {"t":"Move all iPhone photos to Google Photos","u":["How to Transfer All iPhone Pictures to Google Photos | iPhone to Google Photos Backup"],"v":"","r":"S","q":"access google photos from iphone"},
                      {"t":"Google Photos backup stuck or not backing up on iPhone","u":[],"v":"","r":"S","q":"access google photos from iphone"},
                      {"t":"Delete photos from iPhone but keep them in Google Photos","u":[],"v":"","r":"S","q":"access google photos from iphone"},
                      {"t":"Make Google Photos your default photos app","u":["How To Make Google Photos Default On iPhone | Set Google As the Default Photos App on iOS 18"],"v":"","r":"S","q":"access google photos from iphone"}
                    ]
                  ],
                  [
                    "Storage and recovery",
                    [
                      {"t":"Google Photos storage full","u":["How To Fix Google Photos Storage Full Problem on Phone | Free Up Google Photos Storage"],"v":"","r":"S","q":"access google photos from iphone"},
                      {"t":"Recover deleted photos from Google Photos","u":[],"v":"","r":"S","q":"access google photos from iphone"},
                      {"t":"Download all Google Photos back to iPhone","u":[],"v":"","r":"S","q":"access google photos from iphone"}
                    ]
                  ],
                  [
                    "Sharing",
                    [
                      {"t":"Shared album or partner sharing not working","u":[],"v":"","r":"O","q":"google photos album sharing"}
                    ]
                  ]
                ]
              },
              {
                n: "Google Maps",
                c: 1,
                ex: ["How To Open Google Maps Location in WhatsApp | View WhatsApp Shared Location in Google Maps"],
                p: [
                  [
                    null,
                    [
                      {"t":"Google Maps location wrong on iPhone","u":[],"v":"","r":"S","q":"activar radares google maps iphone"},
                      {"t":"Voice navigation not working","u":[],"v":"","r":"S","q":"change google maps voice iphone"},
                      {"t":"Google Maps Timeline missing","u":[],"v":"","r":"S","q":"activar radares google maps iphone"},
                      {"t":"Download offline maps","u":[],"v":"","r":"S","q":"baixar mapa offline google maps iphone"},
                      {"t":"Share live location from Google Maps","u":[],"v":"","r":"S","q":"activar radares google maps iphone"},
                      {"t":"Google Maps not working in CarPlay","u":[],"v":"","r":"S","q":"activar radares google maps iphone"}
                    ]
                  ]
                ]
              },
              {
                n: "Google Meet",
                c: 0,
                ex: [],
                p: [
                  [
                    null,
                    [
                      {"t":"Camera or mic not working in Google Meet","u":[],"v":"","r":"S","q":"cara menggunakan google meet di iphone"},
                      {"t":"\"You can't join this video call\"","u":[],"v":"","r":"W"},
                      {"t":"Share your screen in Google Meet on iPhone","u":[],"v":"","r":"S","q":"cara menggunakan google meet di iphone"}
                    ]
                  ]
                ]
              },
              {
                n: "Gemini",
                c: 0,
                ex: [],
                p: [
                  [
                    null,
                    [
                      {"t":"\"Gemini isn't available\" for your account or country","u":[],"v":"","r":"O","q":"gemini app your device isn't compatible with this version"},
                      {"t":"Gemini not responding or \"something went wrong\"","u":[],"v":"","r":"W"},
                      {"t":"Cancel Google AI Pro on iPhone","u":[],"v":"","r":"O","q":"gemini ai iphone 17 pro max"}
                    ]
                  ]
                ]
              }
            ],
            p: [
              [
                "Security and recovery",
                [
                  {"t":"Lost your phone, can't get the Google 2-Step code","u":[],"v":"","r":"S","q":"create google account without phone number iphone"},
                  {"t":"Turn on 2-Step Verification or a passkey for Google","u":[],"v":"","r":"S","q":"google account age verification"},
                  {"t":"Sign out of your Google account on a lost device","u":[],"v":"","r":"S","q":"dls google account login iphone"},
                  {"t":"\"Critical security alert\" email, real or fake","u":[],"v":"","r":"W"},
                  {"t":"Google account disabled, how to appeal","u":[],"v":"","r":"S","q":"google account appeal"}
                ]
              ],
              [
                "Account changes",
                [
                  {"t":"Change your recovery phone number or email","u":[],"v":"","r":"S","q":"create google account without phone number iphone"},
                  {"t":"Google says you're under age, verify your age","u":[],"v":"","r":"S","q":"google account age verification"},
                  {"t":"Delete your Google account permanently","u":[],"v":"","r":"S","q":"delete google account honor x5b"}
                ]
              ],
              [
                "Sign in with Google and linked apps",
                [
                  {"t":"\"Sign in with Google\" not working in iPhone apps","u":[],"v":"","r":"S","q":"8 ball pool google account on iphone"},
                  {"t":"Remove Google account access from games and apps","u":["How to Unlink Google Account From Pokemon Go on iPhone | Disconnect Google Account to Pokemon Go","HOW TO DISCONNECT GOOGLE ACCOUNT IN Mobile Legends | Unbind Google Account","How To Unlink Facebook/Google account from PUBG Mobile | Unlink 3rd Link From PUBG"],"v":"","r":"S","q":"google account access"},
                  {"t":"Switch between Google accounts in iPhone apps","u":[],"v":"","r":"W"}
                ]
              ],
              [
                "Google One storage and billing",
                [
                  {"t":"Google storage full, what's using it","u":[],"v":"","r":"W"},
                  {"t":"Buy or cancel Google One on iPhone (billed through Apple)","u":[],"v":"","r":"O","q":"google account apple"}
                ]
              ],
              [
                "Support",
                [
                  {"t":"How to contact Google support about your account","u":[],"v":"","r":"S","q":"contact backup google account iphone"}
                ]
              ]
            ]
          },
          {
            n: "Microsoft Account",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Outlook",
                c: 2,
                ex: ["How to Sync iPhone Calendar with Outlook | Sync Outlook Calendar to iPhone","Fix Outlook Email Not Working on iPhone | Troubleshoot Outlook Issues on iPhone"]
              },
              {
                n: "OneDrive",
                c: 0,
                ex: []
              },
              {
                n: "Microsoft 365",
                c: 0,
                ex: []
              },
              {
                n: "Microsoft Teams",
                c: 0,
                ex: []
              },
              {
                n: "Xbox",
                c: 1,
                ex: ["Tech Analytic 360 – Fix Any Tech Problem on Android, iPhone, PS4, PS5, Xbox, Nintendo, TV & More"]
              },
              {
                n: "Minecraft",
                c: 0,
                ex: []
              },
              {
                n: "Copilot",
                c: 0,
                ex: []
              },
              {
                n: "Microsoft Authenticator",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Meta Accounts Center",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Facebook",
                c: 94,
                ex: ["How to Fix Call of Duty Mobile Facebook Login Failed","Change Your Facebook Profile Link Name Before It's Taken","The Easiest Way to Change Your Facebook Password on Your Phone","How to Delete PUBG Account Linked to Facebook | Unlink Facebook From PUBG"]
              },
              {
                n: "Instagram",
                c: 156,
                ex: ["Instagram DM Search Not Working on iPhone? Try This Fix","Instagram Photos Not Sending on iPhone Fix That Actually Works","How to Fix Voice Message Not Working Problem in Instagram on iPhone","How To Fix Instagram Vanish Mode Not Working on iPhone"]
              },
              {
                n: "WhatsApp",
                c: 258,
                ex: ["How to Disconnect Whatsapp From Mobile Legends","This Hidden WhatsApp Folder Is Wasting Your Storage | Delete It NOW","Make WhatsApp Chats Float Like Messenger! Here's How","Clear WhatsApp Storage this Way & Instantly Free Up to 50GB"]
              },
              {
                n: "Messenger",
                c: 53,
                ex: ["HOW TO WATCH TOGETHER ON MESSENGER","Never Lose a Chat Again: Pin Important Messages on Messenger","How To Know If You Have Been Blocked On Messenger","How to Download All Photos From Facebook Messenger at Once"]
              },
              {
                n: "Threads",
                c: 3,
                ex: ["How To Fix Threads App Keeps Crashing | Threads App Auto Closing","How To Fix Post Keeps Loading on Threads App | Threads post not loading","How To Fix Can't Post on Threads | Threads Post Not Working"]
              },
              {
                n: "Meta AI",
                c: 0,
                ex: []
              },
              {
                n: "Meta Quest",
                c: 6,
                ex: ["How To FIX Sound Issues On Meta Quest 3!","How To Fix Meta Quest 3 Microphone Not Work","How to fix Meta Quest 3 frozen screen","Meta Quest 3 Boot Loop Fix: Don't Panic"]
              },
              {
                n: "Meta Business Suite",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Amazon Account",
            c: 2,
            ex: ["How to Change Email Address on Amazon Account on iPhone | Update Email on Amazon","How to recover forgotten Amazon account | How to find username and password for Amazon account"],
            apps: [
              {
                n: "Amazon Shopping",
                c: 45,
                ex: ["How to Boost Bass & Volume on Amazon Alexa | Make Your Echo Sound Better","There's a problem connecting to your device Amazon Alexa | How to Fix","Amazon Echo Dot Not Pairing to Bluetooth | Not Connecting | Fixed!","How to Fix Amazon Echo Distorted Sound | Clear Audio & Stop Crackling Noise Fast!"]
              },
              {
                n: "Prime Video",
                c: 4,
                ex: ["How to Change Quality on Amazon Prime Video | Change Playback Quality","How To Recover Amazon Prime Username and Password on iPhone | Find Prime Video Username & Password","How To Fix Amazon Prime Video Black Screen on iPhone | Amazon Prime not Working","How To Buy an Amazon Prime Video Premium Subscription on iPhone | Amazon Prime Subscription Plan"]
              },
              {
                n: "Amazon Music",
                c: 0,
                ex: []
              },
              {
                n: "Kindle",
                c: 0,
                ex: []
              },
              {
                n: "Audible",
                c: 0,
                ex: []
              },
              {
                n: "Alexa",
                c: 26,
                ex: ["How to Boost Bass & Volume on Amazon Alexa | Make Your Echo Sound Better","There's a problem connecting to your device Amazon Alexa | How to Fix","How to Fix Echo Dot Not Recognizing Music or Sounds | Alexa Not Playing Music","How to Fix Alexa Sound Too Low! Make Your Amazon Echo Louder"]
              },
              {
                n: "Twitch",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Adobe Account",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Photoshop",
                c: 0,
                ex: []
              },
              {
                n: "Lightroom",
                c: 0,
                ex: []
              },
              {
                n: "Premiere Pro",
                c: 0,
                ex: []
              },
              {
                n: "Acrobat",
                c: 0,
                ex: []
              },
              {
                n: "Adobe Express",
                c: 0,
                ex: []
              },
              {
                n: "Illustrator",
                c: 0,
                ex: []
              },
              {
                n: "Creative Cloud",
                c: 0,
                ex: []
              }
            ]
          }
        ]
      },
      {
        f: "Gaming Accounts",
        ph: 3,
        dev: ["iPhone","Android","Computer","Gaming"],
        items: [
          {
            n: "PlayStation App",
            c: 0,
            ex: [],
            p: [
              [
                null,
                [
                  {"t":"Can't sign in to the PlayStation App","u":[],"v":""},
                  {"t":"PlayStation App not showing your PS5 or friends","u":[],"v":""},
                  {"t":"Buy games for your PS5 from your phone","u":[],"v":""},
                  {"t":"Remote Play on iPhone not connecting","u":[],"v":""}
                ]
              ]
            ]
          },
          {
            n: "Game Center",
            c: 0,
            ex: []
          },
          {
            n: "Apple Arcade",
            c: 0,
            ex: []
          },
          {
            n: "App Store game purchases",
            c: 2,
            ex: ["How to Turn ON or OFF In-App Vibrate Notification on Telegram on iPhone","How to Turn On or Off In-App Sound on Telegram iPhone NOW!"]
          },
          {
            n: "Roblox",
            c: 42,
            ex: ["How To Fix Roblox App Keeps Crashing on iOS Devices","How to Fix Roblox Game Connection Lost on iPhone","Fix Roblox Error 268 Kicked Out of Game iPhone","Hide Roblox Social Links From Friends iPhone | Full Privacy Guide"]
          },
          {
            n: "Fortnite",
            c: 0,
            ex: []
          },
          {
            n: "Call of Duty Mobile",
            c: 9,
            ex: ["How to Log Out from Call of Duty on iPhone or Android | Sign Out from Call of Duty","How to Fix Wi-Fi Not Working on Call of Duty | COD Not Working on Wi-Fi iOS","How to Fix Mobile Data Not Working on Call of Duty on iPhone | Call of Duty Internet Problem","How to Fix Call of Duty Network Error on iPhone | Please Check Your Connection"]
          },
          {
            n: "PUBG Mobile",
            c: 23,
            ex: ["How to Fix 3D Touch Not Working in PUBG Mobile on your iPhone | PUBG 3d Touch","How To Hide Your PUBG Mobile Profile on iPhone | Hide Yourself From Other PUBG Profile","How to Turn Off the Background Sound in PUBG Mobile on iPhone | Adjust Music in PUBG Mobile","How to Enable 3d Touch or Haptic Touch in PUBG Mobile on iPhone | Turn On 3d Touch"]
          },
          {
            n: "Free Fire",
            c: 13,
            ex: ["How to Change Language on Free Fire on iPhone 2023 | Set up Language in Free Fire","How to Fix Free Fire Won't Work on Wi-Fi From iPhone | FF Wi-Fi Network Problem","How to Fix Payment Error in Free Fire on iPhone | Can't Buy Diamonds on FF","How to Fix Network Connection Error on Free Fire on iPhone | FF No Internet Connection on iOS"]
          },
          {
            n: "Supercell ID",
            c: 0,
            ex: []
          },
          {
            n: "Mobile Legends",
            c: 12,
            ex: ["How to Check Who Logged into the Mobile Legends Account on iPhone | How Many Devices Have Logged In","How to Disconnect/Unlink Facebook from Mobile Legends - Remove FB Account from MLBB (iPhone/Android)","How to Change Hero Voice in Mobile Legends on iPhone | Hero Voice Changer in MLBB","How to Change Language on Mobile Legends on iPhone | Set up Language in Mobile Legends"]
          },
          {
            n: "Genshin Impact",
            c: 10,
            ex: ["How to Change Genshin Impact Password on iPhone | Reset Genshin Impact Password","Fix Genshin Impact Insufficient Storage Space Error in iPhone | Genshin Impact Storage Problem","How To Recover Genshin Impact Mihoyo Account on iPhone | Mihoyo Account Recovery","How to Fix Genshin Impact Black Screen Issue on iPhone | Genshin Impact Not Launching iOS"]
          },
          {
            n: "Pokémon GO",
            c: 18,
            ex: ["How to Fix Niantic AR Camera Not Working in Pokemon Go on iPhone | Enable Camera on Pokemon Go","How to Unbaned Pokemon Go Account on iPhone | Unban Pokemon Go Account","How to Fix iPhone Battery Draining While Playing Pokemon Go","How to Change Pokemon Go Username on iPhone | Edit Pokemon Go Username"]
          }
        ]
      },
      {
        f: "Messaging",
        ph: 2,
        dev: ["iPhone","Android","Computer","Watch"],
        items: [
          {
            n: "WhatsApp",
            c: 258,
            ex: ["How to Disconnect Whatsapp From Mobile Legends","This Hidden WhatsApp Folder Is Wasting Your Storage | Delete It NOW","Make WhatsApp Chats Float Like Messenger! Here's How","Clear WhatsApp Storage this Way & Instantly Free Up to 50GB"],
            apps: [
              {
                n: "WhatsApp",
                c: 258,
                ex: ["How to Disconnect Whatsapp From Mobile Legends","This Hidden WhatsApp Folder Is Wasting Your Storage | Delete It NOW","Make WhatsApp Chats Float Like Messenger! Here's How","Clear WhatsApp Storage this Way & Instantly Free Up to 50GB"]
              },
              {
                n: "WhatsApp Business",
                c: 2,
                ex: ["How To Set Up WhatsApp Business On Your Mobile | Make a WhatsApp Business Profile","WhatsApp business chat backup loading/stuck while uploading to google drive |"]
              },
              {
                n: "Channels",
                c: 0,
                ex: []
              },
              {
                n: "Status",
                c: 12,
                ex: ["How to See Who Viewed Your WhatsApp Status or Profile | Find Out Who Viewed Your WhatsApp Profile","How to Share My Status or Story to Facebook from WhatsApp | Connect WhatsApp with Facebook","How to Read WhatsApp Messages Without Being Seen | Hide Read Status on WhatsApp","How to Add Bio or Description on WhatsApp | Set WhatsApp About Status on iPhone & Android"]
              },
              {
                n: "Communities",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Messenger",
            c: 53,
            ex: ["HOW TO WATCH TOGETHER ON MESSENGER","Never Lose a Chat Again: Pin Important Messages on Messenger","How To Know If You Have Been Blocked On Messenger","How to Download All Photos From Facebook Messenger at Once"],
            apps: [
              {
                n: "Messenger App",
                c: 53,
                ex: ["HOW TO WATCH TOGETHER ON MESSENGER","Never Lose a Chat Again: Pin Important Messages on Messenger","How To Know If You Have Been Blocked On Messenger","How to Download All Photos From Facebook Messenger at Once"]
              },
              {
                n: "Messenger Kids",
                c: 0,
                ex: []
              },
              {
                n: "Group Chats",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Telegram",
            c: 67,
            ex: ["Telegram Storage Fix | Get Your iPhone Space Back Now","How to Disable Calls on Telegram from Specific Persons on iPhone","How to Clear Payment Information from Teligram on iPhone","How to Allow Only Your Contacts or Specific Contacts to Call You Telegram on your iPhone"],
            apps: [
              {
                n: "Telegram",
                c: 67,
                ex: ["Telegram Storage Fix | Get Your iPhone Space Back Now","How to Disable Calls on Telegram from Specific Persons on iPhone","How to Clear Payment Information from Teligram on iPhone","How to Allow Only Your Contacts or Specific Contacts to Call You Telegram on your iPhone"]
              },
              {
                n: "Telegram Premium",
                c: 0,
                ex: []
              },
              {
                n: "Channels & Bots",
                c: 0,
                ex: []
              },
              {
                n: "Telegram Stars",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Snapchat",
            c: 57,
            ex: ["Snapchat Banned Your iPhone? Here’s How to Fix It Fast","How To Fix Snapchat Verification Code Problem | Solve Snapchat Confirmation Code Not Working Issue","How to Fix Snapchat Notifications Not Showing | Notifications Not Coming on Snapchat (Solved)","How To Stop Phone Contacts From Finding You on Snapchat | Hide Snapchat ID From Contacts"],
            apps: [
              {
                n: "Snapchat",
                c: 57,
                ex: ["Snapchat Banned Your iPhone? Here’s How to Fix It Fast","How To Fix Snapchat Verification Code Problem | Solve Snapchat Confirmation Code Not Working Issue","How to Fix Snapchat Notifications Not Showing | Notifications Not Coming on Snapchat (Solved)","How To Stop Phone Contacts From Finding You on Snapchat | Hide Snapchat ID From Contacts"]
              },
              {
                n: "Snapchat+",
                c: 0,
                ex: []
              },
              {
                n: "Snap Map",
                c: 0,
                ex: []
              },
              {
                n: "My AI",
                c: 0,
                ex: []
              },
              {
                n: "Memories",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Viber",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Viber",
                c: 0,
                ex: []
              },
              {
                n: "Viber Out",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "WeChat",
            c: 0,
            ex: [],
            apps: [
              {
                n: "WeChat",
                c: 0,
                ex: []
              },
              {
                n: "WeChat Pay",
                c: 0,
                ex: []
              },
              {
                n: "Mini Programs",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "LINE",
            c: 2,
            ex: ["How to Fix the Last Line No Longer Available Error on iPhone in iOS 18 | iPhone Call Problem","How to Fix the 'Last Line No Longer Available' Error in the Phone App on iPhone"],
            apps: [
              {
                n: "LINE",
                c: 2,
                ex: ["How to Fix the Last Line No Longer Available Error on iPhone in iOS 18 | iPhone Call Problem","How to Fix the 'Last Line No Longer Available' Error in the Phone App on iPhone"]
              },
              {
                n: "LINE Pay",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "imo",
            c: 8,
            ex: ["How to Fix \"Can't Send or Receive Messages on imo App | imo DM Not Working [Solved]","How to Permanently Delete Your IMO Account","How To Set a Password/Fingerprint Lock For imo App | Securely Lock Your imo App","Turn Off Unwanted Notifications From Your imo App | Stop Annoying Notifications on imo"],
            apps: [
              {
                n: "imo",
                c: 8,
                ex: ["How to Fix \"Can't Send or Receive Messages on imo App | imo DM Not Working [Solved]","How to Permanently Delete Your IMO Account","How To Set a Password/Fingerprint Lock For imo App | Securely Lock Your imo App","Turn Off Unwanted Notifications From Your imo App | Stop Annoying Notifications on imo"]
              },
              {
                n: "imo Premium",
                c: 0,
                ex: []
              },
              {
                n: "imo Video Calls",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Discord",
            c: 24,
            ex: ["How to Fix Discord App Not Opening on iPhone | Discord Keeps Loading","How to Fix DM Not Working on Discord on iPhone | Discord Chats Not Loading","How to fix Discord Login or Password is Invalid Problem on iPhone | Discord Login Failed","How to Fix Discord Not Working on Wifi on Iphone| Discord Doesn't Work on Wifi"],
            apps: [
              {
                n: "Discord",
                c: 24,
                ex: ["How to Fix Discord App Not Opening on iPhone | Discord Keeps Loading","How to Fix DM Not Working on Discord on iPhone | Discord Chats Not Loading","How to fix Discord Login or Password is Invalid Problem on iPhone | Discord Login Failed","How to Fix Discord Not Working on Wifi on Iphone| Discord Doesn't Work on Wifi"]
              },
              {
                n: "Nitro",
                c: 0,
                ex: []
              },
              {
                n: "Discord Servers",
                c: 0,
                ex: []
              },
              {
                n: "Discord Bots",
                c: 0,
                ex: []
              }
            ]
          }
        ]
      },
      {
        f: "Social Media",
        ph: 2,
        dev: ["iPhone","Android","Computer","TV"],
        items: [
          {
            n: "Facebook",
            c: 94,
            ex: ["How to Fix Call of Duty Mobile Facebook Login Failed","Change Your Facebook Profile Link Name Before It's Taken","The Easiest Way to Change Your Facebook Password on Your Phone","How to Delete PUBG Account Linked to Facebook | Unlink Facebook From PUBG"],
            apps: [
              {
                n: "Facebook App",
                c: 94,
                ex: ["How to Fix Call of Duty Mobile Facebook Login Failed","Change Your Facebook Profile Link Name Before It's Taken","The Easiest Way to Change Your Facebook Password on Your Phone","How to Delete PUBG Account Linked to Facebook | Unlink Facebook From PUBG"]
              },
              {
                n: "Facebook Lite",
                c: 0,
                ex: []
              },
              {
                n: "Facebook Pages",
                c: 0,
                ex: []
              },
              {
                n: "Marketplace",
                c: 1,
                ex: ["How to Access Marketplace on Facebook on iPhone | Get Marketplace Option on Facebook"]
              },
              {
                n: "Facebook Dating",
                c: 0,
                ex: []
              },
              {
                n: "Groups",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Instagram",
            c: 156,
            ex: ["Instagram DM Search Not Working on iPhone? Try This Fix","Instagram Photos Not Sending on iPhone Fix That Actually Works","How to Fix Voice Message Not Working Problem in Instagram on iPhone","How To Fix Instagram Vanish Mode Not Working on iPhone"],
            apps: [
              {
                n: "Instagram App",
                c: 156,
                ex: ["Instagram DM Search Not Working on iPhone? Try This Fix","Instagram Photos Not Sending on iPhone Fix That Actually Works","How to Fix Voice Message Not Working Problem in Instagram on iPhone","How To Fix Instagram Vanish Mode Not Working on iPhone"]
              },
              {
                n: "Instagram Edits",
                c: 0,
                ex: []
              },
              {
                n: "Reels",
                c: 3,
                ex: ["Turn ON & OFF Download Option in Instagram Reels Using iPhone","How to Invite Collaborators on Instagram After Posting Reels | Invite Someone as a Collaborator","How to Hide/Unhide Instagram Reel Video from Profile Grid | Remove Reels | Enable Instagram Reels"]
              },
              {
                n: "Stories",
                c: 3,
                ex: ["How To Fix Instagram Stories Not Showing Issue In IPhone","How to Fix Instagram Stories Not Showing Up","How to Fix Instagram Stories Not Deleting Problem"]
              },
              {
                n: "Instagram DMs",
                c: 1,
                ex: ["Instagram DMs Won't Load on iPhone | Fix DM Not Loading Problem"]
              },
              {
                n: "Close Friends",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "TikTok",
            c: 133,
            ex: ["How To Fix TikTok Photo Swipe Not Working | TikTok Swipe Photos Problem Fix","How To Fix TikTok Not Showing Your Video To Others","TikTok Restricted Mode Explained | Enable or Disable","How To Recover Deleted TikTok Videos | Full Tutorial"],
            apps: [
              {
                n: "TikTok App",
                c: 133,
                ex: ["How To Fix TikTok Photo Swipe Not Working | TikTok Swipe Photos Problem Fix","How To Fix TikTok Not Showing Your Video To Others","TikTok Restricted Mode Explained | Enable or Disable","How To Recover Deleted TikTok Videos | Full Tutorial"]
              },
              {
                n: "TikTok Lite",
                c: 0,
                ex: []
              },
              {
                n: "TikTok Studio",
                c: 0,
                ex: []
              },
              {
                n: "TikTok Shop",
                c: 0,
                ex: []
              },
              {
                n: "TikTok LIVE",
                c: 3,
                ex: ["How to Fix TikTok Live Studio Not Working on iPhone | TikTok Live Access & Streaming Fix","How to Fix “Couldn't Go Live” Issue on TikTok | TikTok Live Not Working on iPhone","How To Fix Live Option Missing on TikTok | TikTok live option not showing"]
              }
            ]
          },
          {
            n: "Threads",
            c: 3,
            ex: ["How To Fix Threads App Keeps Crashing | Threads App Auto Closing","How To Fix Post Keeps Loading on Threads App | Threads post not loading","How To Fix Can't Post on Threads | Threads Post Not Working"],
            apps: [
              {
                n: "Threads App",
                c: 3,
                ex: ["How To Fix Threads App Keeps Crashing | Threads App Auto Closing","How To Fix Post Keeps Loading on Threads App | Threads post not loading","How To Fix Can't Post on Threads | Threads Post Not Working"]
              }
            ]
          },
          {
            n: "YouTube",
            c: 15,
            ex: ["How to Cast YouTube with iPhone to Google TV","Remote Control YouTube Google TV from your iPhone","Fix ''Youtube Url Is Invalid'' In Roblox iPhone | Can't Add YouTube URL in Roblox","Fix YouTube Not Working in Microsoft Edge | Videos Not Loading /Playing"],
            apps: [
              {
                n: "YouTube App",
                c: 15,
                ex: ["How to Cast YouTube with iPhone to Google TV","Remote Control YouTube Google TV from your iPhone","Fix ''Youtube Url Is Invalid'' In Roblox iPhone | Can't Add YouTube URL in Roblox","Fix YouTube Not Working in Microsoft Edge | Videos Not Loading /Playing"]
              },
              {
                n: "YouTube Premium",
                c: 0,
                ex: []
              },
              {
                n: "YouTube Shorts",
                c: 0,
                ex: []
              },
              {
                n: "YouTube Kids",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "X (Twitter)",
            c: 22,
            ex: ["How to link Facebook, Google, Twitter, PSN account to Genshin Impact","How To Fix Twitter Videos Not Playing on iPhone | Twitter Video Playback Issue","How To Log Out of Twitter on All Devices | Sign Out of Twitter in One Click","How To Link Twitter to Facebook Account | Connect Twitter With Facebook | Social Media Integration"],
            apps: [
              {
                n: "X App",
                c: 5,
                ex: ["Canon Flash Sync Speed Explained | How to Use X-Sync & High Speed Sync Properly","Fix You Were Kicked From This Experience Roblox Arceus X 2.1.4/2.1.3 error code 267","Arceus X 2.1.3 How to fix Stuck Black/white Loading screen problem | Arceus X not loading Bugs fix","How to fix system bugs on Roblox ARCEUS X 2.0.11 | how to fix key system not showing Arceus"]
              },
              {
                n: "X Premium",
                c: 0,
                ex: []
              },
              {
                n: "XChat",
                c: 0,
                ex: []
              },
              {
                n: "Grok on X",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Pinterest",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Pinterest App",
                c: 0,
                ex: []
              },
              {
                n: "Pinterest Business",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "LinkedIn",
            c: 1,
            ex: ["Solve Something went wrong on LinkedIn (Quick fix)"],
            apps: [
              {
                n: "LinkedIn App",
                c: 1,
                ex: ["Solve Something went wrong on LinkedIn (Quick fix)"]
              },
              {
                n: "LinkedIn Premium",
                c: 0,
                ex: []
              },
              {
                n: "LinkedIn Learning",
                c: 0,
                ex: []
              },
              {
                n: "Sales Navigator",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Reddit",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Reddit App",
                c: 0,
                ex: []
              },
              {
                n: "Reddit Premium",
                c: 0,
                ex: []
              },
              {
                n: "Communities",
                c: 0,
                ex: []
              },
              {
                n: "Reddit Answers",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Lemon8",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Lemon8 App",
                c: 0,
                ex: []
              },
              {
                n: "Lemon8 Creator",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Twitch",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Twitch App",
                c: 0,
                ex: []
              },
              {
                n: "Twitch Turbo",
                c: 0,
                ex: []
              },
              {
                n: "Twitch Studio",
                c: 0,
                ex: []
              },
              {
                n: "Subscriptions & Bits",
                c: 0,
                ex: []
              }
            ]
          }
        ]
      },
      {
        f: "Creator & Business",
        ph: 4,
        dev: ["iPhone","Android","Computer"],
        items: [
          {
            n: "YouTube Studio",
            c: 0,
            ex: [],
            apps: [
              {
                n: "YouTube Studio App",
                c: 0,
                ex: []
              },
              {
                n: "YouTube Partner Program",
                c: 0,
                ex: []
              },
              {
                n: "YouTube Create",
                c: 0,
                ex: []
              },
              {
                n: "Channel Permissions",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Google AdSense",
            c: 0,
            ex: [],
            apps: [
              {
                n: "AdSense",
                c: 0,
                ex: []
              },
              {
                n: "AdSense for YouTube",
                c: 0,
                ex: []
              },
              {
                n: "Payments & Tax",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Meta Business Suite",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Business Suite",
                c: 0,
                ex: []
              },
              {
                n: "Meta Business Manager",
                c: 0,
                ex: []
              },
              {
                n: "Page Roles",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Meta Ads Manager",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Ads Manager",
                c: 0,
                ex: []
              },
              {
                n: "Boosted Posts",
                c: 0,
                ex: []
              },
              {
                n: "Meta Pixel",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Instagram Professional",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Creator Account",
                c: 0,
                ex: []
              },
              {
                n: "Business Account",
                c: 0,
                ex: []
              },
              {
                n: "Meta Verified",
                c: 0,
                ex: []
              },
              {
                n: "Instagram Subscriptions",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "TikTok Shop & Creator",
            c: 0,
            ex: [],
            apps: [
              {
                n: "TikTok Shop Seller",
                c: 0,
                ex: []
              },
              {
                n: "TikTok Creator Rewards",
                c: 0,
                ex: []
              },
              {
                n: "TikTok Ads Manager",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Google Business Profile",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Business Profile",
                c: 0,
                ex: []
              },
              {
                n: "Google Maps listing",
                c: 0,
                ex: []
              },
              {
                n: "Reviews",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Patreon",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Patreon App",
                c: 0,
                ex: []
              },
              {
                n: "Creator Page",
                c: 0,
                ex: []
              },
              {
                n: "Memberships",
                c: 0,
                ex: []
              }
            ]
          }
        ]
      },
      {
        f: "Creator Earnings",
        ph: 2,
        dev: ["iPhone","Android","Computer"],
        prob: ["{n} monetization not approved","{n} payout on hold or not received","Add or change your {n} payment method","{n} tax info (W-8BEN, W-9)","{n} PIN or address verification","{n} payment threshold not reached","{n} withdraw to bank failed","{n} demonetized or eligibility lost","{n} earnings dropped","{n} policy strike or suspension","Change payee or account name on {n}","{n} bank or identity verification"],
        items: [
          {
            n: "YouTube earnings",
            c: 0,
            ex: [],
            apps: [
              {
                n: "YouTube Partner Program",
                c: 0,
                ex: []
              },
              {
                n: "AdSense for YouTube",
                c: 0,
                ex: []
              },
              {
                n: "Memberships & Super Thanks",
                c: 0,
                ex: []
              },
              {
                n: "YouTube Shopping",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Facebook earnings",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Content Monetization",
                c: 0,
                ex: []
              },
              {
                n: "Facebook Stars",
                c: 0,
                ex: []
              },
              {
                n: "Facebook Subscriptions",
                c: 0,
                ex: []
              },
              {
                n: "Meta Payouts",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Instagram earnings",
            c: 1,
            ex: ["How to Add Collaboration on Instagram After Posting | Tag Paid Partnership on Instagram Posts"],
            apps: [
              {
                n: "Gifts",
                c: 0,
                ex: []
              },
              {
                n: "Instagram Subscriptions",
                c: 0,
                ex: []
              },
              {
                n: "Instagram Payouts",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "TikTok earnings",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Creator Rewards Program",
                c: 0,
                ex: []
              },
              {
                n: "LIVE Gifts",
                c: 0,
                ex: []
              },
              {
                n: "TikTok Shop Affiliate",
                c: 0,
                ex: []
              },
              {
                n: "TikTok Subscriptions",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Snapchat earnings",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Snapchat Monetization Program",
                c: 0,
                ex: []
              },
              {
                n: "Snap Star",
                c: 0,
                ex: []
              },
              {
                n: "Spotlight Earnings",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Shopify earnings",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Shopify Payments",
                c: 0,
                ex: []
              },
              {
                n: "Payouts",
                c: 0,
                ex: []
              },
              {
                n: "Shopify Balance",
                c: 0,
                ex: []
              },
              {
                n: "Shopify Tax",
                c: 0,
                ex: []
              }
            ]
          }
        ]
      },
      {
        f: "AI",
        ph: 2,
        dev: ["iPhone","Android","Computer","Watch"],
        items: [
          {
            n: "ChatGPT",
            c: 7,
            ex: ["How to make faceless video using iPhone or Android + chatgpt + capcut","How to Use ChatGPT & Other AI Models FREE and UNLIMITED","Make a Professional PowerPoint in Minutes Using ChatGPT + PowerPoint","How to Delete ChatGPT Chat History from iPhone | Delete ChatGPT Conversations"],
            apps: [
              {
                n: "ChatGPT App",
                c: 7,
                ex: ["How to make faceless video using iPhone or Android + chatgpt + capcut","How to Use ChatGPT & Other AI Models FREE and UNLIMITED","Make a Professional PowerPoint in Minutes Using ChatGPT + PowerPoint","How to Delete ChatGPT Chat History from iPhone | Delete ChatGPT Conversations"]
              },
              {
                n: "ChatGPT Plus & Pro",
                c: 0,
                ex: []
              },
              {
                n: "Sora",
                c: 0,
                ex: []
              },
              {
                n: "ChatGPT Voice",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Gemini",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Gemini App",
                c: 0,
                ex: []
              },
              {
                n: "Google AI Pro",
                c: 0,
                ex: []
              },
              {
                n: "Gemini in Gmail & Docs",
                c: 0,
                ex: []
              },
              {
                n: "NotebookLM",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Claude",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Claude App",
                c: 0,
                ex: []
              },
              {
                n: "Claude Pro & Max",
                c: 0,
                ex: []
              },
              {
                n: "Claude Code",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Microsoft Copilot",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Copilot App",
                c: 0,
                ex: []
              },
              {
                n: "Microsoft 365 Copilot",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Meta AI",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Meta AI App",
                c: 0,
                ex: []
              },
              {
                n: "Meta AI in WhatsApp",
                c: 0,
                ex: []
              },
              {
                n: "Meta AI Glasses",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Perplexity",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Perplexity App",
                c: 0,
                ex: []
              },
              {
                n: "Perplexity Pro",
                c: 0,
                ex: []
              },
              {
                n: "Comet Browser",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Grok",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Grok App",
                c: 0,
                ex: []
              },
              {
                n: "SuperGrok",
                c: 0,
                ex: []
              },
              {
                n: "Grok on X",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "DeepSeek",
            c: 0,
            ex: [],
            apps: [
              {
                n: "DeepSeek App",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Midjourney",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Midjourney Subscription",
                c: 0,
                ex: []
              }
            ]
          }
        ]
      },
      {
        f: "Office & Work",
        ph: 1,
        dev: ["iPhone","Android","Computer"],
        items: [
          {
            n: "Microsoft 365",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Word",
                c: 0,
                ex: []
              },
              {
                n: "Excel",
                c: 0,
                ex: []
              },
              {
                n: "PowerPoint",
                c: 0,
                ex: []
              },
              {
                n: "Microsoft 365 App",
                c: 0,
                ex: []
              },
              {
                n: "Subscription",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Google Workspace",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Google Docs",
                c: 0,
                ex: []
              },
              {
                n: "Google Sheets",
                c: 0,
                ex: []
              },
              {
                n: "Google Slides",
                c: 0,
                ex: []
              },
              {
                n: "Google Calendar",
                c: 0,
                ex: []
              },
              {
                n: "Workspace Admin",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Zoom",
            c: 6,
            ex: ["How to Zoom with DJI Pocket 3/2/1 | How to Use Zoom Properly","How to Disable Zoom When Focus with Canon Camera","How to Fix Macro or 0.5 Zoom Not Working After iOS 18 Update on iPhone | Fix iPhone Camera Zoom","How To Fix Camera Zoom Not Working in iPhone iOS 18 | iPhone Camera Not Zooming Solution"],
            apps: [
              {
                n: "Zoom Workplace",
                c: 0,
                ex: []
              },
              {
                n: "Zoom Meetings",
                c: 0,
                ex: []
              },
              {
                n: "Zoom Pro",
                c: 0,
                ex: []
              },
              {
                n: "Zoom Rooms",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Microsoft Teams",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Teams (work or school)",
                c: 0,
                ex: []
              },
              {
                n: "Teams Free",
                c: 0,
                ex: []
              },
              {
                n: "Teams Meetings",
                c: 0,
                ex: []
              },
              {
                n: "Teams Chat",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Google Meet",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Meet App",
                c: 0,
                ex: []
              },
              {
                n: "Meet in Gmail",
                c: 0,
                ex: []
              },
              {
                n: "Meet Recordings",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Slack",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Slack App",
                c: 0,
                ex: []
              },
              {
                n: "Slack Huddles",
                c: 0,
                ex: []
              },
              {
                n: "Slack Pro",
                c: 0,
                ex: []
              },
              {
                n: "Workspaces",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Notion",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Notion App",
                c: 0,
                ex: []
              },
              {
                n: "Notion Calendar",
                c: 0,
                ex: []
              },
              {
                n: "Notion Mail",
                c: 0,
                ex: []
              },
              {
                n: "Notion AI",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Trello",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Trello App",
                c: 0,
                ex: []
              },
              {
                n: "Trello Premium",
                c: 0,
                ex: []
              },
              {
                n: "Power-Ups",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Asana",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Asana App",
                c: 0,
                ex: []
              },
              {
                n: "Asana Premium",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "DocuSign",
            c: 0,
            ex: [],
            apps: [
              {
                n: "DocuSign App",
                c: 0,
                ex: []
              },
              {
                n: "eSignature",
                c: 0,
                ex: []
              },
              {
                n: "DocuSign Account Billing",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Calendly",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Calendly App",
                c: 0,
                ex: []
              },
              {
                n: "Calendly Integrations",
                c: 0,
                ex: []
              }
            ]
          }
        ]
      },
      {
        f: "Email",
        ph: 4,
        dev: ["iPhone","Android","Computer","Watch"],
        items: [
          {
            n: "Gmail",
            c: 12,
            ex: ["How to Fix iPhone Email Not Syncing After Update | Fix Apple Mail Not Syncing With Gmail on iPhone","How to Add Email Address on WhatsApp | Add Gmail Account on WhatsApp","How to Stop Gmail Notifications From Snapchat | Disable Emails From Snapchat","How to Stop Unwanted Emails on iPhone | Unsubscribe Emails in Gmail From iPhone | Block Spam Emails"],
            apps: [
              {
                n: "Gmail App",
                c: 12,
                ex: ["How to Fix iPhone Email Not Syncing After Update | Fix Apple Mail Not Syncing With Gmail on iPhone","How to Add Email Address on WhatsApp | Add Gmail Account on WhatsApp","How to Stop Gmail Notifications From Snapchat | Disable Emails From Snapchat","How to Stop Unwanted Emails on iPhone | Unsubscribe Emails in Gmail From iPhone | Block Spam Emails"]
              },
              {
                n: "Google One Storage",
                c: 0,
                ex: []
              },
              {
                n: "Inbox Filters",
                c: 0,
                ex: []
              }
            ],
            p: [
              [
                "Account and sign in",
                [
                  {"t":"Create a new Gmail account on iPhone","u":[],"v":"","r":"S","q":"gmail new account"},
                  {"t":"Add a second Gmail account in the Gmail app","u":[],"v":"","r":"S","q":"add gmail to iphone"},
                  {"t":"Sign out of Gmail or remove an account on iPhone","u":[],"v":"","r":"S","q":"gmail can't login"},
                  {"t":"Forgot Gmail password, recover it on iPhone","u":[],"v":"","r":"S","q":"gmail app password"},
                  {"t":"\"Couldn't sign you in\" or \"This browser or app may not be secure\"","u":[],"v":"","r":"W"},
                  {"t":"Google sign-in prompt not showing on iPhone","u":[],"v":"","r":"W"},
                  {"t":"Recover a hacked Gmail account","u":["How to Recover Hacked Google account without phone number and Email | Gmail Account Recovery"],"v":"","r":"O","q":"gmail got hacked"},
                  {"t":"Recover Gmail without your phone or recovery email","u":[],"v":"","r":"S","q":"gmail account recovery"},
                  {"t":"\"Too many failed attempts\", locked out of Gmail","u":[],"v":"","r":"O","q":"gmail phone lock"},
                  {"t":"Change your Gmail password on iPhone","u":[],"v":"","r":"S","q":"gmail app password"},
                  {"t":"Gmail verification code not coming","u":[],"v":"","r":"S","q":"gmail 2 step verification iphone"},
                  {"t":"\"Google couldn't verify this account belongs to you\" during recovery","u":[],"v":"","r":"O","q":"gmail can't verify account belongs to me"},
                  {"t":"Stuck in a \"Verify it's you\" loop on iPhone","u":[],"v":"","r":"W"},
                  {"t":"iPhone Mail keeps asking for your Gmail password","u":[],"v":"","r":"S","q":"add gmail to iphone mail"},
                  {"t":"Gmail Mail and Contacts switches turn off by themselves in iPhone Settings","u":[],"v":"","r":"S","q":"add gmail to iphone mail"}
                ]
              ],
              [
                "Sending and receiving",
                [
                  {"t":"Gmail not receiving emails on iPhone","u":[],"v":"","r":"S","q":"gmail bulk delete old emails"},
                  {"t":"Emails stuck in Outbox or \"Queued\"","u":[],"v":"","r":"W"},
                  {"t":"Attachments not opening or downloading","u":[],"v":"","r":"W"},
                  {"t":"Gmail storage full, emails not coming in","u":[],"v":"","r":"S","q":"gmail bulk delete old emails"},
                  {"t":"Important emails going to Spam or Promotions","u":[],"v":"","r":"W"},
                  {"t":"Emails disappeared from your inbox","u":[],"v":"","r":"O","q":"gmail emails disappeared from inbox"},
                  {"t":"Images in emails not loading","u":[],"v":"","r":"W"},
                  {"t":"\"Delivery Status Notification (Failure)\" or \"Address not found\" bounce","u":[],"v":"","r":"W"},
                  {"t":"\"You have reached a limit for sending mail\"","u":[],"v":"","r":"W"},
                  {"t":"Can't send photos or big attachments (25 MB limit, Drive link)","u":[],"v":"","r":"S","q":"gmail can't send and receive emails"},
                  {"t":"Emails missing because of a filter or forwarding rule","u":[],"v":"","r":"O","q":"gmail can't send or receive emails because you're out of storage"},
                  {"t":"\"Cannot Get Mail\", Gmail shows on the web but not in iPhone Mail","u":[],"v":"","r":"S","q":"add gmail to iphone mail"},
                  {"t":"Not getting emails from one sender (blocked by mistake)","u":[],"v":"","r":"O","q":"gmail not getting emails"}
                ]
              ],
              [
                "iPhone Mail app and notifications",
                [
                  {"t":"Gmail notifications not working","u":["How to Fix Gmail App Notification Not Showing for New Emails on iPhone"],"v":"","r":"S","q":"add gmail to iphone"},
                  {"t":"Set up Gmail in the iPhone Mail app","u":["How To Set Up Gmail on iPhone | Add Email on iPhone"],"v":"","r":"S","q":"add gmail to iphone"},
                  {"t":"Gmail not syncing in the iPhone Mail app","u":["How to Fix iPhone Email Not Syncing After Update | Fix Apple Mail Not Syncing With Gmail on iPhone"],"v":"","r":"S","q":"add gmail to iphone mail"},
                  {"t":"Gmail app crashing or not opening","u":[],"v":"","r":"O","q":"can't open gmail on iphone"},
                  {"t":"Gmail not loading, \"Something went wrong\"","u":[],"v":"","r":"O","q":"gmail won't load"},
                  {"t":"Gmail search not working","u":[],"v":"","r":"S","q":"add gmail to iphone"},
                  {"t":"Gmail in iPhone Mail stuck on \"Checking for mail\" after iOS 26","u":[],"v":"","r":"S","q":"add gmail to iphone mail"}
                ]
              ],
              [
                "Cleaning up",
                [
                  {"t":"Unsubscribe and stop spam emails","u":["How to Stop Unwanted Emails on iPhone | Unsubscribe Emails in Gmail From iPhone | Block Spam Emails"],"v":"","r":"O","q":"gmail unsubscribe emails"},
                  {"t":"Delete all emails at once on iPhone","u":[],"v":"","r":"O","q":"gmail bulk delete old emails"},
                  {"t":"Recover deleted emails","u":["How To Recover Permanently/Temporarily Deleted Email from Gmail | Recover Deleted Mails"],"v":"","r":"O","q":"gmail bulk delete old emails"},
                  {"t":"Block a sender in Gmail","u":[],"v":"","r":"O","q":"gmail message blocked problem"}
                ]
              ],
              [
                "Contacts and profile",
                [
                  {"t":"Import Gmail contacts to iPhone","u":["How To Import Contacts From Gmail to iPhone | Sync Contacts to iPhone"],"v":"","r":"S","q":"contact gmail vers iphone"},
                  {"t":"Export iPhone contacts to Gmail","u":["How To Export iPhone Contacts To Gmail | Transfer iPhone Contacts to Gmail Easily"],"v":"","r":"S","q":"contact gmail vers iphone"},
                  {"t":"Change the name people see on your Gmail","u":["How To Change Email Address Name on Gmail || Change Your Google Address Name"],"v":"","r":"S","q":"gmail change password"}
                ]
              ]
            ]
          },
          {
            n: "Outlook",
            c: 2,
            ex: ["How to Sync iPhone Calendar with Outlook | Sync Outlook Calendar to iPhone","Fix Outlook Email Not Working on iPhone | Troubleshoot Outlook Issues on iPhone"],
            apps: [
              {
                n: "Outlook App",
                c: 2,
                ex: ["How to Sync iPhone Calendar with Outlook | Sync Outlook Calendar to iPhone","Fix Outlook Email Not Working on iPhone | Troubleshoot Outlook Issues on iPhone"]
              },
              {
                n: "Outlook.com",
                c: 0,
                ex: []
              },
              {
                n: "Hotmail",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Yahoo Mail",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Yahoo Mail App",
                c: 0,
                ex: []
              },
              {
                n: "Yahoo Mail Plus",
                c: 0,
                ex: []
              },
              {
                n: "Yahoo Account Key",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "iCloud Mail",
            c: 0,
            ex: [],
            apps: [
              {
                n: "iCloud Mail",
                c: 0,
                ex: []
              },
              {
                n: "Hide My Email",
                c: 0,
                ex: []
              },
              {
                n: "Custom Email Domain",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Proton Mail",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Proton Mail",
                c: 0,
                ex: []
              },
              {
                n: "Proton VPN",
                c: 0,
                ex: []
              },
              {
                n: "Proton Pass",
                c: 0,
                ex: []
              },
              {
                n: "Proton Drive",
                c: 0,
                ex: []
              }
            ]
          }
        ]
      },
      {
        f: "Cloud Storage",
        ph: 4,
        dev: ["iPhone","Android","Computer"],
        items: [
          {
            n: "iCloud",
            c: 42,
            ex: ["Apple Doesn’t Want You To Delete This From iCloud!","Fix “Sign in to iCloud to Back Up History. Tap Here for Instructions.” Error on WhatsApp on iPhone","How to Fix WhatsApp iCloud Backup Stuck on iPhone | WhatsApp Backup Not Completing","How To Sync Safari Web Browsing History to iCloud | Fix Safari Not Syncing With iCloud"],
            apps: [
              {
                n: "iCloud Drive",
                c: 3,
                ex: ["How to Fix iCloud Drive Loading Issue or iCloud Drive Stuck on Loading on iPhone","How to Fix iCloud Drive Taking Up Too Much Storage on iPhone | Free Up iCloud Space","How To Manage iCloud Drive Files on iPhone | Manage iCloud drive on IOS device"]
              },
              {
                n: "iCloud Photos",
                c: 3,
                ex: ["How to Fix \"Cannot Download Photo from iCloud\" on iPhone | iCloud Photos Not Downloading","How to Fix Unable to Load Issues on iPhone Photos | Photos Cannot Load On iCloud Photos in iOS 18","How to Solve Photos Are Not Showing in Gallery on iPhone | iCloud Photos Not Showing on iOS 18"]
              },
              {
                n: "iCloud Backup",
                c: 6,
                ex: ["How to Fix WhatsApp iCloud Backup Stuck on iPhone | WhatsApp Backup Not Completing","How to Fix iPhone Backup Failed for Not Enough Space in iCloud | iCloud Backup Failed","How to Fix iCloud Backup Not Working on iPhone | iCloud Backup Failed Solution","How to Fix “There Was a Problem Enabling iCloud Backup” on iPhone | iCloud Backup Failed"]
              },
              {
                n: "iCloud+",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Google Drive",
            c: 13,
            ex: ["How To Fix Google Drive Upload Failed On Mobile","Share Google Drive Link on WhatsApp Instantly | No More “File Not Sent” Errors!","How to Add Google Drive to Files App on iPhone | Access Cloud Files Seamlessly","How to Fix Google Drive Won't Delete Files on iPhone | Can't Remove Files From Google Drive"],
            apps: [
              {
                n: "Drive App",
                c: 13,
                ex: ["How To Fix Google Drive Upload Failed On Mobile","Share Google Drive Link on WhatsApp Instantly | No More “File Not Sent” Errors!","How to Add Google Drive to Files App on iPhone | Access Cloud Files Seamlessly","How to Fix Google Drive Won't Delete Files on iPhone | Can't Remove Files From Google Drive"]
              },
              {
                n: "Google One",
                c: 0,
                ex: []
              },
              {
                n: "Shared Drives",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Google Photos",
            c: 3,
            ex: ["How to Transfer All iPhone Pictures to Google Photos | iPhone to Google Photos Backup","How To Make Google Photos Default On iPhone | Set Google As the Default Photos App on iOS 18","How To Fix Google Photos Storage Full Problem on Phone | Free Up Google Photos Storage"],
            apps: [
              {
                n: "Photos App",
                c: 3,
                ex: ["How to Transfer All iPhone Pictures to Google Photos | iPhone to Google Photos Backup","How To Make Google Photos Default On iPhone | Set Google As the Default Photos App on iOS 18","How To Fix Google Photos Storage Full Problem on Phone | Free Up Google Photos Storage"]
              },
              {
                n: "Backup",
                c: 1,
                ex: ["How to Transfer All iPhone Pictures to Google Photos | iPhone to Google Photos Backup"]
              },
              {
                n: "Shared Albums",
                c: 0,
                ex: []
              },
              {
                n: "Memories",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "OneDrive",
            c: 0,
            ex: [],
            apps: [
              {
                n: "OneDrive App",
                c: 0,
                ex: []
              },
              {
                n: "OneDrive Backup",
                c: 0,
                ex: []
              },
              {
                n: "Personal Vault",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Dropbox",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Dropbox App",
                c: 0,
                ex: []
              },
              {
                n: "Dropbox Plus",
                c: 0,
                ex: []
              },
              {
                n: "Dropbox Transfer",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "MEGA",
            c: 0,
            ex: [],
            apps: [
              {
                n: "MEGA App",
                c: 0,
                ex: []
              },
              {
                n: "MEGA Pro",
                c: 0,
                ex: []
              },
              {
                n: "MEGAsync",
                c: 0,
                ex: []
              }
            ]
          }
        ]
      },
      {
        f: "Security & Passwords",
        ph: 4,
        dev: ["iPhone","Android","Computer","Watch"],
        items: [
          {
            n: "Google Authenticator",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Authenticator App",
                c: 0,
                ex: []
              },
              {
                n: "Google Cloud Sync",
                c: 0,
                ex: []
              },
              {
                n: "Move to New Phone",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Microsoft Authenticator",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Authenticator App",
                c: 0,
                ex: []
              },
              {
                n: "Backup & Restore",
                c: 0,
                ex: []
              },
              {
                n: "Passwordless Sign-in",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Apple Passwords",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Passwords App",
                c: 0,
                ex: []
              },
              {
                n: "iCloud Keychain",
                c: 0,
                ex: []
              },
              {
                n: "Passkeys",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "1Password",
            c: 0,
            ex: [],
            apps: [
              {
                n: "1Password App",
                c: 0,
                ex: []
              },
              {
                n: "Browser Extension",
                c: 0,
                ex: []
              },
              {
                n: "Families",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Bitwarden",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Bitwarden App",
                c: 0,
                ex: []
              },
              {
                n: "Bitwarden Authenticator",
                c: 0,
                ex: []
              },
              {
                n: "Browser Extension",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "LastPass",
            c: 0,
            ex: [],
            apps: [
              {
                n: "LastPass App",
                c: 0,
                ex: []
              },
              {
                n: "LastPass Authenticator",
                c: 0,
                ex: []
              },
              {
                n: "Vault Export",
                c: 0,
                ex: []
              }
            ]
          }
        ]
      },
      {
        f: "Money & Payments",
        ph: 1,
        dev: ["iPhone","Android","Computer","Watch"],
        items: [
          {
            n: "PayPal",
            c: 0,
            ex: [],
            apps: [
              {
                n: "PayPal App",
                c: 0,
                ex: []
              },
              {
                n: "PayPal Business",
                c: 0,
                ex: []
              },
              {
                n: "Venmo link",
                c: 0,
                ex: []
              },
              {
                n: "PayPal Credit",
                c: 0,
                ex: []
              },
              {
                n: "PayPal Debit Card",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Cash App",
            c: 1,
            ex: ["How to Download the Cash App on iPhone | Install the Cash App on iPhone"],
            apps: [
              {
                n: "Cash App",
                c: 1,
                ex: ["How to Download the Cash App on iPhone | Install the Cash App on iPhone"]
              },
              {
                n: "Cash Card",
                c: 0,
                ex: []
              },
              {
                n: "Cash App Investing",
                c: 0,
                ex: []
              },
              {
                n: "Cash App Borrow",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Venmo",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Venmo App",
                c: 0,
                ex: []
              },
              {
                n: "Venmo Debit Card",
                c: 0,
                ex: []
              },
              {
                n: "Venmo Business",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Zelle",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Zelle in Bank Apps",
                c: 0,
                ex: []
              },
              {
                n: "Zelle Standalone",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Wise",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Wise App",
                c: 0,
                ex: []
              },
              {
                n: "Wise Card",
                c: 0,
                ex: []
              },
              {
                n: "Wise Business",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Payoneer",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Payoneer App",
                c: 0,
                ex: []
              },
              {
                n: "Payoneer Card",
                c: 0,
                ex: []
              },
              {
                n: "Withdraw to Bank",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Revolut",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Revolut App",
                c: 0,
                ex: []
              },
              {
                n: "Revolut Card",
                c: 0,
                ex: []
              },
              {
                n: "Revolut Business",
                c: 0,
                ex: []
              },
              {
                n: "Revolut <18",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Apple Pay",
            c: 5,
            ex: ["How To Turn On Face ID for Wallet & Apple Pay on iPhone | Enable Face ID for Secure Payments","How to Add a Debit or Credit Card on iPhone | Set Up Apple Pay Easily","How To Fix Could not set up Apple pay Error in iPhone | Apple Pay services are currently unavailable","Fix \"Unable to Add Another Card\" in Apple Wallet | Can't Add Another Card to Apple Pay [Fixed]"],
            apps: [
              {
                n: "Apple Pay",
                c: 5,
                ex: ["How To Turn On Face ID for Wallet & Apple Pay on iPhone | Enable Face ID for Secure Payments","How to Add a Debit or Credit Card on iPhone | Set Up Apple Pay Easily","How To Fix Could not set up Apple pay Error in iPhone | Apple Pay services are currently unavailable","Fix \"Unable to Add Another Card\" in Apple Wallet | Can't Add Another Card to Apple Pay [Fixed]"]
              },
              {
                n: "Apple Cash",
                c: 0,
                ex: []
              },
              {
                n: "Apple Card",
                c: 0,
                ex: []
              },
              {
                n: "Wallet",
                c: 2,
                ex: ["How To Turn On Face ID for Wallet & Apple Pay on iPhone | Enable Face ID for Secure Payments","Fix \"Unable to Add Another Card\" in Apple Wallet | Can't Add Another Card to Apple Pay [Fixed]"]
              }
            ]
          },
          {
            n: "Google Wallet",
            c: 1,
            ex: ["Google Wallet Not Opening? Fix It Fast!"],
            apps: [
              {
                n: "Google Wallet",
                c: 1,
                ex: ["Google Wallet Not Opening? Fix It Fast!"]
              },
              {
                n: "Google Pay",
                c: 0,
                ex: []
              },
              {
                n: "Tap to Pay",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Skrill",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Skrill App",
                c: 0,
                ex: []
              },
              {
                n: "Skrill Card",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Chase",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Chase Mobile",
                c: 0,
                ex: []
              },
              {
                n: "Chase Card",
                c: 0,
                ex: []
              },
              {
                n: "Chase Online",
                c: 0,
                ex: []
              },
              {
                n: "Zelle in Chase",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Bank of America",
            c: 0,
            ex: [],
            apps: [
              {
                n: "BofA Mobile",
                c: 0,
                ex: []
              },
              {
                n: "Erica",
                c: 0,
                ex: []
              },
              {
                n: "Online Banking",
                c: 0,
                ex: []
              }
            ]
          }
        ]
      },
      {
        f: "Trading & Crypto",
        ph: 3,
        dev: ["iPhone","Android","Computer"],
        items: [
          {
            n: "Binance",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Binance App",
                c: 0,
                ex: []
              },
              {
                n: "Binance Pay",
                c: 0,
                ex: []
              },
              {
                n: "Binance Web3 Wallet",
                c: 0,
                ex: []
              },
              {
                n: "Binance P2P",
                c: 0,
                ex: []
              },
              {
                n: "Binance.US",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Coinbase",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Coinbase App",
                c: 0,
                ex: []
              },
              {
                n: "Coinbase Wallet",
                c: 0,
                ex: []
              },
              {
                n: "Coinbase One",
                c: 0,
                ex: []
              },
              {
                n: "Coinbase Card",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Robinhood",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Robinhood App",
                c: 0,
                ex: []
              },
              {
                n: "Robinhood Gold",
                c: 0,
                ex: []
              },
              {
                n: "Robinhood Crypto",
                c: 0,
                ex: []
              },
              {
                n: "Robinhood Retirement",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "eToro",
            c: 0,
            ex: [],
            apps: [
              {
                n: "eToro App",
                c: 0,
                ex: []
              },
              {
                n: "eToro Money",
                c: 0,
                ex: []
              },
              {
                n: "CopyTrader",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Crypto.com",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Crypto.com App",
                c: 0,
                ex: []
              },
              {
                n: "Crypto.com Card",
                c: 0,
                ex: []
              },
              {
                n: "Onchain Wallet",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "MetaTrader 5",
            c: 0,
            ex: [],
            apps: [
              {
                n: "MT5 Mobile",
                c: 0,
                ex: []
              },
              {
                n: "Broker Login",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "TradingView",
            c: 0,
            ex: [],
            apps: [
              {
                n: "TradingView App",
                c: 0,
                ex: []
              },
              {
                n: "TradingView Premium",
                c: 0,
                ex: []
              },
              {
                n: "Alerts",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Webull",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Webull App",
                c: 0,
                ex: []
              },
              {
                n: "Options Trading",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Bybit",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Bybit App",
                c: 0,
                ex: []
              },
              {
                n: "Bybit Card",
                c: 0,
                ex: []
              },
              {
                n: "Bybit P2P",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "OKX",
            c: 0,
            ex: [],
            apps: [
              {
                n: "OKX App",
                c: 0,
                ex: []
              },
              {
                n: "OKX Wallet",
                c: 0,
                ex: []
              },
              {
                n: "OKX P2P",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Trust Wallet",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Trust Wallet App",
                c: 0,
                ex: []
              },
              {
                n: "Browser Extension",
                c: 0,
                ex: []
              },
              {
                n: "Seed Phrase Backup",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "MetaMask",
            c: 0,
            ex: [],
            apps: [
              {
                n: "MetaMask App",
                c: 0,
                ex: []
              },
              {
                n: "MetaMask Extension",
                c: 0,
                ex: []
              },
              {
                n: "MetaMask Card",
                c: 0,
                ex: []
              }
            ]
          }
        ]
      },
      {
        f: "Streaming",
        ph: 3,
        dev: ["iPhone","Android","Computer","TV","Gaming"],
        items: [
          {
            n: "Netflix",
            c: 64,
            ex: ["Find Every Movie You Ever Watched on Netflix (iPhone Tutorial) | CHECK YOUR NETFLIX WATCH HISTORY","How to Add or Remove Shows and Moveis from Netflix My List","Netflix: How to Enable/Disable Autoplay for Next Episodes and Previews on iPhone","Can't Delete Netflix Profile? Why It's Missing! FIXED"],
            apps: [
              {
                n: "Netflix App",
                c: 64,
                ex: ["Find Every Movie You Ever Watched on Netflix (iPhone Tutorial) | CHECK YOUR NETFLIX WATCH HISTORY","How to Add or Remove Shows and Moveis from Netflix My List","Netflix: How to Enable/Disable Autoplay for Next Episodes and Previews on iPhone","Can't Delete Netflix Profile? Why It's Missing! FIXED"]
              },
              {
                n: "Netflix Games",
                c: 0,
                ex: []
              },
              {
                n: "Profiles & Household",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Prime Video",
            c: 4,
            ex: ["How to Change Quality on Amazon Prime Video | Change Playback Quality","How To Recover Amazon Prime Username and Password on iPhone | Find Prime Video Username & Password","How To Fix Amazon Prime Video Black Screen on iPhone | Amazon Prime not Working","How To Buy an Amazon Prime Video Premium Subscription on iPhone | Amazon Prime Subscription Plan"],
            apps: [
              {
                n: "Prime Video App",
                c: 4,
                ex: ["How to Change Quality on Amazon Prime Video | Change Playback Quality","How To Recover Amazon Prime Username and Password on iPhone | Find Prime Video Username & Password","How To Fix Amazon Prime Video Black Screen on iPhone | Amazon Prime not Working","How To Buy an Amazon Prime Video Premium Subscription on iPhone | Amazon Prime Subscription Plan"]
              },
              {
                n: "Prime Video Channels",
                c: 0,
                ex: []
              },
              {
                n: "Prime Membership",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Disney+",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Disney+",
                c: 0,
                ex: []
              },
              {
                n: "Hulu on Disney+",
                c: 0,
                ex: []
              },
              {
                n: "ESPN",
                c: 0,
                ex: []
              },
              {
                n: "Disney Bundle",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "HBO Max",
            c: 0,
            ex: [],
            apps: [
              {
                n: "HBO Max App",
                c: 0,
                ex: []
              },
              {
                n: "Plans & Billing",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Hulu",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Hulu App",
                c: 0,
                ex: []
              },
              {
                n: "Hulu + Live TV",
                c: 0,
                ex: []
              },
              {
                n: "Hulu on Disney+",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Paramount+",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Paramount+ App",
                c: 0,
                ex: []
              },
              {
                n: "Pluto TV",
                c: 0,
                ex: []
              },
              {
                n: "Showtime Plan",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Peacock",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Peacock App",
                c: 0,
                ex: []
              },
              {
                n: "Peacock Premium",
                c: 0,
                ex: []
              },
              {
                n: "Live Sports",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Apple TV",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Apple TV App",
                c: 0,
                ex: []
              },
              {
                n: "Apple TV Subscription",
                c: 0,
                ex: []
              },
              {
                n: "MLS Season Pass",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "YouTube TV",
            c: 0,
            ex: [],
            apps: [
              {
                n: "YouTube TV App",
                c: 0,
                ex: []
              },
              {
                n: "NFL Sunday Ticket",
                c: 0,
                ex: []
              },
              {
                n: "Family Sharing",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Crunchyroll",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Crunchyroll App",
                c: 0,
                ex: []
              },
              {
                n: "Crunchyroll Premium",
                c: 0,
                ex: []
              },
              {
                n: "Crunchyroll Game Vault",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Spotify",
            c: 12,
            ex: ["Listen to LOCAL SONGS on Spotify | No Hassle, 100% Works!","You Won’t Believe How Easy It Is to Create a Spotify Account in 2026!","How to Make Spotify a Default Music Player on iPhone | Set Spotify as the Default Music Player","How To Fix Spotify Playing Random Songs on iPhone | Stop Spotify From Playing Random Songs"],
            apps: [
              {
                n: "Spotify App",
                c: 12,
                ex: ["Listen to LOCAL SONGS on Spotify | No Hassle, 100% Works!","You Won’t Believe How Easy It Is to Create a Spotify Account in 2026!","How to Make Spotify a Default Music Player on iPhone | Set Spotify as the Default Music Player","How To Fix Spotify Playing Random Songs on iPhone | Stop Spotify From Playing Random Songs"]
              },
              {
                n: "Spotify Premium",
                c: 0,
                ex: []
              },
              {
                n: "Spotify Family",
                c: 0,
                ex: []
              },
              {
                n: "Spotify for Artists",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Apple Music",
            c: 6,
            ex: ["Apple Music Automix Not Working? Here’s How to Solve It (iOS 26)","How to Fix Apple Music Not Working on iPhone 8 Plus","How to Fix Songs Keep Pausing on iPhone | Apple Music Keeps Pausing on iPhone","How to Enable Crossfade Between Songs in Apple Music on iOS 17"],
            apps: [
              {
                n: "Apple Music App",
                c: 6,
                ex: ["Apple Music Automix Not Working? Here’s How to Solve It (iOS 26)","How to Fix Apple Music Not Working on iPhone 8 Plus","How to Fix Songs Keep Pausing on iPhone | Apple Music Keeps Pausing on iPhone","How to Enable Crossfade Between Songs in Apple Music on iOS 17"]
              },
              {
                n: "Apple Music on Android",
                c: 0,
                ex: []
              },
              {
                n: "Apple One",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "YouTube Music",
            c: 1,
            ex: ["How To Play YouTube Music In Background - Full Guide"],
            apps: [
              {
                n: "YouTube Music App",
                c: 1,
                ex: ["How To Play YouTube Music In Background - Full Guide"]
              },
              {
                n: "Music Premium",
                c: 0,
                ex: []
              },
              {
                n: "Library Upload",
                c: 0,
                ex: []
              }
            ]
          }
        ]
      },
      {
        f: "Creative & Editing",
        ph: 3,
        dev: ["iPhone","Android","Computer"],
        items: [
          {
            n: "CapCut",
            c: 82,
            ex: ["How to Change Username or Profile Picture in CapCut","Remove These Red and Green Lines Error on Capcut Videoplayback Glitching","How to fix insufficient storage in CapCut on iPhone","Turn your voice into a song using CapCut on iPhone"],
            apps: [
              {
                n: "CapCut App",
                c: 82,
                ex: ["How to Change Username or Profile Picture in CapCut","Remove These Red and Green Lines Error on Capcut Videoplayback Glitching","How to fix insufficient storage in CapCut on iPhone","Turn your voice into a song using CapCut on iPhone"]
              },
              {
                n: "CapCut Pro",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Canva",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Canva App",
                c: 0,
                ex: []
              },
              {
                n: "Canva Pro",
                c: 0,
                ex: []
              },
              {
                n: "Canva for Teams",
                c: 0,
                ex: []
              },
              {
                n: "Canva AI",
                c: 0,
                ex: []
              },
              {
                n: "Affinity",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Adobe Creative Cloud",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Creative Cloud App",
                c: 0,
                ex: []
              },
              {
                n: "Plans & Billing",
                c: 0,
                ex: []
              },
              {
                n: "Fonts & Libraries",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Photoshop",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Photoshop Mobile",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Lightroom",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Lightroom Mobile",
                c: 0,
                ex: []
              },
              {
                n: "Lightroom Classic",
                c: 0,
                ex: []
              },
              {
                n: "Presets",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Adobe Express",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Adobe Express App",
                c: 0,
                ex: []
              },
              {
                n: "Express Premium",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "InShot",
            c: 0,
            ex: [],
            apps: [
              {
                n: "InShot App",
                c: 0,
                ex: []
              },
              {
                n: "InShot Pro",
                c: 0,
                ex: []
              }
            ]
          }
        ]
      },
      {
        f: "Shopping",
        ph: 4,
        dev: ["iPhone","Android","Computer"],
        items: [
          {
            n: "Amazon",
            c: 45,
            ex: ["How to Boost Bass & Volume on Amazon Alexa | Make Your Echo Sound Better","There's a problem connecting to your device Amazon Alexa | How to Fix","Amazon Echo Dot Not Pairing to Bluetooth | Not Connecting | Fixed!","How to Fix Amazon Echo Distorted Sound | Clear Audio & Stop Crackling Noise Fast!"],
            apps: [
              {
                n: "Amazon Shopping",
                c: 45,
                ex: ["How to Boost Bass & Volume on Amazon Alexa | Make Your Echo Sound Better","There's a problem connecting to your device Amazon Alexa | How to Fix","Amazon Echo Dot Not Pairing to Bluetooth | Not Connecting | Fixed!","How to Fix Amazon Echo Distorted Sound | Clear Audio & Stop Crackling Noise Fast!"]
              },
              {
                n: "Amazon Prime",
                c: 6,
                ex: ["How to Log in to Amazon Prime on iPhone or Android | Sign into Amazon Prime","How to Change Quality on Amazon Prime Video | Change Playback Quality","How To Recover Amazon Prime Username and Password on iPhone | Find Prime Video Username & Password","How To Fix Amazon Prime Video Black Screen on iPhone | Amazon Prime not Working"]
              },
              {
                n: "Amazon Seller",
                c: 0,
                ex: []
              },
              {
                n: "Amazon Returns",
                c: 0,
                ex: []
              },
              {
                n: "Amazon Fresh",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Temu",
            c: 1,
            ex: ["How to Use Referral Code on Temu on iPhone | Temu Referral Code"],
            apps: [
              {
                n: "Temu App",
                c: 1,
                ex: ["How to Use Referral Code on Temu on iPhone | Temu Referral Code"]
              },
              {
                n: "Temu Orders & Refunds",
                c: 0,
                ex: []
              },
              {
                n: "Temu Credits",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Shein",
            c: 2,
            ex: ["How to Login to Shein Account on Shein App on iPhone | Sign in to Shein App","How to Place an Order on the Shein App on iPhone | How to Order from Shein Safely"],
            apps: [
              {
                n: "Shein App",
                c: 2,
                ex: ["How to Login to Shein Account on Shein App on iPhone | Sign in to Shein App","How to Place an Order on the Shein App on iPhone | How to Order from Shein Safely"]
              },
              {
                n: "Shein Points",
                c: 0,
                ex: []
              },
              {
                n: "Shein Returns",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "eBay",
            c: 0,
            ex: [],
            apps: [
              {
                n: "eBay App",
                c: 0,
                ex: []
              },
              {
                n: "eBay Seller",
                c: 0,
                ex: []
              },
              {
                n: "eBay Returns",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "AliExpress",
            c: 0,
            ex: [],
            apps: [
              {
                n: "AliExpress App",
                c: 0,
                ex: []
              },
              {
                n: "Disputes & Refunds",
                c: 0,
                ex: []
              },
              {
                n: "Choice",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Walmart",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Walmart App",
                c: 0,
                ex: []
              },
              {
                n: "Walmart+",
                c: 0,
                ex: []
              },
              {
                n: "Walmart Pay",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Vinted",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Vinted App",
                c: 0,
                ex: []
              },
              {
                n: "Vinted Go",
                c: 0,
                ex: []
              },
              {
                n: "Vinted Wallet",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Etsy",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Etsy App",
                c: 0,
                ex: []
              },
              {
                n: "Etsy Seller",
                c: 0,
                ex: []
              },
              {
                n: "Etsy Payments",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Facebook Marketplace",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Marketplace",
                c: 0,
                ex: []
              },
              {
                n: "Marketplace Shipping",
                c: 0,
                ex: []
              },
              {
                n: "Seller Ratings",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Shopify",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Shopify Admin",
                c: 0,
                ex: []
              },
              {
                n: "Shop App",
                c: 0,
                ex: []
              },
              {
                n: "Shopify POS",
                c: 0,
                ex: []
              },
              {
                n: "Shopify Payments",
                c: 0,
                ex: []
              }
            ]
          }
        ]
      },
      {
        f: "Food, Ride & Travel",
        ph: 4,
        dev: ["iPhone","Android","Computer","Watch"],
        items: [
          {
            n: "Uber",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Uber App",
                c: 0,
                ex: []
              },
              {
                n: "Uber One",
                c: 0,
                ex: []
              },
              {
                n: "Uber Driver",
                c: 0,
                ex: []
              },
              {
                n: "Uber Teens",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Uber Eats",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Uber Eats App",
                c: 0,
                ex: []
              },
              {
                n: "Uber Eats Merchant",
                c: 0,
                ex: []
              },
              {
                n: "Refunds",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "DoorDash",
            c: 0,
            ex: [],
            apps: [
              {
                n: "DoorDash App",
                c: 0,
                ex: []
              },
              {
                n: "DashPass",
                c: 0,
                ex: []
              },
              {
                n: "Dasher App",
                c: 0,
                ex: []
              },
              {
                n: "DoorDash Merchant",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Lyft",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Lyft App",
                c: 0,
                ex: []
              },
              {
                n: "Lyft Driver",
                c: 0,
                ex: []
              },
              {
                n: "Lyft Pink",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Grab",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Grab App",
                c: 0,
                ex: []
              },
              {
                n: "GrabPay",
                c: 0,
                ex: []
              },
              {
                n: "GrabFood",
                c: 0,
                ex: []
              },
              {
                n: "Grab Driver",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Bolt",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Bolt App",
                c: 0,
                ex: []
              },
              {
                n: "Bolt Food",
                c: 0,
                ex: []
              },
              {
                n: "Bolt Driver",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Airbnb",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Airbnb App",
                c: 0,
                ex: []
              },
              {
                n: "Airbnb Host",
                c: 0,
                ex: []
              },
              {
                n: "Airbnb Experiences",
                c: 0,
                ex: []
              },
              {
                n: "Refunds",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Booking.com",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Booking App",
                c: 0,
                ex: []
              },
              {
                n: "Genius",
                c: 0,
                ex: []
              },
              {
                n: "Booking Partner Hub",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Expedia",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Expedia App",
                c: 0,
                ex: []
              },
              {
                n: "One Key",
                c: 0,
                ex: []
              },
              {
                n: "Hotels.com",
                c: 0,
                ex: []
              },
              {
                n: "Vrbo",
                c: 0,
                ex: []
              }
            ]
          }
        ]
      },
      {
        f: "Dating",
        ph: 4,
        dev: ["iPhone","Android"],
        items: [
          {
            n: "Tinder",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Tinder App",
                c: 0,
                ex: []
              },
              {
                n: "Tinder Gold & Platinum",
                c: 0,
                ex: []
              },
              {
                n: "Tinder Verification",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Hinge",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Hinge App",
                c: 0,
                ex: []
              },
              {
                n: "Hinge+ & HingeX",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Bumble",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Bumble App",
                c: 0,
                ex: []
              },
              {
                n: "Bumble Premium",
                c: 0,
                ex: []
              },
              {
                n: "Bumble BFF",
                c: 0,
                ex: []
              }
            ]
          }
        ]
      },
      {
        f: "Phone Carrier Accounts",
        ph: 4,
        dev: ["iPhone","Android","Computer"],
        items: [
          {
            n: "T-Mobile (T-Life)",
            c: 0,
            ex: [],
            apps: [
              {
                n: "T-Life App",
                c: 0,
                ex: []
              },
              {
                n: "T-Mobile Account",
                c: 0,
                ex: []
              },
              {
                n: "Metro by T-Mobile",
                c: 0,
                ex: []
              },
              {
                n: "eSIM",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Verizon",
            c: 0,
            ex: [],
            apps: [
              {
                n: "My Verizon App",
                c: 0,
                ex: []
              },
              {
                n: "Verizon Account",
                c: 0,
                ex: []
              },
              {
                n: "Visible",
                c: 0,
                ex: []
              },
              {
                n: "eSIM",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "AT&T",
            c: 0,
            ex: [],
            apps: [
              {
                n: "myAT&T App",
                c: 0,
                ex: []
              },
              {
                n: "AT&T Account",
                c: 0,
                ex: []
              },
              {
                n: "Cricket",
                c: 0,
                ex: []
              },
              {
                n: "eSIM",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Vodafone",
            c: 0,
            ex: [],
            apps: [
              {
                n: "My Vodafone App",
                c: 0,
                ex: []
              },
              {
                n: "Vodafone Account",
                c: 0,
                ex: []
              },
              {
                n: "eSIM",
                c: 0,
                ex: []
              }
            ]
          }
        ]
      },
      {
        f: "Government & Tax",
        ph: 4,
        dev: ["iPhone","Android","Computer"],
        items: [
          {
            n: "TurboTax",
            c: 0,
            ex: [],
            apps: [
              {
                n: "TurboTax App",
                c: 0,
                ex: []
              },
              {
                n: "TurboTax Online",
                c: 0,
                ex: []
              },
              {
                n: "Refund Tracking",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "IRS",
            c: 0,
            ex: [],
            apps: [
              {
                n: "IRS Online Account",
                c: 0,
                ex: []
              },
              {
                n: "IRS2Go",
                c: 0,
                ex: []
              },
              {
                n: "Where's My Refund",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "ID.me",
            c: 0,
            ex: [],
            apps: [
              {
                n: "ID.me App",
                c: 0,
                ex: []
              },
              {
                n: "Identity Verification",
                c: 0,
                ex: []
              },
              {
                n: "ID.me Wallet",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Login.gov",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Login.gov Account",
                c: 0,
                ex: []
              },
              {
                n: "Identity Verification",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "HMRC",
            c: 0,
            ex: [],
            apps: [
              {
                n: "HMRC App",
                c: 0,
                ex: []
              },
              {
                n: "Government Gateway",
                c: 0,
                ex: []
              },
              {
                n: "GOV.UK One Login",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "myGov",
            c: 0,
            ex: [],
            apps: [
              {
                n: "myGov App",
                c: 0,
                ex: []
              },
              {
                n: "myGov Account",
                c: 0,
                ex: []
              },
              {
                n: "Medicare",
                c: 0,
                ex: []
              },
              {
                n: "Centrelink",
                c: 0,
                ex: []
              },
              {
                n: "ATO",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "CRA",
            c: 0,
            ex: [],
            apps: [
              {
                n: "CRA My Account",
                c: 0,
                ex: []
              },
              {
                n: "CRA BizApp",
                c: 0,
                ex: []
              },
              {
                n: "My Benefits",
                c: 0,
                ex: []
              }
            ]
          }
        ]
      },
      {
        f: "Freelance & Jobs",
        ph: 4,
        dev: ["iPhone","Android","Computer"],
        items: [
          {
            n: "Upwork",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Upwork App",
                c: 0,
                ex: []
              },
              {
                n: "Upwork Connects",
                c: 0,
                ex: []
              },
              {
                n: "Upwork Payments",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Fiverr",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Fiverr App",
                c: 0,
                ex: []
              },
              {
                n: "Fiverr Pro",
                c: 0,
                ex: []
              },
              {
                n: "Fiverr Withdrawals",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Indeed",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Indeed Job Search",
                c: 0,
                ex: []
              },
              {
                n: "Indeed Employer",
                c: 0,
                ex: []
              },
              {
                n: "Indeed Resume",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "LinkedIn Jobs",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Job Search",
                c: 0,
                ex: []
              },
              {
                n: "Easy Apply",
                c: 0,
                ex: []
              },
              {
                n: "Open to Work",
                c: 0,
                ex: []
              }
            ]
          }
        ]
      },
      {
        f: "Education",
        ph: 4,
        dev: ["iPhone","Android","Computer"],
        items: [
          {
            n: "Google Classroom",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Classroom App",
                c: 0,
                ex: []
              },
              {
                n: "Classroom for Teachers",
                c: 0,
                ex: []
              },
              {
                n: "Assignments",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Duolingo",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Duolingo App",
                c: 0,
                ex: []
              },
              {
                n: "Super Duolingo",
                c: 0,
                ex: []
              },
              {
                n: "Duolingo Max",
                c: 0,
                ex: []
              },
              {
                n: "Streaks",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Coursera",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Coursera App",
                c: 0,
                ex: []
              },
              {
                n: "Coursera Plus",
                c: 0,
                ex: []
              },
              {
                n: "Certificates",
                c: 0,
                ex: []
              }
            ]
          }
        ]
      },
      {
        f: "Browsers & Family",
        ph: 4,
        dev: ["iPhone","Android","Computer"],
        items: [
          {
            n: "Google Chrome",
            c: 4,
            ex: ["Enable Google Chrome Default Ad Blocking to Stop Annoying Ads","How to Disable CAPTCHA Verification in Google Chrome","Fix Your Connection Is Not Private Google Chrome | NET::ERR_CERT_COMMON_NAME_INVALID error","Couldn't Connect to microphone and camera on Google Chrome Bowser (solved)"],
            apps: [
              {
                n: "Chrome Password Manager",
                c: 0,
                ex: []
              },
              {
                n: "Extensions",
                c: 0,
                ex: []
              }
            ],
            p: [
              [
                null,
                [
                  {"t":"Chrome sync not working on iPhone","u":[],"v":"","r":"S","q":"black chrome iphone cover"},
                  {"t":"Use Chrome passwords to autofill on iPhone","u":[],"v":"","r":"O","q":"iphone chrome password"},
                  {"t":"Make Chrome the default browser on iPhone","u":[],"v":"","r":"S","q":"iphone chrome browser"},
                  {"t":"\"Your connection is not private\" error","u":["Fix Your Connection Is Not Private Google Chrome | NET::ERR_CERT_COMMON_NAME_INVALID error"],"v":"","r":"W"}
                ]
              ]
            ]
          },
          {
            n: "Safari",
            c: 36,
            ex: ["How To Sync Safari Web Browsing History to iCloud | Fix Safari Not Syncing With iCloud","How to Fix Safari Cannot Open Page on iPhone | Solve Safari Not Opening Website on iOS","How To Translate Web Pages on iPhone Safari | Use Auto Translation For Safari Pages on iPhone","How to Fix 403 Forbidden Error on Safari Browser on iPhone | Safari 403 Forbidden Solution in iOS 18"],
            apps: [
              {
                n: "Safari on iPhone",
                c: 9,
                ex: ["How to Save a Webpage As a PDF Document in Safari on iPhone | Convert Sites To PDFs on iPhone","How to Reset Safari Browser on iPhone | Clear History and Data of Safari on iPhone","How to Resolve the 'Too Many Redirects' Error in Safari on iPhone | Safari Cannot Open Page on iOS","How to remove Frequently Visited Sites in Safari on iPhone | Disable Frequently Visited on iOS"]
              },
              {
                n: "Safari Extensions",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Microsoft Edge",
            c: 1,
            ex: ["Fix YouTube Not Working in Microsoft Edge | Videos Not Loading /Playing"],
            apps: [
              {
                n: "Edge App",
                c: 1,
                ex: ["Fix YouTube Not Working in Microsoft Edge | Videos Not Loading /Playing"]
              },
              {
                n: "Edge Sync",
                c: 0,
                ex: []
              },
              {
                n: "Copilot in Edge",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Firefox",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Firefox App",
                c: 0,
                ex: []
              },
              {
                n: "Mozilla Account",
                c: 0,
                ex: []
              },
              {
                n: "Firefox Focus",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Google Family Link",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Family Link App",
                c: 0,
                ex: []
              },
              {
                n: "Supervised Accounts",
                c: 0,
                ex: []
              },
              {
                n: "Screen Time Limits",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Life360",
            c: 1,
            ex: ["How to Leave a Life360 Circle on iPhone | Leave a Group Circle on Life360"],
            apps: [
              {
                n: "Life360 App",
                c: 1,
                ex: ["How to Leave a Life360 Circle on iPhone | Leave a Group Circle on Life360"]
              },
              {
                n: "Life360 Membership",
                c: 0,
                ex: []
              },
              {
                n: "Tile",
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
    d: "Android",
    folders: [
      {
        f: "Main Accounts",
        ph: 1,
        dev: ["iPhone","Android","Computer","Watch","TV","Gaming"],
        items: [
          {
            n: "Google Account",
            c: 6,
            ex: ["How to Add 2nd Google Account to GOOGLE Android TV","How to Add and Remove Google Account on XIAOMI & Redmi Phones | Manage Google Account on MIUI","How To Reset Gmail id Password on Android | Reset Your Google Account Password","How To See Google Account/Gmail Password On Android"],
            apps: [
              {
                n: "Gmail",
                c: 12,
                ex: ["How to Check Your Gmail Linked eFootball Account on Android","Gmail Notifications Not Working Android - FIXED","Can’t Sign Out of Gmail on Your Android? Here's How to Fix It","How to Fix Gmail Notifications Not Showing Up on Samsung Galaxy Phones"]
              },
              {
                n: "YouTube",
                c: 4,
                ex: ["YouTube Voice Search Not Working on Google Android TV","How to Cast YouTube to Android to GOOGLE TV","How to Fix Switch To Youtube.com Problem on Samsung Phone | This Version Of YouTube Is Out Of Date","Watch YouTube in PIP (Picture in Picture) Mode for FREE on Samsung Galaxy Phones"]
              },
              {
                n: "Google Drive",
                c: 4,
                ex: ["How to Download Videos From Google Drive on Android | Save Video on Android From Google Drive","How to Upload Files on Google Drive from Android | Save Files to Google Drive on Android","How to Enable Google Drive in My Files App On Samsung Galaxy Phones","Solve Google Drive keeps loading issues on android"]
              },
              {
                n: "Google Photos",
                c: 2,
                ex: ["How to Set Screen Saver to Display Pictures in Google Photos on Samsung","How To Fix Google Photos Not Syncing Automatically Issue on Android"]
              },
              {
                n: "Google Play Store",
                c: 15,
                ex: ["How to Fix Google Play Store Stuck on Pending Downloads on Google Pixel","How to Hide Apps & Games from Play Store | Android Secret Tips","Amazon Alexa App Not Install Download Problem Solve On Play Store Android","Google Play Protect Is a Privacy Nightmare Hiding in Your Android Phone"]
              },
              {
                n: "Google Maps",
                c: 1,
                ex: ["How To Fix Google Maps not Working on Android | Solve Google Maps Navigation/Direction Issue"]
              },
              {
                n: "Google Meet",
                c: 0,
                ex: []
              },
              {
                n: "Google Wallet",
                c: 0,
                ex: []
              },
              {
                n: "Gemini",
                c: 2,
                ex: ["How to Completely Disable and Remove Gemini from Your Android Phone","Switch From Gemini To Google Assistant On Android"]
              }
            ]
          },
          {
            n: "Microsoft Account",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Outlook",
                c: 0,
                ex: []
              },
              {
                n: "OneDrive",
                c: 1,
                ex: ["How to Enable OneDrive In My Files App On Samsung Galaxy Phones"]
              },
              {
                n: "Microsoft 365",
                c: 0,
                ex: []
              },
              {
                n: "Microsoft Teams",
                c: 0,
                ex: []
              },
              {
                n: "Xbox",
                c: 1,
                ex: ["Tech Analytic 360 – Fix Any Tech Problem on Android, iPhone, PS4, PS5, Xbox, Nintendo, TV & More"]
              },
              {
                n: "Minecraft",
                c: 0,
                ex: []
              },
              {
                n: "Copilot",
                c: 0,
                ex: []
              },
              {
                n: "Microsoft Authenticator",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Meta Accounts Center",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Facebook",
                c: 45,
                ex: ["How to Create a Facebook Account on Android Step By Step","Change Your Facebook Name on Android in Under 2 Minutes","Change Your Facebook Email on Android in 2 Minutes","How to Tag Friends in Facebook Posts on Android"]
              },
              {
                n: "Instagram",
                c: 23,
                ex: ["How to Fix Instagram Login Issue On Android","How I Set Up Instagram on Android in Just Minutes","How to Fix Instagram 'Session Expired' on Android","Fix Couldn't Upload Photos on Instagram from Android"]
              },
              {
                n: "WhatsApp",
                c: 44,
                ex: ["How To Install 3 WhatsApp On 1 Android Phone?","How to Add Bio or Description on WhatsApp | Set WhatsApp About Status on iPhone & Android","How to Check If Someone Is Online on WhatsApp | See WhatsApp Online Status on iPhone & Android","How To Hide WhatsApp Profile Picture From Everyone On Android | Hide WhatsApp DP on Android"]
              },
              {
                n: "Messenger",
                c: 59,
                ex: ["How To Download Facebook Messenger Conversations on Android","How to Delete a Poll on Facebook Messenger on Android","How to Deactivate a Group Chat in Facebook Messenger on Android","How to Fix App Lock Not Showing on Messenger Android | Messenger App Lock Problem Solved"]
              },
              {
                n: "Threads",
                c: 0,
                ex: []
              },
              {
                n: "Meta AI",
                c: 0,
                ex: []
              },
              {
                n: "Meta Quest",
                c: 0,
                ex: []
              },
              {
                n: "Meta Business Suite",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Amazon Account",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Amazon Shopping",
                c: 5,
                ex: ["Amazon Alexa App Not Install Download Problem Solve On Play Store Android","Use Alexa on Android Phone | How to Install Amazon Alexa on ANY Android Phone","How to Download & Install Amazon Alexa App on Android","How to Log in to Amazon Prime on iPhone or Android | Sign into Amazon Prime"]
              },
              {
                n: "Prime Video",
                c: 0,
                ex: []
              },
              {
                n: "Amazon Music",
                c: 0,
                ex: []
              },
              {
                n: "Kindle",
                c: 0,
                ex: []
              },
              {
                n: "Audible",
                c: 0,
                ex: []
              },
              {
                n: "Alexa",
                c: 3,
                ex: ["Amazon Alexa App Not Install Download Problem Solve On Play Store Android","Use Alexa on Android Phone | How to Install Amazon Alexa on ANY Android Phone","How to Download & Install Amazon Alexa App on Android"]
              },
              {
                n: "Twitch",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Adobe Account",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Photoshop",
                c: 0,
                ex: []
              },
              {
                n: "Lightroom",
                c: 0,
                ex: []
              },
              {
                n: "Premiere Pro",
                c: 0,
                ex: []
              },
              {
                n: "Acrobat",
                c: 0,
                ex: []
              },
              {
                n: "Adobe Express",
                c: 0,
                ex: []
              },
              {
                n: "Illustrator",
                c: 0,
                ex: []
              },
              {
                n: "Creative Cloud",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Samsung Account",
            c: 1,
            ex: ["How To Add Samsung Account To Samsung Phones | Link Samsung ID With Samsung Phone"],
            apps: [
              {
                n: "Samsung Cloud",
                c: 0,
                ex: []
              },
              {
                n: "Samsung Wallet",
                c: 0,
                ex: []
              },
              {
                n: "Galaxy Store",
                c: 1,
                ex: ["How to Fix Galaxy Store Not Downloading Apps on Samsung Phones | Galaxy Store Not working"]
              },
              {
                n: "Find My Mobile",
                c: 0,
                ex: []
              },
              {
                n: "Samsung Health",
                c: 0,
                ex: []
              },
              {
                n: "SmartThings",
                c: 0,
                ex: []
              },
              {
                n: "Samsung Pass",
                c: 3,
                ex: ["How to Set Autofill Service to Google or Samsung Pass to Save Username Password on Samsung Phone","How to Change Samsung Pass Autofill to Google or LastPass | Samsung Phone Autofill Password Settings","How to Enable or Disable Password Autofill Service on Samsung Phone | Activate Samsung Pass Autofill"]
              }
            ]
          },
          {
            n: "Xiaomi Account",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Xiaomi Cloud",
                c: 0,
                ex: []
              },
              {
                n: "Find Device",
                c: 0,
                ex: []
              },
              {
                n: "GetApps",
                c: 0,
                ex: []
              },
              {
                n: "Mi Home",
                c: 0,
                ex: []
              },
              {
                n: "Mi Fitness",
                c: 0,
                ex: []
              }
            ]
          }
        ]
      },
      {
        f: "Gaming Accounts",
        ph: 3,
        dev: ["iPhone","Android","Computer","Gaming"],
        items: [
          {
            n: "Google Play Games",
            c: 2,
            ex: ["How to PLAY Games on Netflix Android | We Tried Netflix Gaming","How to Play Games in Facebook Messenger on Android | Messenger Games Guide"]
          },
          {
            n: "Google Play Pass",
            c: 0,
            ex: []
          },
          {
            n: "Play Store game purchases",
            c: 1,
            ex: ["Enable or Disable In-App Vibrations on Telegram on Android | Control Vibration Alerts in Telegram"]
          },
          {
            n: "Roblox",
            c: 26,
            ex: ["How I Got My Deleted Roblox Account Back on Android!","Delete Your Roblox Account on Android Before It's Too Late","How To Set Screen Time On Roblox (Android) | Limit Roblox Screen Time on Android","How To Turn Off Share Activity in Roblox on Android"]
          },
          {
            n: "Fortnite",
            c: 0,
            ex: []
          },
          {
            n: "Call of Duty Mobile",
            c: 10,
            ex: ["How to Log Out from Call of Duty on iPhone or Android | Sign Out from Call of Duty","Fix Call of Duty Mobile Automatically Closing problem on Android | COD Auto Close Issue","How to Fix Call of Duty Mobile App is Not Working Today Issue on Android","Fix Call Of Duty Mobile Loading Timeout Issue on Android | Solve Loading Timeout and Network Error"]
          },
          {
            n: "PUBG Mobile & BGMI",
            c: 6,
            ex: ["How To Change PUBG Account On PUBG Android","How To Check PUBG/BGMI Mobile Server on Android | Check PUBG Server status","How To Fix PUBG Mobile Lagging Issue on Android | Solve Frame Drop Issue in PUBG","How To Fix PUBG Mobile High Ping & Lag Issue on Android | Reduce high Ping in BGMI"]
          },
          {
            n: "Free Fire",
            c: 12,
            ex: ["Fix Free Fire Loading Problem On Android","Free Fire Black Screen Problem Solved | Solve Free Fire Black Screen Problem ON Android","FIX Free Fire Restart or Minimize Restart Problem on Android (Game Reload Issue)","FIX Free Fire Restarts After Every Call | FIX This Free Fire Android Bug in 2 Minutes!"]
          },
          {
            n: "Supercell ID",
            c: 0,
            ex: []
          },
          {
            n: "Mobile Legends",
            c: 28,
            ex: ["Mobile Legends Black Screen Fix That Actually Works on Android","Mobile Legends Stuck at 99% Loading? FIX It Fast on Android","Mobile Legends Not Working on Android? NOT OPENING!","Mobile Legends Stuck on Loading Screen? FIX MLBB Not Opening on Android"]
          },
          {
            n: "Genshin Impact",
            c: 9,
            ex: ["How To Fix Genshin Impact Error Code 31-4302 on Android | Solve Genshin Impact Error Code","How To Fix Genshin Impact Keeps Crashing Issue on android","Fix genshin impact server down problem on android | Server down today!!","How To Fix Genshin Impact Reconnecting to Server Issue on Android"]
          },
          {
            n: "Pokémon GO",
            c: 5,
            ex: ["How To Fix Pokemon Go Stuck on Black/White Screen on Android | Pokemon Go Black/White Screen Issue","How To Fix Pokemon GO App Keeps Crashing/Stopping Problem Android | Pokemon GO Auto Closing Issue","How To Fix Pokemon Go Lagging/Slowing Issue on Android || Play Pokemon Go without Lag","How To Fix Pokemon Go Stuck on Loading Screen Android | Solve Pokemon Go Keep Loading Issue"]
          }
        ]
      },
      {
        f: "Messaging",
        ph: 2,
        dev: ["iPhone","Android","Computer","Watch"],
        items: [
          {
            n: "WhatsApp",
            c: 44,
            ex: ["How To Install 3 WhatsApp On 1 Android Phone?","How to Add Bio or Description on WhatsApp | Set WhatsApp About Status on iPhone & Android","How to Check If Someone Is Online on WhatsApp | See WhatsApp Online Status on iPhone & Android","How To Hide WhatsApp Profile Picture From Everyone On Android | Hide WhatsApp DP on Android"],
            apps: [
              {
                n: "WhatsApp",
                c: 44,
                ex: ["How To Install 3 WhatsApp On 1 Android Phone?","How to Add Bio or Description on WhatsApp | Set WhatsApp About Status on iPhone & Android","How to Check If Someone Is Online on WhatsApp | See WhatsApp Online Status on iPhone & Android","How To Hide WhatsApp Profile Picture From Everyone On Android | Hide WhatsApp DP on Android"]
              },
              {
                n: "WhatsApp Business",
                c: 0,
                ex: []
              },
              {
                n: "Channels",
                c: 0,
                ex: []
              },
              {
                n: "Status",
                c: 4,
                ex: ["How to Add Bio or Description on WhatsApp | Set WhatsApp About Status on iPhone & Android","How to Check If Someone Is Online on WhatsApp | See WhatsApp Online Status on iPhone & Android","How to Fix WhatsApp Last Seen Not Showing on Android | Fix Online Status Missing on WhatsApp Chats","How To Add Music in WhatsApp Status Photo on Android"]
              },
              {
                n: "Communities",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Messenger",
            c: 59,
            ex: ["How To Download Facebook Messenger Conversations on Android","How to Delete a Poll on Facebook Messenger on Android","How to Deactivate a Group Chat in Facebook Messenger on Android","How to Fix App Lock Not Showing on Messenger Android | Messenger App Lock Problem Solved"],
            apps: [
              {
                n: "Messenger App",
                c: 59,
                ex: ["How To Download Facebook Messenger Conversations on Android","How to Delete a Poll on Facebook Messenger on Android","How to Deactivate a Group Chat in Facebook Messenger on Android","How to Fix App Lock Not Showing on Messenger Android | Messenger App Lock Problem Solved"]
              },
              {
                n: "Messenger Kids",
                c: 0,
                ex: []
              },
              {
                n: "Group Chats",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Telegram",
            c: 20,
            ex: ["Fix Telegram Too Many Attempts on Android","Delete Two-Step Verification on Telegram | Turn Off Two Step Verification on Android","How To Enable Sensitive Content on Telegram Android","Enable SENSITIVE Content on Telegram Android NOW"],
            apps: [
              {
                n: "Telegram",
                c: 20,
                ex: ["Fix Telegram Too Many Attempts on Android","Delete Two-Step Verification on Telegram | Turn Off Two Step Verification on Android","How To Enable Sensitive Content on Telegram Android","Enable SENSITIVE Content on Telegram Android NOW"]
              },
              {
                n: "Telegram Premium",
                c: 0,
                ex: []
              },
              {
                n: "Channels & Bots",
                c: 0,
                ex: []
              },
              {
                n: "Telegram Stars",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Snapchat",
            c: 33,
            ex: ["How To Fix Snapchat Not Letting You Create New Account | Fix Snapchat Signup Issue on Android","How to Fix Could Not Connect Error in Snapchat Android | Snapchat Cant Connect to the Internet","How to Clear Search History on Snapchat on Android","How to Backup Snapchat Account on Android | Backup Snapchat Data"],
            apps: [
              {
                n: "Snapchat",
                c: 33,
                ex: ["How To Fix Snapchat Not Letting You Create New Account | Fix Snapchat Signup Issue on Android","How to Fix Could Not Connect Error in Snapchat Android | Snapchat Cant Connect to the Internet","How to Clear Search History on Snapchat on Android","How to Backup Snapchat Account on Android | Backup Snapchat Data"]
              },
              {
                n: "Snapchat+",
                c: 0,
                ex: []
              },
              {
                n: "Snap Map",
                c: 0,
                ex: []
              },
              {
                n: "My AI",
                c: 0,
                ex: []
              },
              {
                n: "Memories",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Viber",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Viber",
                c: 0,
                ex: []
              },
              {
                n: "Viber Out",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "WeChat",
            c: 0,
            ex: [],
            apps: [
              {
                n: "WeChat",
                c: 0,
                ex: []
              },
              {
                n: "WeChat Pay",
                c: 0,
                ex: []
              },
              {
                n: "Mini Programs",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "LINE",
            c: 0,
            ex: [],
            apps: [
              {
                n: "LINE",
                c: 0,
                ex: []
              },
              {
                n: "LINE Pay",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "imo",
            c: 0,
            ex: [],
            apps: [
              {
                n: "imo",
                c: 0,
                ex: []
              },
              {
                n: "imo Premium",
                c: 0,
                ex: []
              },
              {
                n: "imo Video Calls",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Discord",
            c: 8,
            ex: ["How to Fix Discord Black Screen Problem on Android | Discord Black Screen Issue Solved","How To Unban Discord Banned Account on Android | Get Unbanned From Discord","How To Fix Discord App Keeps Crashing/Stopping Issue on Android","How To Recover Disabled Discord Account on Android | Fix Your Account Has Been Disabled on Discord"],
            apps: [
              {
                n: "Discord",
                c: 8,
                ex: ["How to Fix Discord Black Screen Problem on Android | Discord Black Screen Issue Solved","How To Unban Discord Banned Account on Android | Get Unbanned From Discord","How To Fix Discord App Keeps Crashing/Stopping Issue on Android","How To Recover Disabled Discord Account on Android | Fix Your Account Has Been Disabled on Discord"]
              },
              {
                n: "Nitro",
                c: 0,
                ex: []
              },
              {
                n: "Discord Servers",
                c: 0,
                ex: []
              },
              {
                n: "Discord Bots",
                c: 0,
                ex: []
              }
            ]
          }
        ]
      },
      {
        f: "Social Media",
        ph: 2,
        dev: ["iPhone","Android","Computer","TV"],
        items: [
          {
            n: "Facebook",
            c: 45,
            ex: ["How to Create a Facebook Account on Android Step By Step","Change Your Facebook Name on Android in Under 2 Minutes","Change Your Facebook Email on Android in 2 Minutes","How to Tag Friends in Facebook Posts on Android"],
            apps: [
              {
                n: "Facebook App",
                c: 45,
                ex: ["How to Create a Facebook Account on Android Step By Step","Change Your Facebook Name on Android in Under 2 Minutes","Change Your Facebook Email on Android in 2 Minutes","How to Tag Friends in Facebook Posts on Android"]
              },
              {
                n: "Facebook Lite",
                c: 0,
                ex: []
              },
              {
                n: "Facebook Pages",
                c: 0,
                ex: []
              },
              {
                n: "Marketplace",
                c: 1,
                ex: ["Fix Facebook Video Watch icon & Facebook marketplace Missing issue on the Android"]
              },
              {
                n: "Facebook Dating",
                c: 0,
                ex: []
              },
              {
                n: "Groups",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Instagram",
            c: 23,
            ex: ["How to Fix Instagram Login Issue On Android","How I Set Up Instagram on Android in Just Minutes","How to Fix Instagram 'Session Expired' on Android","Fix Couldn't Upload Photos on Instagram from Android"],
            apps: [
              {
                n: "Instagram App",
                c: 23,
                ex: ["How to Fix Instagram Login Issue On Android","How I Set Up Instagram on Android in Just Minutes","How to Fix Instagram 'Session Expired' on Android","Fix Couldn't Upload Photos on Instagram from Android"]
              },
              {
                n: "Instagram Edits",
                c: 0,
                ex: []
              },
              {
                n: "Reels",
                c: 0,
                ex: []
              },
              {
                n: "Stories",
                c: 1,
                ex: ["How to Share Instagram Stories to Facebook on Android | Link Instagram Stories to Facebook"]
              },
              {
                n: "Instagram DMs",
                c: 0,
                ex: []
              },
              {
                n: "Close Friends",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "TikTok",
            c: 16,
            ex: ["How to Fix TikTok Region or Country NOT SHOWING Android","How To FIX the TikTok Story Feature Missing on Android","How to Fix Permanently Banned TikTok Account on iPhone or Android | TikTok Ban Appeal Guide","How to Hide TikTok Following List on Android | Make Following List Private on TikTok |"],
            apps: [
              {
                n: "TikTok App",
                c: 16,
                ex: ["How to Fix TikTok Region or Country NOT SHOWING Android","How To FIX the TikTok Story Feature Missing on Android","How to Fix Permanently Banned TikTok Account on iPhone or Android | TikTok Ban Appeal Guide","How to Hide TikTok Following List on Android | Make Following List Private on TikTok |"]
              },
              {
                n: "TikTok Lite",
                c: 0,
                ex: []
              },
              {
                n: "TikTok Studio",
                c: 0,
                ex: []
              },
              {
                n: "TikTok Shop",
                c: 0,
                ex: []
              },
              {
                n: "TikTok LIVE",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Threads",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Threads App",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "YouTube",
            c: 4,
            ex: ["YouTube Voice Search Not Working on Google Android TV","How to Cast YouTube to Android to GOOGLE TV","How to Fix Switch To Youtube.com Problem on Samsung Phone | This Version Of YouTube Is Out Of Date","Watch YouTube in PIP (Picture in Picture) Mode for FREE on Samsung Galaxy Phones"],
            apps: [
              {
                n: "YouTube App",
                c: 4,
                ex: ["YouTube Voice Search Not Working on Google Android TV","How to Cast YouTube to Android to GOOGLE TV","How to Fix Switch To Youtube.com Problem on Samsung Phone | This Version Of YouTube Is Out Of Date","Watch YouTube in PIP (Picture in Picture) Mode for FREE on Samsung Galaxy Phones"]
              },
              {
                n: "YouTube Premium",
                c: 0,
                ex: []
              },
              {
                n: "YouTube Shorts",
                c: 0,
                ex: []
              },
              {
                n: "YouTube Kids",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "X (Twitter)",
            c: 11,
            ex: ["How to Delete X or Twitter Account on Android | Remove Twitter/X Account from Android","How To Turn Off X (Twitter) Sensitive Content Setting on Android | Stop Censorship on X from Android","How to Change Your Display Name on X (Twitter) on Android | Update X Profile Name","How to See Comments on Twitter Posts on Android | Check Comments on X Posts"],
            apps: [
              {
                n: "X App",
                c: 5,
                ex: ["How to Delete X or Twitter Account on Android | Remove Twitter/X Account from Android","How To Turn Off X (Twitter) Sensitive Content Setting on Android | Stop Censorship on X from Android","How to Change Your Display Name on X (Twitter) on Android | Update X Profile Name","How to See Comments on Twitter Posts on Android | Check Comments on X Posts"]
              },
              {
                n: "X Premium",
                c: 0,
                ex: []
              },
              {
                n: "XChat",
                c: 0,
                ex: []
              },
              {
                n: "Grok on X",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Pinterest",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Pinterest App",
                c: 0,
                ex: []
              },
              {
                n: "Pinterest Business",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "LinkedIn",
            c: 0,
            ex: [],
            apps: [
              {
                n: "LinkedIn App",
                c: 0,
                ex: []
              },
              {
                n: "LinkedIn Premium",
                c: 0,
                ex: []
              },
              {
                n: "LinkedIn Learning",
                c: 0,
                ex: []
              },
              {
                n: "Sales Navigator",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Reddit",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Reddit App",
                c: 0,
                ex: []
              },
              {
                n: "Reddit Premium",
                c: 0,
                ex: []
              },
              {
                n: "Communities",
                c: 0,
                ex: []
              },
              {
                n: "Reddit Answers",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Lemon8",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Lemon8 App",
                c: 0,
                ex: []
              },
              {
                n: "Lemon8 Creator",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Twitch",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Twitch App",
                c: 0,
                ex: []
              },
              {
                n: "Twitch Turbo",
                c: 0,
                ex: []
              },
              {
                n: "Twitch Studio",
                c: 0,
                ex: []
              },
              {
                n: "Subscriptions & Bits",
                c: 0,
                ex: []
              }
            ]
          }
        ]
      },
      {
        f: "Creator & Business",
        ph: 4,
        dev: ["iPhone","Android","Computer"],
        items: [
          {
            n: "YouTube Studio",
            c: 0,
            ex: [],
            apps: [
              {
                n: "YouTube Studio App",
                c: 0,
                ex: []
              },
              {
                n: "YouTube Partner Program",
                c: 0,
                ex: []
              },
              {
                n: "YouTube Create",
                c: 0,
                ex: []
              },
              {
                n: "Channel Permissions",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Google AdSense",
            c: 0,
            ex: [],
            apps: [
              {
                n: "AdSense",
                c: 0,
                ex: []
              },
              {
                n: "AdSense for YouTube",
                c: 0,
                ex: []
              },
              {
                n: "Payments & Tax",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Meta Business Suite",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Business Suite",
                c: 0,
                ex: []
              },
              {
                n: "Meta Business Manager",
                c: 0,
                ex: []
              },
              {
                n: "Page Roles",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Meta Ads Manager",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Ads Manager",
                c: 0,
                ex: []
              },
              {
                n: "Boosted Posts",
                c: 0,
                ex: []
              },
              {
                n: "Meta Pixel",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Instagram Professional",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Creator Account",
                c: 0,
                ex: []
              },
              {
                n: "Business Account",
                c: 0,
                ex: []
              },
              {
                n: "Meta Verified",
                c: 0,
                ex: []
              },
              {
                n: "Instagram Subscriptions",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "TikTok Shop & Creator",
            c: 0,
            ex: [],
            apps: [
              {
                n: "TikTok Shop Seller",
                c: 0,
                ex: []
              },
              {
                n: "TikTok Creator Rewards",
                c: 0,
                ex: []
              },
              {
                n: "TikTok Ads Manager",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Google Business Profile",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Business Profile",
                c: 0,
                ex: []
              },
              {
                n: "Google Maps listing",
                c: 0,
                ex: []
              },
              {
                n: "Reviews",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Patreon",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Patreon App",
                c: 0,
                ex: []
              },
              {
                n: "Creator Page",
                c: 0,
                ex: []
              },
              {
                n: "Memberships",
                c: 0,
                ex: []
              }
            ]
          }
        ]
      },
      {
        f: "Creator Earnings",
        ph: 2,
        dev: ["iPhone","Android","Computer"],
        prob: ["{n} monetization not approved","{n} payout on hold or not received","Add or change your {n} payment method","{n} tax info (W-8BEN, W-9)","{n} PIN or address verification","{n} payment threshold not reached","{n} withdraw to bank failed","{n} demonetized or eligibility lost","{n} earnings dropped","{n} policy strike or suspension","Change payee or account name on {n}","{n} bank or identity verification"],
        items: [
          {
            n: "YouTube earnings",
            c: 0,
            ex: [],
            apps: [
              {
                n: "YouTube Partner Program",
                c: 0,
                ex: []
              },
              {
                n: "AdSense for YouTube",
                c: 0,
                ex: []
              },
              {
                n: "Memberships & Super Thanks",
                c: 0,
                ex: []
              },
              {
                n: "YouTube Shopping",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Facebook earnings",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Content Monetization",
                c: 0,
                ex: []
              },
              {
                n: "Facebook Stars",
                c: 0,
                ex: []
              },
              {
                n: "Facebook Subscriptions",
                c: 0,
                ex: []
              },
              {
                n: "Meta Payouts",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Instagram earnings",
            c: 1,
            ex: ["How to Add Collaboration on Instagram After Posting | Tag Paid Partnership on Instagram Posts"],
            apps: [
              {
                n: "Gifts",
                c: 0,
                ex: []
              },
              {
                n: "Instagram Subscriptions",
                c: 0,
                ex: []
              },
              {
                n: "Instagram Payouts",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "TikTok earnings",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Creator Rewards Program",
                c: 0,
                ex: []
              },
              {
                n: "LIVE Gifts",
                c: 0,
                ex: []
              },
              {
                n: "TikTok Shop Affiliate",
                c: 0,
                ex: []
              },
              {
                n: "TikTok Subscriptions",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Snapchat earnings",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Snapchat Monetization Program",
                c: 0,
                ex: []
              },
              {
                n: "Snap Star",
                c: 0,
                ex: []
              },
              {
                n: "Spotlight Earnings",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Shopify earnings",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Shopify Payments",
                c: 0,
                ex: []
              },
              {
                n: "Payouts",
                c: 0,
                ex: []
              },
              {
                n: "Shopify Balance",
                c: 0,
                ex: []
              },
              {
                n: "Shopify Tax",
                c: 0,
                ex: []
              }
            ]
          }
        ]
      },
      {
        f: "AI",
        ph: 2,
        dev: ["iPhone","Android","Computer","Watch"],
        items: [
          {
            n: "ChatGPT",
            c: 2,
            ex: ["How to make faceless video using iPhone or Android + chatgpt + capcut","How to Install the ChatGPT App on Android | Get ChatGPT on Mobile"],
            apps: [
              {
                n: "ChatGPT App",
                c: 2,
                ex: ["How to make faceless video using iPhone or Android + chatgpt + capcut","How to Install the ChatGPT App on Android | Get ChatGPT on Mobile"]
              },
              {
                n: "ChatGPT Plus & Pro",
                c: 0,
                ex: []
              },
              {
                n: "Sora",
                c: 0,
                ex: []
              },
              {
                n: "ChatGPT Voice",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Gemini",
            c: 2,
            ex: ["How to Completely Disable and Remove Gemini from Your Android Phone","Switch From Gemini To Google Assistant On Android"],
            apps: [
              {
                n: "Gemini App",
                c: 2,
                ex: ["How to Completely Disable and Remove Gemini from Your Android Phone","Switch From Gemini To Google Assistant On Android"]
              },
              {
                n: "Google AI Pro",
                c: 0,
                ex: []
              },
              {
                n: "Gemini in Gmail & Docs",
                c: 0,
                ex: []
              },
              {
                n: "NotebookLM",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Claude",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Claude App",
                c: 0,
                ex: []
              },
              {
                n: "Claude Pro & Max",
                c: 0,
                ex: []
              },
              {
                n: "Claude Code",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Microsoft Copilot",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Copilot App",
                c: 0,
                ex: []
              },
              {
                n: "Microsoft 365 Copilot",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Meta AI",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Meta AI App",
                c: 0,
                ex: []
              },
              {
                n: "Meta AI in WhatsApp",
                c: 0,
                ex: []
              },
              {
                n: "Meta AI Glasses",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Perplexity",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Perplexity App",
                c: 0,
                ex: []
              },
              {
                n: "Perplexity Pro",
                c: 0,
                ex: []
              },
              {
                n: "Comet Browser",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Grok",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Grok App",
                c: 0,
                ex: []
              },
              {
                n: "SuperGrok",
                c: 0,
                ex: []
              },
              {
                n: "Grok on X",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "DeepSeek",
            c: 0,
            ex: [],
            apps: [
              {
                n: "DeepSeek App",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Midjourney",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Midjourney Subscription",
                c: 0,
                ex: []
              }
            ]
          }
        ]
      },
      {
        f: "Office & Work",
        ph: 1,
        dev: ["iPhone","Android","Computer"],
        items: [
          {
            n: "Microsoft 365",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Word",
                c: 0,
                ex: []
              },
              {
                n: "Excel",
                c: 0,
                ex: []
              },
              {
                n: "PowerPoint",
                c: 0,
                ex: []
              },
              {
                n: "Microsoft 365 App",
                c: 0,
                ex: []
              },
              {
                n: "Subscription",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Google Workspace",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Google Docs",
                c: 0,
                ex: []
              },
              {
                n: "Google Sheets",
                c: 0,
                ex: []
              },
              {
                n: "Google Slides",
                c: 0,
                ex: []
              },
              {
                n: "Google Calendar",
                c: 0,
                ex: []
              },
              {
                n: "Workspace Admin",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Zoom",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Zoom Workplace",
                c: 0,
                ex: []
              },
              {
                n: "Zoom Meetings",
                c: 0,
                ex: []
              },
              {
                n: "Zoom Pro",
                c: 0,
                ex: []
              },
              {
                n: "Zoom Rooms",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Microsoft Teams",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Teams (work or school)",
                c: 0,
                ex: []
              },
              {
                n: "Teams Free",
                c: 0,
                ex: []
              },
              {
                n: "Teams Meetings",
                c: 0,
                ex: []
              },
              {
                n: "Teams Chat",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Google Meet",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Meet App",
                c: 0,
                ex: []
              },
              {
                n: "Meet in Gmail",
                c: 0,
                ex: []
              },
              {
                n: "Meet Recordings",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Slack",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Slack App",
                c: 0,
                ex: []
              },
              {
                n: "Slack Huddles",
                c: 0,
                ex: []
              },
              {
                n: "Slack Pro",
                c: 0,
                ex: []
              },
              {
                n: "Workspaces",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Notion",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Notion App",
                c: 0,
                ex: []
              },
              {
                n: "Notion Calendar",
                c: 0,
                ex: []
              },
              {
                n: "Notion Mail",
                c: 0,
                ex: []
              },
              {
                n: "Notion AI",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Trello",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Trello App",
                c: 0,
                ex: []
              },
              {
                n: "Trello Premium",
                c: 0,
                ex: []
              },
              {
                n: "Power-Ups",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Asana",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Asana App",
                c: 0,
                ex: []
              },
              {
                n: "Asana Premium",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "DocuSign",
            c: 0,
            ex: [],
            apps: [
              {
                n: "DocuSign App",
                c: 0,
                ex: []
              },
              {
                n: "eSignature",
                c: 0,
                ex: []
              },
              {
                n: "DocuSign Account Billing",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Calendly",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Calendly App",
                c: 0,
                ex: []
              },
              {
                n: "Calendly Integrations",
                c: 0,
                ex: []
              }
            ]
          }
        ]
      },
      {
        f: "Email",
        ph: 4,
        dev: ["iPhone","Android","Computer","Watch"],
        items: [
          {
            n: "Gmail",
            c: 12,
            ex: ["How to Check Your Gmail Linked eFootball Account on Android","Gmail Notifications Not Working Android - FIXED","Can’t Sign Out of Gmail on Your Android? Here's How to Fix It","How to Fix Gmail Notifications Not Showing Up on Samsung Galaxy Phones"],
            apps: [
              {
                n: "Gmail App",
                c: 12,
                ex: ["How to Check Your Gmail Linked eFootball Account on Android","Gmail Notifications Not Working Android - FIXED","Can’t Sign Out of Gmail on Your Android? Here's How to Fix It","How to Fix Gmail Notifications Not Showing Up on Samsung Galaxy Phones"]
              },
              {
                n: "Google One Storage",
                c: 0,
                ex: []
              },
              {
                n: "Inbox Filters",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Outlook",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Outlook App",
                c: 0,
                ex: []
              },
              {
                n: "Outlook.com",
                c: 0,
                ex: []
              },
              {
                n: "Hotmail",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Yahoo Mail",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Yahoo Mail App",
                c: 0,
                ex: []
              },
              {
                n: "Yahoo Mail Plus",
                c: 0,
                ex: []
              },
              {
                n: "Yahoo Account Key",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Proton Mail",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Proton Mail",
                c: 0,
                ex: []
              },
              {
                n: "Proton VPN",
                c: 0,
                ex: []
              },
              {
                n: "Proton Pass",
                c: 0,
                ex: []
              },
              {
                n: "Proton Drive",
                c: 0,
                ex: []
              }
            ]
          }
        ]
      },
      {
        f: "Cloud Storage",
        ph: 4,
        dev: ["iPhone","Android","Computer"],
        items: [
          {
            n: "Google Drive",
            c: 4,
            ex: ["How to Download Videos From Google Drive on Android | Save Video on Android From Google Drive","How to Upload Files on Google Drive from Android | Save Files to Google Drive on Android","How to Enable Google Drive in My Files App On Samsung Galaxy Phones","Solve Google Drive keeps loading issues on android"],
            apps: [
              {
                n: "Drive App",
                c: 4,
                ex: ["How to Download Videos From Google Drive on Android | Save Video on Android From Google Drive","How to Upload Files on Google Drive from Android | Save Files to Google Drive on Android","How to Enable Google Drive in My Files App On Samsung Galaxy Phones","Solve Google Drive keeps loading issues on android"]
              },
              {
                n: "Google One",
                c: 0,
                ex: []
              },
              {
                n: "Shared Drives",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Google Photos",
            c: 2,
            ex: ["How to Set Screen Saver to Display Pictures in Google Photos on Samsung","How To Fix Google Photos Not Syncing Automatically Issue on Android"],
            apps: [
              {
                n: "Photos App",
                c: 2,
                ex: ["How to Set Screen Saver to Display Pictures in Google Photos on Samsung","How To Fix Google Photos Not Syncing Automatically Issue on Android"]
              },
              {
                n: "Backup",
                c: 0,
                ex: []
              },
              {
                n: "Shared Albums",
                c: 0,
                ex: []
              },
              {
                n: "Memories",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "OneDrive",
            c: 1,
            ex: ["How to Enable OneDrive In My Files App On Samsung Galaxy Phones"],
            apps: [
              {
                n: "OneDrive App",
                c: 1,
                ex: ["How to Enable OneDrive In My Files App On Samsung Galaxy Phones"]
              },
              {
                n: "OneDrive Backup",
                c: 0,
                ex: []
              },
              {
                n: "Personal Vault",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Dropbox",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Dropbox App",
                c: 0,
                ex: []
              },
              {
                n: "Dropbox Plus",
                c: 0,
                ex: []
              },
              {
                n: "Dropbox Transfer",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "MEGA",
            c: 0,
            ex: [],
            apps: [
              {
                n: "MEGA App",
                c: 0,
                ex: []
              },
              {
                n: "MEGA Pro",
                c: 0,
                ex: []
              },
              {
                n: "MEGAsync",
                c: 0,
                ex: []
              }
            ]
          }
        ]
      },
      {
        f: "Security & Passwords",
        ph: 4,
        dev: ["iPhone","Android","Computer","Watch"],
        items: [
          {
            n: "Google Authenticator",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Authenticator App",
                c: 0,
                ex: []
              },
              {
                n: "Google Cloud Sync",
                c: 0,
                ex: []
              },
              {
                n: "Move to New Phone",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Microsoft Authenticator",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Authenticator App",
                c: 0,
                ex: []
              },
              {
                n: "Backup & Restore",
                c: 0,
                ex: []
              },
              {
                n: "Passwordless Sign-in",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "1Password",
            c: 0,
            ex: [],
            apps: [
              {
                n: "1Password App",
                c: 0,
                ex: []
              },
              {
                n: "Browser Extension",
                c: 0,
                ex: []
              },
              {
                n: "Families",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Bitwarden",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Bitwarden App",
                c: 0,
                ex: []
              },
              {
                n: "Bitwarden Authenticator",
                c: 0,
                ex: []
              },
              {
                n: "Browser Extension",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "LastPass",
            c: 1,
            ex: ["How to Change Samsung Pass Autofill to Google or LastPass | Samsung Phone Autofill Password Settings"],
            apps: [
              {
                n: "LastPass App",
                c: 1,
                ex: ["How to Change Samsung Pass Autofill to Google or LastPass | Samsung Phone Autofill Password Settings"]
              },
              {
                n: "LastPass Authenticator",
                c: 0,
                ex: []
              },
              {
                n: "Vault Export",
                c: 0,
                ex: []
              }
            ]
          }
        ]
      },
      {
        f: "Money & Payments",
        ph: 1,
        dev: ["iPhone","Android","Computer","Watch"],
        items: [
          {
            n: "PayPal",
            c: 0,
            ex: [],
            apps: [
              {
                n: "PayPal App",
                c: 0,
                ex: []
              },
              {
                n: "PayPal Business",
                c: 0,
                ex: []
              },
              {
                n: "Venmo link",
                c: 0,
                ex: []
              },
              {
                n: "PayPal Credit",
                c: 0,
                ex: []
              },
              {
                n: "PayPal Debit Card",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Cash App",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Cash App",
                c: 0,
                ex: []
              },
              {
                n: "Cash Card",
                c: 0,
                ex: []
              },
              {
                n: "Cash App Investing",
                c: 0,
                ex: []
              },
              {
                n: "Cash App Borrow",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Venmo",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Venmo App",
                c: 0,
                ex: []
              },
              {
                n: "Venmo Debit Card",
                c: 0,
                ex: []
              },
              {
                n: "Venmo Business",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Zelle",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Zelle in Bank Apps",
                c: 0,
                ex: []
              },
              {
                n: "Zelle Standalone",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Wise",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Wise App",
                c: 0,
                ex: []
              },
              {
                n: "Wise Card",
                c: 0,
                ex: []
              },
              {
                n: "Wise Business",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Payoneer",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Payoneer App",
                c: 0,
                ex: []
              },
              {
                n: "Payoneer Card",
                c: 0,
                ex: []
              },
              {
                n: "Withdraw to Bank",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Revolut",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Revolut App",
                c: 0,
                ex: []
              },
              {
                n: "Revolut Card",
                c: 0,
                ex: []
              },
              {
                n: "Revolut Business",
                c: 0,
                ex: []
              },
              {
                n: "Revolut <18",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Google Wallet",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Google Wallet",
                c: 0,
                ex: []
              },
              {
                n: "Google Pay",
                c: 0,
                ex: []
              },
              {
                n: "Tap to Pay",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Skrill",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Skrill App",
                c: 0,
                ex: []
              },
              {
                n: "Skrill Card",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Chase",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Chase Mobile",
                c: 0,
                ex: []
              },
              {
                n: "Chase Card",
                c: 0,
                ex: []
              },
              {
                n: "Chase Online",
                c: 0,
                ex: []
              },
              {
                n: "Zelle in Chase",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Bank of America",
            c: 0,
            ex: [],
            apps: [
              {
                n: "BofA Mobile",
                c: 0,
                ex: []
              },
              {
                n: "Erica",
                c: 0,
                ex: []
              },
              {
                n: "Online Banking",
                c: 0,
                ex: []
              }
            ]
          }
        ]
      },
      {
        f: "Trading & Crypto",
        ph: 3,
        dev: ["iPhone","Android","Computer"],
        items: [
          {
            n: "Binance",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Binance App",
                c: 0,
                ex: []
              },
              {
                n: "Binance Pay",
                c: 0,
                ex: []
              },
              {
                n: "Binance Web3 Wallet",
                c: 0,
                ex: []
              },
              {
                n: "Binance P2P",
                c: 0,
                ex: []
              },
              {
                n: "Binance.US",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Coinbase",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Coinbase App",
                c: 0,
                ex: []
              },
              {
                n: "Coinbase Wallet",
                c: 0,
                ex: []
              },
              {
                n: "Coinbase One",
                c: 0,
                ex: []
              },
              {
                n: "Coinbase Card",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Robinhood",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Robinhood App",
                c: 0,
                ex: []
              },
              {
                n: "Robinhood Gold",
                c: 0,
                ex: []
              },
              {
                n: "Robinhood Crypto",
                c: 0,
                ex: []
              },
              {
                n: "Robinhood Retirement",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "eToro",
            c: 0,
            ex: [],
            apps: [
              {
                n: "eToro App",
                c: 0,
                ex: []
              },
              {
                n: "eToro Money",
                c: 0,
                ex: []
              },
              {
                n: "CopyTrader",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Crypto.com",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Crypto.com App",
                c: 0,
                ex: []
              },
              {
                n: "Crypto.com Card",
                c: 0,
                ex: []
              },
              {
                n: "Onchain Wallet",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "MetaTrader 5",
            c: 0,
            ex: [],
            apps: [
              {
                n: "MT5 Mobile",
                c: 0,
                ex: []
              },
              {
                n: "Broker Login",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "TradingView",
            c: 0,
            ex: [],
            apps: [
              {
                n: "TradingView App",
                c: 0,
                ex: []
              },
              {
                n: "TradingView Premium",
                c: 0,
                ex: []
              },
              {
                n: "Alerts",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Webull",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Webull App",
                c: 0,
                ex: []
              },
              {
                n: "Options Trading",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Bybit",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Bybit App",
                c: 0,
                ex: []
              },
              {
                n: "Bybit Card",
                c: 0,
                ex: []
              },
              {
                n: "Bybit P2P",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "OKX",
            c: 0,
            ex: [],
            apps: [
              {
                n: "OKX App",
                c: 0,
                ex: []
              },
              {
                n: "OKX Wallet",
                c: 0,
                ex: []
              },
              {
                n: "OKX P2P",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Trust Wallet",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Trust Wallet App",
                c: 0,
                ex: []
              },
              {
                n: "Browser Extension",
                c: 0,
                ex: []
              },
              {
                n: "Seed Phrase Backup",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "MetaMask",
            c: 0,
            ex: [],
            apps: [
              {
                n: "MetaMask App",
                c: 0,
                ex: []
              },
              {
                n: "MetaMask Extension",
                c: 0,
                ex: []
              },
              {
                n: "MetaMask Card",
                c: 0,
                ex: []
              }
            ]
          }
        ]
      },
      {
        f: "Streaming",
        ph: 3,
        dev: ["iPhone","Android","Computer","TV","Gaming"],
        items: [
          {
            n: "Netflix",
            c: 28,
            ex: ["How to Know if I Blocked a Movie or Show on Netflix Android","How to Get Red Dead Redemption on Netflix Android","How to Edit Netflix Profile Lock Android | Add a PIN Code to Your Netflix Profile","Turn OFF/ON AutoPlay Next Episode in Netflix Android Phone App"],
            apps: [
              {
                n: "Netflix App",
                c: 28,
                ex: ["How to Know if I Blocked a Movie or Show on Netflix Android","How to Get Red Dead Redemption on Netflix Android","How to Edit Netflix Profile Lock Android | Add a PIN Code to Your Netflix Profile","Turn OFF/ON AutoPlay Next Episode in Netflix Android Phone App"]
              },
              {
                n: "Netflix Games",
                c: 0,
                ex: []
              },
              {
                n: "Profiles & Household",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Prime Video",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Prime Video App",
                c: 0,
                ex: []
              },
              {
                n: "Prime Video Channels",
                c: 0,
                ex: []
              },
              {
                n: "Prime Membership",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Disney+",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Disney+",
                c: 0,
                ex: []
              },
              {
                n: "Hulu on Disney+",
                c: 0,
                ex: []
              },
              {
                n: "ESPN",
                c: 0,
                ex: []
              },
              {
                n: "Disney Bundle",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "HBO Max",
            c: 0,
            ex: [],
            apps: [
              {
                n: "HBO Max App",
                c: 0,
                ex: []
              },
              {
                n: "Plans & Billing",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Hulu",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Hulu App",
                c: 0,
                ex: []
              },
              {
                n: "Hulu + Live TV",
                c: 0,
                ex: []
              },
              {
                n: "Hulu on Disney+",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Paramount+",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Paramount+ App",
                c: 0,
                ex: []
              },
              {
                n: "Pluto TV",
                c: 0,
                ex: []
              },
              {
                n: "Showtime Plan",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Peacock",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Peacock App",
                c: 0,
                ex: []
              },
              {
                n: "Peacock Premium",
                c: 0,
                ex: []
              },
              {
                n: "Live Sports",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Apple TV",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Apple TV App",
                c: 0,
                ex: []
              },
              {
                n: "Apple TV Subscription",
                c: 0,
                ex: []
              },
              {
                n: "MLS Season Pass",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "YouTube TV",
            c: 0,
            ex: [],
            apps: [
              {
                n: "YouTube TV App",
                c: 0,
                ex: []
              },
              {
                n: "NFL Sunday Ticket",
                c: 0,
                ex: []
              },
              {
                n: "Family Sharing",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Crunchyroll",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Crunchyroll App",
                c: 0,
                ex: []
              },
              {
                n: "Crunchyroll Premium",
                c: 0,
                ex: []
              },
              {
                n: "Crunchyroll Game Vault",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Spotify",
            c: 5,
            ex: ["Fix Failed to Connect Spotify Account to Discord on Android | Discord And Spotify Integration","How To Fix Spotify No Internet Connection Available Error on Android | Solve Spotify Network Issue","How To Fix Spotify Not Playing Music Issue on Android","Fix Spotify Not Playing Music In the Background Issue on Android | Solve Spotify Playback Issues"],
            apps: [
              {
                n: "Spotify App",
                c: 5,
                ex: ["Fix Failed to Connect Spotify Account to Discord on Android | Discord And Spotify Integration","How To Fix Spotify No Internet Connection Available Error on Android | Solve Spotify Network Issue","How To Fix Spotify Not Playing Music Issue on Android","Fix Spotify Not Playing Music In the Background Issue on Android | Solve Spotify Playback Issues"]
              },
              {
                n: "Spotify Premium",
                c: 0,
                ex: []
              },
              {
                n: "Spotify Family",
                c: 0,
                ex: []
              },
              {
                n: "Spotify for Artists",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Apple Music",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Apple Music App",
                c: 0,
                ex: []
              },
              {
                n: "Apple Music on Android",
                c: 0,
                ex: []
              },
              {
                n: "Apple One",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "YouTube Music",
            c: 0,
            ex: [],
            apps: [
              {
                n: "YouTube Music App",
                c: 0,
                ex: []
              },
              {
                n: "Music Premium",
                c: 0,
                ex: []
              },
              {
                n: "Library Upload",
                c: 0,
                ex: []
              }
            ]
          }
        ]
      },
      {
        f: "Creative & Editing",
        ph: 3,
        dev: ["iPhone","Android","Computer"],
        items: [
          {
            n: "CapCut",
            c: 12,
            ex: ["How to Reverse Video in CapCut - iPhone & Android","How to make faceless video using iPhone or Android + chatgpt + capcut","Fix CapCut Crashing or Freezing on iPhone & Android | Capcut App Not Responding","FIX Capcut Couldn't Sign In Try Again Latter on Android Phone | Capcut Login Problem Solved"],
            apps: [
              {
                n: "CapCut App",
                c: 12,
                ex: ["How to Reverse Video in CapCut - iPhone & Android","How to make faceless video using iPhone or Android + chatgpt + capcut","Fix CapCut Crashing or Freezing on iPhone & Android | Capcut App Not Responding","FIX Capcut Couldn't Sign In Try Again Latter on Android Phone | Capcut Login Problem Solved"]
              },
              {
                n: "CapCut Pro",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Canva",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Canva App",
                c: 0,
                ex: []
              },
              {
                n: "Canva Pro",
                c: 0,
                ex: []
              },
              {
                n: "Canva for Teams",
                c: 0,
                ex: []
              },
              {
                n: "Canva AI",
                c: 0,
                ex: []
              },
              {
                n: "Affinity",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Adobe Creative Cloud",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Creative Cloud App",
                c: 0,
                ex: []
              },
              {
                n: "Plans & Billing",
                c: 0,
                ex: []
              },
              {
                n: "Fonts & Libraries",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Photoshop",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Photoshop Mobile",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Lightroom",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Lightroom Mobile",
                c: 0,
                ex: []
              },
              {
                n: "Lightroom Classic",
                c: 0,
                ex: []
              },
              {
                n: "Presets",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Adobe Express",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Adobe Express App",
                c: 0,
                ex: []
              },
              {
                n: "Express Premium",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "InShot",
            c: 0,
            ex: [],
            apps: [
              {
                n: "InShot App",
                c: 0,
                ex: []
              },
              {
                n: "InShot Pro",
                c: 0,
                ex: []
              }
            ]
          }
        ]
      },
      {
        f: "Shopping",
        ph: 4,
        dev: ["iPhone","Android","Computer"],
        items: [
          {
            n: "Amazon",
            c: 5,
            ex: ["Amazon Alexa App Not Install Download Problem Solve On Play Store Android","Use Alexa on Android Phone | How to Install Amazon Alexa on ANY Android Phone","How to Download & Install Amazon Alexa App on Android","How to Log in to Amazon Prime on iPhone or Android | Sign into Amazon Prime"],
            apps: [
              {
                n: "Amazon Shopping",
                c: 5,
                ex: ["Amazon Alexa App Not Install Download Problem Solve On Play Store Android","Use Alexa on Android Phone | How to Install Amazon Alexa on ANY Android Phone","How to Download & Install Amazon Alexa App on Android","How to Log in to Amazon Prime on iPhone or Android | Sign into Amazon Prime"]
              },
              {
                n: "Amazon Prime",
                c: 1,
                ex: ["How to Log in to Amazon Prime on iPhone or Android | Sign into Amazon Prime"]
              },
              {
                n: "Amazon Seller",
                c: 0,
                ex: []
              },
              {
                n: "Amazon Returns",
                c: 0,
                ex: []
              },
              {
                n: "Amazon Fresh",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Temu",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Temu App",
                c: 0,
                ex: []
              },
              {
                n: "Temu Orders & Refunds",
                c: 0,
                ex: []
              },
              {
                n: "Temu Credits",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Shein",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Shein App",
                c: 0,
                ex: []
              },
              {
                n: "Shein Points",
                c: 0,
                ex: []
              },
              {
                n: "Shein Returns",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "eBay",
            c: 0,
            ex: [],
            apps: [
              {
                n: "eBay App",
                c: 0,
                ex: []
              },
              {
                n: "eBay Seller",
                c: 0,
                ex: []
              },
              {
                n: "eBay Returns",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "AliExpress",
            c: 0,
            ex: [],
            apps: [
              {
                n: "AliExpress App",
                c: 0,
                ex: []
              },
              {
                n: "Disputes & Refunds",
                c: 0,
                ex: []
              },
              {
                n: "Choice",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Walmart",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Walmart App",
                c: 0,
                ex: []
              },
              {
                n: "Walmart+",
                c: 0,
                ex: []
              },
              {
                n: "Walmart Pay",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Vinted",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Vinted App",
                c: 0,
                ex: []
              },
              {
                n: "Vinted Go",
                c: 0,
                ex: []
              },
              {
                n: "Vinted Wallet",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Etsy",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Etsy App",
                c: 0,
                ex: []
              },
              {
                n: "Etsy Seller",
                c: 0,
                ex: []
              },
              {
                n: "Etsy Payments",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Facebook Marketplace",
            c: 1,
            ex: ["Fix Facebook Video Watch icon & Facebook marketplace Missing issue on the Android"],
            apps: [
              {
                n: "Marketplace",
                c: 1,
                ex: ["Fix Facebook Video Watch icon & Facebook marketplace Missing issue on the Android"]
              },
              {
                n: "Marketplace Shipping",
                c: 0,
                ex: []
              },
              {
                n: "Seller Ratings",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Shopify",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Shopify Admin",
                c: 0,
                ex: []
              },
              {
                n: "Shop App",
                c: 0,
                ex: []
              },
              {
                n: "Shopify POS",
                c: 0,
                ex: []
              },
              {
                n: "Shopify Payments",
                c: 0,
                ex: []
              }
            ]
          }
        ]
      },
      {
        f: "Food, Ride & Travel",
        ph: 4,
        dev: ["iPhone","Android","Computer","Watch"],
        items: [
          {
            n: "Uber",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Uber App",
                c: 0,
                ex: []
              },
              {
                n: "Uber One",
                c: 0,
                ex: []
              },
              {
                n: "Uber Driver",
                c: 0,
                ex: []
              },
              {
                n: "Uber Teens",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Uber Eats",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Uber Eats App",
                c: 0,
                ex: []
              },
              {
                n: "Uber Eats Merchant",
                c: 0,
                ex: []
              },
              {
                n: "Refunds",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "DoorDash",
            c: 0,
            ex: [],
            apps: [
              {
                n: "DoorDash App",
                c: 0,
                ex: []
              },
              {
                n: "DashPass",
                c: 0,
                ex: []
              },
              {
                n: "Dasher App",
                c: 0,
                ex: []
              },
              {
                n: "DoorDash Merchant",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Lyft",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Lyft App",
                c: 0,
                ex: []
              },
              {
                n: "Lyft Driver",
                c: 0,
                ex: []
              },
              {
                n: "Lyft Pink",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Grab",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Grab App",
                c: 0,
                ex: []
              },
              {
                n: "GrabPay",
                c: 0,
                ex: []
              },
              {
                n: "GrabFood",
                c: 0,
                ex: []
              },
              {
                n: "Grab Driver",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Bolt",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Bolt App",
                c: 0,
                ex: []
              },
              {
                n: "Bolt Food",
                c: 0,
                ex: []
              },
              {
                n: "Bolt Driver",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Airbnb",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Airbnb App",
                c: 0,
                ex: []
              },
              {
                n: "Airbnb Host",
                c: 0,
                ex: []
              },
              {
                n: "Airbnb Experiences",
                c: 0,
                ex: []
              },
              {
                n: "Refunds",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Booking.com",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Booking App",
                c: 0,
                ex: []
              },
              {
                n: "Genius",
                c: 0,
                ex: []
              },
              {
                n: "Booking Partner Hub",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Expedia",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Expedia App",
                c: 0,
                ex: []
              },
              {
                n: "One Key",
                c: 0,
                ex: []
              },
              {
                n: "Hotels.com",
                c: 0,
                ex: []
              },
              {
                n: "Vrbo",
                c: 0,
                ex: []
              }
            ]
          }
        ]
      },
      {
        f: "Dating",
        ph: 4,
        dev: ["iPhone","Android"],
        items: [
          {
            n: "Tinder",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Tinder App",
                c: 0,
                ex: []
              },
              {
                n: "Tinder Gold & Platinum",
                c: 0,
                ex: []
              },
              {
                n: "Tinder Verification",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Hinge",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Hinge App",
                c: 0,
                ex: []
              },
              {
                n: "Hinge+ & HingeX",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Bumble",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Bumble App",
                c: 0,
                ex: []
              },
              {
                n: "Bumble Premium",
                c: 0,
                ex: []
              },
              {
                n: "Bumble BFF",
                c: 0,
                ex: []
              }
            ]
          }
        ]
      },
      {
        f: "Phone Carrier Accounts",
        ph: 4,
        dev: ["iPhone","Android","Computer"],
        items: [
          {
            n: "T-Mobile (T-Life)",
            c: 0,
            ex: [],
            apps: [
              {
                n: "T-Life App",
                c: 0,
                ex: []
              },
              {
                n: "T-Mobile Account",
                c: 0,
                ex: []
              },
              {
                n: "Metro by T-Mobile",
                c: 0,
                ex: []
              },
              {
                n: "eSIM",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Verizon",
            c: 0,
            ex: [],
            apps: [
              {
                n: "My Verizon App",
                c: 0,
                ex: []
              },
              {
                n: "Verizon Account",
                c: 0,
                ex: []
              },
              {
                n: "Visible",
                c: 0,
                ex: []
              },
              {
                n: "eSIM",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "AT&T",
            c: 0,
            ex: [],
            apps: [
              {
                n: "myAT&T App",
                c: 0,
                ex: []
              },
              {
                n: "AT&T Account",
                c: 0,
                ex: []
              },
              {
                n: "Cricket",
                c: 0,
                ex: []
              },
              {
                n: "eSIM",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Vodafone",
            c: 0,
            ex: [],
            apps: [
              {
                n: "My Vodafone App",
                c: 0,
                ex: []
              },
              {
                n: "Vodafone Account",
                c: 0,
                ex: []
              },
              {
                n: "eSIM",
                c: 0,
                ex: []
              }
            ]
          }
        ]
      },
      {
        f: "Government & Tax",
        ph: 4,
        dev: ["iPhone","Android","Computer"],
        items: [
          {
            n: "TurboTax",
            c: 0,
            ex: [],
            apps: [
              {
                n: "TurboTax App",
                c: 0,
                ex: []
              },
              {
                n: "TurboTax Online",
                c: 0,
                ex: []
              },
              {
                n: "Refund Tracking",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "IRS",
            c: 0,
            ex: [],
            apps: [
              {
                n: "IRS Online Account",
                c: 0,
                ex: []
              },
              {
                n: "IRS2Go",
                c: 0,
                ex: []
              },
              {
                n: "Where's My Refund",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "ID.me",
            c: 0,
            ex: [],
            apps: [
              {
                n: "ID.me App",
                c: 0,
                ex: []
              },
              {
                n: "Identity Verification",
                c: 0,
                ex: []
              },
              {
                n: "ID.me Wallet",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Login.gov",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Login.gov Account",
                c: 0,
                ex: []
              },
              {
                n: "Identity Verification",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "HMRC",
            c: 0,
            ex: [],
            apps: [
              {
                n: "HMRC App",
                c: 0,
                ex: []
              },
              {
                n: "Government Gateway",
                c: 0,
                ex: []
              },
              {
                n: "GOV.UK One Login",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "myGov",
            c: 0,
            ex: [],
            apps: [
              {
                n: "myGov App",
                c: 0,
                ex: []
              },
              {
                n: "myGov Account",
                c: 0,
                ex: []
              },
              {
                n: "Medicare",
                c: 0,
                ex: []
              },
              {
                n: "Centrelink",
                c: 0,
                ex: []
              },
              {
                n: "ATO",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "CRA",
            c: 0,
            ex: [],
            apps: [
              {
                n: "CRA My Account",
                c: 0,
                ex: []
              },
              {
                n: "CRA BizApp",
                c: 0,
                ex: []
              },
              {
                n: "My Benefits",
                c: 0,
                ex: []
              }
            ]
          }
        ]
      },
      {
        f: "Freelance & Jobs",
        ph: 4,
        dev: ["iPhone","Android","Computer"],
        items: [
          {
            n: "Upwork",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Upwork App",
                c: 0,
                ex: []
              },
              {
                n: "Upwork Connects",
                c: 0,
                ex: []
              },
              {
                n: "Upwork Payments",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Fiverr",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Fiverr App",
                c: 0,
                ex: []
              },
              {
                n: "Fiverr Pro",
                c: 0,
                ex: []
              },
              {
                n: "Fiverr Withdrawals",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Indeed",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Indeed Job Search",
                c: 0,
                ex: []
              },
              {
                n: "Indeed Employer",
                c: 0,
                ex: []
              },
              {
                n: "Indeed Resume",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "LinkedIn Jobs",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Job Search",
                c: 0,
                ex: []
              },
              {
                n: "Easy Apply",
                c: 0,
                ex: []
              },
              {
                n: "Open to Work",
                c: 0,
                ex: []
              }
            ]
          }
        ]
      },
      {
        f: "Education",
        ph: 4,
        dev: ["iPhone","Android","Computer"],
        items: [
          {
            n: "Google Classroom",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Classroom App",
                c: 0,
                ex: []
              },
              {
                n: "Classroom for Teachers",
                c: 0,
                ex: []
              },
              {
                n: "Assignments",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Duolingo",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Duolingo App",
                c: 0,
                ex: []
              },
              {
                n: "Super Duolingo",
                c: 0,
                ex: []
              },
              {
                n: "Duolingo Max",
                c: 0,
                ex: []
              },
              {
                n: "Streaks",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Coursera",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Coursera App",
                c: 0,
                ex: []
              },
              {
                n: "Coursera Plus",
                c: 0,
                ex: []
              },
              {
                n: "Certificates",
                c: 0,
                ex: []
              }
            ]
          }
        ]
      },
      {
        f: "Browsers & Family",
        ph: 4,
        dev: ["iPhone","Android","Computer"],
        items: [
          {
            n: "Google Chrome",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Chrome App",
                c: 0,
                ex: []
              },
              {
                n: "Chrome Password Manager",
                c: 0,
                ex: []
              },
              {
                n: "Extensions",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Microsoft Edge",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Edge App",
                c: 0,
                ex: []
              },
              {
                n: "Edge Sync",
                c: 0,
                ex: []
              },
              {
                n: "Copilot in Edge",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Firefox",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Firefox App",
                c: 0,
                ex: []
              },
              {
                n: "Mozilla Account",
                c: 0,
                ex: []
              },
              {
                n: "Firefox Focus",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Google Family Link",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Family Link App",
                c: 0,
                ex: []
              },
              {
                n: "Supervised Accounts",
                c: 0,
                ex: []
              },
              {
                n: "Screen Time Limits",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Life360",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Life360 App",
                c: 0,
                ex: []
              },
              {
                n: "Life360 Membership",
                c: 0,
                ex: []
              },
              {
                n: "Tile",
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
    d: "Computer",
    folders: [
      {
        f: "Main Accounts",
        ph: 1,
        dev: ["iPhone","Android","Computer","Watch","TV","Gaming"],
        items: [
          {
            n: "Apple Account",
            c: 10,
            ex: ["Fix Unknown Mac Mini Showing in Apple ID | Remove Unauthorized Devices & Protect Apple Account","Mac Mini Won't Sign in or Connect to My Apple ID iCloud","How to fix Apple ID varification failed an unknown error occured Mac Mini","FIX Apple ID Verification Failed on Mac Mini"],
            apps: [
              {
                n: "iCloud",
                c: 4,
                ex: ["Mac Mini Won't Sign in or Connect to My Apple ID iCloud","iCloud Keeps Opening but Not Loading on Mac Mini","How To Remove Devices From iCloud/Apple ID on Mac Mini","How To Sync Safari Web Browsing History to iCloud | Fix Safari Not Syncing With iCloud"]
              },
              {
                n: "App Store",
                c: 0,
                ex: []
              },
              {
                n: "Apple Pay & Wallet",
                c: 0,
                ex: []
              },
              {
                n: "iMessage",
                c: 0,
                ex: []
              },
              {
                n: "FaceTime",
                c: 0,
                ex: []
              },
              {
                n: "Apple Music",
                c: 0,
                ex: []
              },
              {
                n: "Apple TV",
                c: 0,
                ex: []
              },
              {
                n: "Find My",
                c: 0,
                ex: []
              },
              {
                n: "Family Sharing",
                c: 0,
                ex: []
              },
              {
                n: "Apple Passwords",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Google Account",
            c: 2,
            ex: ["Fix “This Google Account Is Not Yet Associated With a Device” Error on PC/Laptop","How To Change/switch Gmail id on chrome browser || Switch Google Account on Chrome browser"],
            apps: [
              {
                n: "Gmail",
                c: 3,
                ex: ["Gmail Not Receiving Messages on Windows? FIXED!","New Way to Change Valorant Account Email in 2024 | Change Valorant Gmail on PC","How To Change/switch Gmail id on chrome browser || Switch Google Account on Chrome browser"]
              },
              {
                n: "YouTube",
                c: 7,
                ex: ["How to Fix Something Went Wrong in YouTube on PC or Laptop","YouTube Playback Error Fix | Solve “Tap to Retry” Problem on YouTube PC","Download & Install YouTube App on Your Windows PC or Laptop Now","FIX YouTube Connection to Server Lost on YOUTUBE PC"]
              },
              {
                n: "Google Drive",
                c: 0,
                ex: []
              },
              {
                n: "Google Photos",
                c: 0,
                ex: []
              },
              {
                n: "Google Play Store",
                c: 0,
                ex: []
              },
              {
                n: "Google Maps",
                c: 0,
                ex: []
              },
              {
                n: "Google Meet",
                c: 0,
                ex: []
              },
              {
                n: "Google Wallet",
                c: 0,
                ex: []
              },
              {
                n: "Gemini",
                c: 0,
                ex: []
              },
              {
                n: "Chrome sync",
                c: 49,
                ex: ["How to Refresh and Hard Refresh on Google Chrome on PC | Refresh Chrome in Laptop","How to Stop Google Chrome Running in the Background on Pc | Disable Chrome Running in the Background","How to Make Google Chrome Go Full Screen Mode on Windows | Get Full Screen on Chrome","How to Disable or Hide Images in Google Chrome on your PC"]
              }
            ]
          },
          {
            n: "Microsoft Account",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Outlook",
                c: 1,
                ex: ["How to Change Outlook Account Password on PC | Update Outlook Password"]
              },
              {
                n: "OneDrive",
                c: 0,
                ex: []
              },
              {
                n: "Microsoft 365",
                c: 0,
                ex: []
              },
              {
                n: "Microsoft Teams",
                c: 0,
                ex: []
              },
              {
                n: "Xbox",
                c: 4,
                ex: ["How to Fix eFootball Not Launching from Xbox App or Microsoft Store on PC","How to Unlink Apple, Facebook, Google, Xbox Account to Valorant PC","How to Unlink Apple, Facebook, Google, Xbox, PlayStation, Twitch, Steam Account to Warzone PC","How to Connect Apple, Facebook, Google, Xbox, PlayStation Accounts to Call of Duty Warzone 3 on PC"]
              },
              {
                n: "Minecraft",
                c: 0,
                ex: []
              },
              {
                n: "Copilot",
                c: 0,
                ex: []
              },
              {
                n: "Microsoft Authenticator",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Meta Accounts Center",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Facebook",
                c: 4,
                ex: ["Do NOT Use the Facebook In-App Browser: Change This Setting Now","How to Unlink Apple, Facebook, Google, Xbox Account to Valorant PC","How to Unlink Apple, Facebook, Google, Xbox, PlayStation, Twitch, Steam Account to Warzone PC","How to Connect Apple, Facebook, Google, Xbox, PlayStation Accounts to Call of Duty Warzone 3 on PC"]
              },
              {
                n: "Instagram",
                c: 0,
                ex: []
              },
              {
                n: "WhatsApp",
                c: 0,
                ex: []
              },
              {
                n: "Messenger",
                c: 0,
                ex: []
              },
              {
                n: "Threads",
                c: 0,
                ex: []
              },
              {
                n: "Meta AI",
                c: 0,
                ex: []
              },
              {
                n: "Meta Quest",
                c: 1,
                ex: ["Connect Meta Quest 3 To Your PC | You Can Play PC VR With Your Meta Quest 3"]
              },
              {
                n: "Meta Business Suite",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Amazon Account",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Amazon Shopping",
                c: 1,
                ex: ["How  To  Use  Your  Amazon  Echo  As  A Laptop Or PC  Speaker"]
              },
              {
                n: "Prime Video",
                c: 0,
                ex: []
              },
              {
                n: "Amazon Music",
                c: 0,
                ex: []
              },
              {
                n: "Kindle",
                c: 0,
                ex: []
              },
              {
                n: "Audible",
                c: 0,
                ex: []
              },
              {
                n: "Alexa",
                c: 1,
                ex: ["How to SOLVE Can't Hear Sound on Alexa After Connected Alexa Bluetooth Speaker on PC"]
              },
              {
                n: "Fire TV",
                c: 0,
                ex: []
              },
              {
                n: "Twitch",
                c: 1,
                ex: ["How to Unlink Apple, Facebook, Google, Xbox, PlayStation, Twitch, Steam Account to Warzone PC"]
              }
            ]
          },
          {
            n: "Adobe Account",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Photoshop",
                c: 0,
                ex: []
              },
              {
                n: "Lightroom",
                c: 0,
                ex: []
              },
              {
                n: "Premiere Pro",
                c: 0,
                ex: []
              },
              {
                n: "Acrobat",
                c: 0,
                ex: []
              },
              {
                n: "Adobe Express",
                c: 0,
                ex: []
              },
              {
                n: "Illustrator",
                c: 0,
                ex: []
              },
              {
                n: "Creative Cloud",
                c: 0,
                ex: []
              }
            ]
          }
        ]
      },
      {
        f: "Gaming Accounts",
        ph: 3,
        dev: ["iPhone","Android","Computer","Gaming"],
        items: [
          {
            n: "PlayStation on PC",
            c: 0,
            ex: [],
            p: [
              [
                null,
                [
                  {"t":"PC game asks you to link a PSN account","u":[],"v":""},
                  {"t":"\"PSN not available in your country\" on a PC game","u":[],"v":""},
                  {"t":"Link your PSN account on Steam","u":[],"v":""},
                  {"t":"Use PS Remote Play on Windows","u":[],"v":""}
                ]
              ]
            ]
          },
          {
            n: "Steam",
            c: 9,
            ex: ["How To Link Konami ID to eFootball PC Steam (Fast & Easy)","How to Open a Steam Account on Android | Create a Steam Account on Mobile","How to Add League of Legends to Steam on PC | Put League of Legends in Steam Library","How to Fix ‘We Are Unable to Enroll You’ Error in Counter Strike 2 PC | Steam Connection Error"]
          },
          {
            n: "Epic Games",
            c: 7,
            ex: ["How to Fix Epic Games Launcher Please Wait While We Start Your Update Error on PC","How to Fix Error Code SU-PQE1223 or SU-PQR1603 in Fortnite Epic Games on Windows PC","How to Fix Epic Games Launcher Error Code IS-0009 on PC | Manifest Not Loading Error in Fortnite","How to Fix Epic Games Launcher LS-0021 Error | Epic Games Access Denied"]
          },
          {
            n: "Battle.net",
            c: 2,
            ex: ["How to fix Blzbntagt00000870 Battle.Net Error Warzone and Modern Warfare 2","How to Fix Slow Download Speed on Battle.Net on PC | Poor Download Speed in Battle.Net"]
          },
          {
            n: "EA App",
            c: 0,
            ex: []
          },
          {
            n: "Ubisoft Connect",
            c: 0,
            ex: []
          },
          {
            n: "Rockstar Launcher",
            c: 0,
            ex: []
          },
          {
            n: "Riot Client",
            c: 58,
            ex: ["VAN9003 VALORANT WINDOWS 11 FIX | Fix This Build of Vanguard is Out of Compliance","Valorant VAN 9002 Error on Windows 11? Do This!","Fix Valorant Error Code 43 | Windows 11 Vanguard Fix","How to Fix Valorant Error Code 46 in PC | Valorant is Currently Offline"]
          },
          {
            n: "Xbox App for PC",
            c: 1,
            ex: ["How to Fix eFootball Not Launching from Xbox App or Microsoft Store on PC"]
          },
          {
            n: "Minecraft",
            c: 0,
            ex: []
          },
          {
            n: "Roblox",
            c: 28,
            ex: ["How To Fix Can't Login To Roblox | Laptop & PC","How to Download Roblox Studio on Laptop & PC | Install Roblox Studio on Windows Computer","How to DOWNLOAD ROBLOX ON PC/LAPTOP | EASY METHOD","Switch Between Different Roblox Accounts on PC | Switch Accounts In Roblox"]
          },
          {
            n: "GOG Galaxy",
            c: 0,
            ex: []
          }
        ]
      },
      {
        f: "Messaging",
        ph: 2,
        dev: ["iPhone","Android","Computer","Watch"],
        items: [
          {
            n: "WhatsApp",
            c: 0,
            ex: [],
            apps: [
              {
                n: "WhatsApp",
                c: 0,
                ex: []
              },
              {
                n: "WhatsApp Business",
                c: 0,
                ex: []
              },
              {
                n: "WhatsApp Web & Desktop",
                c: 0,
                ex: []
              },
              {
                n: "Channels",
                c: 0,
                ex: []
              },
              {
                n: "Status",
                c: 0,
                ex: []
              },
              {
                n: "Communities",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Messenger",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Messenger App",
                c: 0,
                ex: []
              },
              {
                n: "Messenger on Web",
                c: 0,
                ex: []
              },
              {
                n: "Messenger Kids",
                c: 0,
                ex: []
              },
              {
                n: "Group Chats",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Telegram",
            c: 10,
            ex: ["How to Fix Telegram Lagging on PC | Speed Up Telegram on Laptop","How to Fix Telegram App Black Screen Error on Laptop | Telegram Black Screen on PC","How to Fix Telegram Desktop Connecting Issues on Laptop | Telegram Not Connecting on PC","How to Change the Location of Notifications on Telegram for PC/Laptop"],
            apps: [
              {
                n: "Telegram",
                c: 10,
                ex: ["How to Fix Telegram Lagging on PC | Speed Up Telegram on Laptop","How to Fix Telegram App Black Screen Error on Laptop | Telegram Black Screen on PC","How to Fix Telegram Desktop Connecting Issues on Laptop | Telegram Not Connecting on PC","How to Change the Location of Notifications on Telegram for PC/Laptop"]
              },
              {
                n: "Telegram Premium",
                c: 0,
                ex: []
              },
              {
                n: "Telegram Desktop",
                c: 1,
                ex: ["How to Fix Telegram Desktop Connecting Issues on Laptop | Telegram Not Connecting on PC"]
              },
              {
                n: "Channels & Bots",
                c: 0,
                ex: []
              },
              {
                n: "Telegram Stars",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Snapchat",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Snapchat",
                c: 0,
                ex: []
              },
              {
                n: "Snapchat+",
                c: 0,
                ex: []
              },
              {
                n: "Snap Map",
                c: 0,
                ex: []
              },
              {
                n: "My AI",
                c: 0,
                ex: []
              },
              {
                n: "Memories",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Viber",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Viber",
                c: 0,
                ex: []
              },
              {
                n: "Viber Out",
                c: 0,
                ex: []
              },
              {
                n: "Viber Desktop",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "WeChat",
            c: 0,
            ex: [],
            apps: [
              {
                n: "WeChat",
                c: 0,
                ex: []
              },
              {
                n: "WeChat Pay",
                c: 0,
                ex: []
              },
              {
                n: "Mini Programs",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "LINE",
            c: 0,
            ex: [],
            apps: [
              {
                n: "LINE",
                c: 0,
                ex: []
              },
              {
                n: "LINE Pay",
                c: 0,
                ex: []
              },
              {
                n: "LINE Desktop",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "imo",
            c: 0,
            ex: [],
            apps: [
              {
                n: "imo",
                c: 0,
                ex: []
              },
              {
                n: "imo Premium",
                c: 0,
                ex: []
              },
              {
                n: "imo Video Calls",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Discord",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Discord",
                c: 0,
                ex: []
              },
              {
                n: "Nitro",
                c: 0,
                ex: []
              },
              {
                n: "Discord Servers",
                c: 0,
                ex: []
              },
              {
                n: "Discord Bots",
                c: 0,
                ex: []
              }
            ]
          }
        ]
      },
      {
        f: "Social Media",
        ph: 2,
        dev: ["iPhone","Android","Computer","TV"],
        items: [
          {
            n: "Facebook",
            c: 4,
            ex: ["Do NOT Use the Facebook In-App Browser: Change This Setting Now","How to Unlink Apple, Facebook, Google, Xbox Account to Valorant PC","How to Unlink Apple, Facebook, Google, Xbox, PlayStation, Twitch, Steam Account to Warzone PC","How to Connect Apple, Facebook, Google, Xbox, PlayStation Accounts to Call of Duty Warzone 3 on PC"],
            apps: [
              {
                n: "Facebook App",
                c: 4,
                ex: ["Do NOT Use the Facebook In-App Browser: Change This Setting Now","How to Unlink Apple, Facebook, Google, Xbox Account to Valorant PC","How to Unlink Apple, Facebook, Google, Xbox, PlayStation, Twitch, Steam Account to Warzone PC","How to Connect Apple, Facebook, Google, Xbox, PlayStation Accounts to Call of Duty Warzone 3 on PC"]
              },
              {
                n: "Facebook Pages",
                c: 0,
                ex: []
              },
              {
                n: "Marketplace",
                c: 0,
                ex: []
              },
              {
                n: "Facebook Dating",
                c: 0,
                ex: []
              },
              {
                n: "Groups",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Instagram",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Instagram App",
                c: 0,
                ex: []
              },
              {
                n: "Instagram Edits",
                c: 0,
                ex: []
              },
              {
                n: "Reels",
                c: 0,
                ex: []
              },
              {
                n: "Stories",
                c: 0,
                ex: []
              },
              {
                n: "Instagram DMs",
                c: 0,
                ex: []
              },
              {
                n: "Close Friends",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "TikTok",
            c: 0,
            ex: [],
            apps: [
              {
                n: "TikTok App",
                c: 0,
                ex: []
              },
              {
                n: "TikTok Studio",
                c: 0,
                ex: []
              },
              {
                n: "TikTok Shop",
                c: 0,
                ex: []
              },
              {
                n: "TikTok LIVE",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Threads",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Threads App",
                c: 0,
                ex: []
              },
              {
                n: "Threads Web",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "YouTube",
            c: 7,
            ex: ["How to Fix Something Went Wrong in YouTube on PC or Laptop","YouTube Playback Error Fix | Solve “Tap to Retry” Problem on YouTube PC","Download & Install YouTube App on Your Windows PC or Laptop Now","FIX YouTube Connection to Server Lost on YOUTUBE PC"],
            apps: [
              {
                n: "YouTube App",
                c: 7,
                ex: ["How to Fix Something Went Wrong in YouTube on PC or Laptop","YouTube Playback Error Fix | Solve “Tap to Retry” Problem on YouTube PC","Download & Install YouTube App on Your Windows PC or Laptop Now","FIX YouTube Connection to Server Lost on YOUTUBE PC"]
              },
              {
                n: "YouTube Premium",
                c: 0,
                ex: []
              },
              {
                n: "YouTube Shorts",
                c: 0,
                ex: []
              },
              {
                n: "YouTube Kids",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "X (Twitter)",
            c: 0,
            ex: [],
            apps: [
              {
                n: "X App",
                c: 1,
                ex: ["How to Fix Red X on WiFi Icon in Windows 10/11 | WiFi Not Working Solution"]
              },
              {
                n: "X Premium",
                c: 0,
                ex: []
              },
              {
                n: "XChat",
                c: 0,
                ex: []
              },
              {
                n: "Grok on X",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Pinterest",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Pinterest App",
                c: 0,
                ex: []
              },
              {
                n: "Pinterest Business",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "LinkedIn",
            c: 0,
            ex: [],
            apps: [
              {
                n: "LinkedIn App",
                c: 0,
                ex: []
              },
              {
                n: "LinkedIn Premium",
                c: 0,
                ex: []
              },
              {
                n: "LinkedIn Learning",
                c: 0,
                ex: []
              },
              {
                n: "Sales Navigator",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Reddit",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Reddit App",
                c: 0,
                ex: []
              },
              {
                n: "Reddit Premium",
                c: 0,
                ex: []
              },
              {
                n: "Communities",
                c: 0,
                ex: []
              },
              {
                n: "Reddit Answers",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Lemon8",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Lemon8 App",
                c: 0,
                ex: []
              },
              {
                n: "Lemon8 Creator",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Twitch",
            c: 1,
            ex: ["How to Unlink Apple, Facebook, Google, Xbox, PlayStation, Twitch, Steam Account to Warzone PC"],
            apps: [
              {
                n: "Twitch App",
                c: 1,
                ex: ["How to Unlink Apple, Facebook, Google, Xbox, PlayStation, Twitch, Steam Account to Warzone PC"]
              },
              {
                n: "Twitch Turbo",
                c: 0,
                ex: []
              },
              {
                n: "Twitch Studio",
                c: 0,
                ex: []
              },
              {
                n: "Subscriptions & Bits",
                c: 0,
                ex: []
              }
            ]
          }
        ]
      },
      {
        f: "Creator & Business",
        ph: 4,
        dev: ["iPhone","Android","Computer"],
        items: [
          {
            n: "YouTube Studio",
            c: 0,
            ex: [],
            apps: [
              {
                n: "YouTube Studio App",
                c: 0,
                ex: []
              },
              {
                n: "YouTube Partner Program",
                c: 0,
                ex: []
              },
              {
                n: "YouTube Create",
                c: 0,
                ex: []
              },
              {
                n: "Channel Permissions",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Google AdSense",
            c: 0,
            ex: [],
            apps: [
              {
                n: "AdSense",
                c: 0,
                ex: []
              },
              {
                n: "AdSense for YouTube",
                c: 0,
                ex: []
              },
              {
                n: "Payments & Tax",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Meta Business Suite",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Business Suite",
                c: 0,
                ex: []
              },
              {
                n: "Meta Business Manager",
                c: 0,
                ex: []
              },
              {
                n: "Page Roles",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Meta Ads Manager",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Ads Manager",
                c: 0,
                ex: []
              },
              {
                n: "Boosted Posts",
                c: 0,
                ex: []
              },
              {
                n: "Meta Pixel",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Instagram Professional",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Creator Account",
                c: 0,
                ex: []
              },
              {
                n: "Business Account",
                c: 0,
                ex: []
              },
              {
                n: "Meta Verified",
                c: 0,
                ex: []
              },
              {
                n: "Instagram Subscriptions",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "TikTok Shop & Creator",
            c: 0,
            ex: [],
            apps: [
              {
                n: "TikTok Shop Seller",
                c: 0,
                ex: []
              },
              {
                n: "TikTok Creator Rewards",
                c: 0,
                ex: []
              },
              {
                n: "TikTok Ads Manager",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Google Business Profile",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Business Profile",
                c: 0,
                ex: []
              },
              {
                n: "Google Maps listing",
                c: 0,
                ex: []
              },
              {
                n: "Reviews",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Patreon",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Patreon App",
                c: 0,
                ex: []
              },
              {
                n: "Creator Page",
                c: 0,
                ex: []
              },
              {
                n: "Memberships",
                c: 0,
                ex: []
              }
            ]
          }
        ]
      },
      {
        f: "Creator Earnings",
        ph: 2,
        dev: ["iPhone","Android","Computer"],
        prob: ["{n} monetization not approved","{n} payout on hold or not received","Add or change your {n} payment method","{n} tax info (W-8BEN, W-9)","{n} PIN or address verification","{n} payment threshold not reached","{n} withdraw to bank failed","{n} demonetized or eligibility lost","{n} earnings dropped","{n} policy strike or suspension","Change payee or account name on {n}","{n} bank or identity verification"],
        items: [
          {
            n: "YouTube earnings",
            c: 0,
            ex: [],
            apps: [
              {
                n: "YouTube Partner Program",
                c: 0,
                ex: []
              },
              {
                n: "AdSense for YouTube",
                c: 0,
                ex: []
              },
              {
                n: "Memberships & Super Thanks",
                c: 0,
                ex: []
              },
              {
                n: "YouTube Shopping",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Facebook earnings",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Content Monetization",
                c: 0,
                ex: []
              },
              {
                n: "Facebook Stars",
                c: 0,
                ex: []
              },
              {
                n: "Facebook Subscriptions",
                c: 0,
                ex: []
              },
              {
                n: "Meta Payouts",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Instagram earnings",
            c: 1,
            ex: ["How to Add Collaboration on Instagram After Posting | Tag Paid Partnership on Instagram Posts"],
            apps: [
              {
                n: "Gifts",
                c: 0,
                ex: []
              },
              {
                n: "Instagram Subscriptions",
                c: 0,
                ex: []
              },
              {
                n: "Instagram Payouts",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "TikTok earnings",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Creator Rewards Program",
                c: 0,
                ex: []
              },
              {
                n: "LIVE Gifts",
                c: 0,
                ex: []
              },
              {
                n: "TikTok Shop Affiliate",
                c: 0,
                ex: []
              },
              {
                n: "TikTok Subscriptions",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Snapchat earnings",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Snapchat Monetization Program",
                c: 0,
                ex: []
              },
              {
                n: "Snap Star",
                c: 0,
                ex: []
              },
              {
                n: "Spotlight Earnings",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Shopify earnings",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Shopify Payments",
                c: 0,
                ex: []
              },
              {
                n: "Payouts",
                c: 0,
                ex: []
              },
              {
                n: "Shopify Balance",
                c: 0,
                ex: []
              },
              {
                n: "Shopify Tax",
                c: 0,
                ex: []
              }
            ]
          }
        ]
      },
      {
        f: "AI",
        ph: 2,
        dev: ["iPhone","Android","Computer","Watch"],
        items: [
          {
            n: "ChatGPT",
            c: 0,
            ex: [],
            apps: [
              {
                n: "ChatGPT App",
                c: 0,
                ex: []
              },
              {
                n: "ChatGPT Plus & Pro",
                c: 0,
                ex: []
              },
              {
                n: "Sora",
                c: 0,
                ex: []
              },
              {
                n: "ChatGPT Desktop",
                c: 0,
                ex: []
              },
              {
                n: "ChatGPT Voice",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Gemini",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Gemini App",
                c: 0,
                ex: []
              },
              {
                n: "Google AI Pro",
                c: 0,
                ex: []
              },
              {
                n: "Gemini in Gmail & Docs",
                c: 0,
                ex: []
              },
              {
                n: "NotebookLM",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Claude",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Claude App",
                c: 0,
                ex: []
              },
              {
                n: "Claude Pro & Max",
                c: 0,
                ex: []
              },
              {
                n: "Claude Desktop",
                c: 0,
                ex: []
              },
              {
                n: "Claude Code",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Microsoft Copilot",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Copilot App",
                c: 0,
                ex: []
              },
              {
                n: "Microsoft 365 Copilot",
                c: 0,
                ex: []
              },
              {
                n: "Copilot in Windows",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Meta AI",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Meta AI App",
                c: 0,
                ex: []
              },
              {
                n: "Meta AI in WhatsApp",
                c: 0,
                ex: []
              },
              {
                n: "Meta AI Glasses",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Perplexity",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Perplexity App",
                c: 0,
                ex: []
              },
              {
                n: "Perplexity Pro",
                c: 0,
                ex: []
              },
              {
                n: "Comet Browser",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Grok",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Grok App",
                c: 0,
                ex: []
              },
              {
                n: "SuperGrok",
                c: 0,
                ex: []
              },
              {
                n: "Grok on X",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "DeepSeek",
            c: 0,
            ex: [],
            apps: [
              {
                n: "DeepSeek App",
                c: 0,
                ex: []
              },
              {
                n: "DeepSeek Web",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Midjourney",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Midjourney Web",
                c: 0,
                ex: []
              },
              {
                n: "Midjourney Subscription",
                c: 0,
                ex: []
              }
            ]
          }
        ]
      },
      {
        f: "Office & Work",
        ph: 1,
        dev: ["iPhone","Android","Computer"],
        items: [
          {
            n: "Microsoft 365",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Word",
                c: 0,
                ex: []
              },
              {
                n: "Excel",
                c: 0,
                ex: []
              },
              {
                n: "PowerPoint",
                c: 0,
                ex: []
              },
              {
                n: "Microsoft 365 App",
                c: 0,
                ex: []
              },
              {
                n: "Subscription",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Google Workspace",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Google Docs",
                c: 0,
                ex: []
              },
              {
                n: "Google Sheets",
                c: 0,
                ex: []
              },
              {
                n: "Google Slides",
                c: 0,
                ex: []
              },
              {
                n: "Google Calendar",
                c: 0,
                ex: []
              },
              {
                n: "Workspace Admin",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Zoom",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Zoom Workplace",
                c: 0,
                ex: []
              },
              {
                n: "Zoom Meetings",
                c: 0,
                ex: []
              },
              {
                n: "Zoom Pro",
                c: 0,
                ex: []
              },
              {
                n: "Zoom Rooms",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Microsoft Teams",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Teams (work or school)",
                c: 0,
                ex: []
              },
              {
                n: "Teams Free",
                c: 0,
                ex: []
              },
              {
                n: "Teams Meetings",
                c: 0,
                ex: []
              },
              {
                n: "Teams Chat",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Google Meet",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Meet App",
                c: 0,
                ex: []
              },
              {
                n: "Meet in Gmail",
                c: 0,
                ex: []
              },
              {
                n: "Meet Recordings",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Slack",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Slack App",
                c: 0,
                ex: []
              },
              {
                n: "Slack Huddles",
                c: 0,
                ex: []
              },
              {
                n: "Slack Pro",
                c: 0,
                ex: []
              },
              {
                n: "Workspaces",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Notion",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Notion App",
                c: 0,
                ex: []
              },
              {
                n: "Notion Calendar",
                c: 0,
                ex: []
              },
              {
                n: "Notion Mail",
                c: 0,
                ex: []
              },
              {
                n: "Notion AI",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Trello",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Trello App",
                c: 0,
                ex: []
              },
              {
                n: "Trello Premium",
                c: 0,
                ex: []
              },
              {
                n: "Power-Ups",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Asana",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Asana App",
                c: 0,
                ex: []
              },
              {
                n: "Asana Premium",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "DocuSign",
            c: 0,
            ex: [],
            apps: [
              {
                n: "DocuSign App",
                c: 0,
                ex: []
              },
              {
                n: "eSignature",
                c: 0,
                ex: []
              },
              {
                n: "DocuSign Account Billing",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Calendly",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Calendly App",
                c: 0,
                ex: []
              },
              {
                n: "Calendly Integrations",
                c: 0,
                ex: []
              }
            ]
          }
        ]
      },
      {
        f: "Email",
        ph: 4,
        dev: ["iPhone","Android","Computer","Watch"],
        items: [
          {
            n: "Gmail",
            c: 3,
            ex: ["Gmail Not Receiving Messages on Windows? FIXED!","New Way to Change Valorant Account Email in 2024 | Change Valorant Gmail on PC","How To Change/switch Gmail id on chrome browser || Switch Google Account on Chrome browser"],
            apps: [
              {
                n: "Gmail App",
                c: 3,
                ex: ["Gmail Not Receiving Messages on Windows? FIXED!","New Way to Change Valorant Account Email in 2024 | Change Valorant Gmail on PC","How To Change/switch Gmail id on chrome browser || Switch Google Account on Chrome browser"]
              },
              {
                n: "Gmail on Web",
                c: 0,
                ex: []
              },
              {
                n: "Google One Storage",
                c: 0,
                ex: []
              },
              {
                n: "Inbox Filters",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Outlook",
            c: 1,
            ex: ["How to Change Outlook Account Password on PC | Update Outlook Password"],
            apps: [
              {
                n: "Outlook App",
                c: 1,
                ex: ["How to Change Outlook Account Password on PC | Update Outlook Password"]
              },
              {
                n: "New Outlook for Windows",
                c: 0,
                ex: []
              },
              {
                n: "Outlook.com",
                c: 0,
                ex: []
              },
              {
                n: "Hotmail",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Yahoo Mail",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Yahoo Mail App",
                c: 0,
                ex: []
              },
              {
                n: "Yahoo Mail Plus",
                c: 0,
                ex: []
              },
              {
                n: "Yahoo Account Key",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "iCloud Mail",
            c: 0,
            ex: [],
            apps: [
              {
                n: "iCloud Mail",
                c: 0,
                ex: []
              },
              {
                n: "Hide My Email",
                c: 0,
                ex: []
              },
              {
                n: "Custom Email Domain",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Proton Mail",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Proton Mail",
                c: 0,
                ex: []
              },
              {
                n: "Proton VPN",
                c: 0,
                ex: []
              },
              {
                n: "Proton Pass",
                c: 0,
                ex: []
              },
              {
                n: "Proton Drive",
                c: 0,
                ex: []
              }
            ]
          }
        ]
      },
      {
        f: "Cloud Storage",
        ph: 4,
        dev: ["iPhone","Android","Computer"],
        items: [
          {
            n: "iCloud",
            c: 4,
            ex: ["Mac Mini Won't Sign in or Connect to My Apple ID iCloud","iCloud Keeps Opening but Not Loading on Mac Mini","How To Remove Devices From iCloud/Apple ID on Mac Mini","How To Sync Safari Web Browsing History to iCloud | Fix Safari Not Syncing With iCloud"],
            apps: [
              {
                n: "iCloud Drive",
                c: 0,
                ex: []
              },
              {
                n: "iCloud Photos",
                c: 0,
                ex: []
              },
              {
                n: "iCloud Backup",
                c: 0,
                ex: []
              },
              {
                n: "iCloud+",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Google Drive",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Drive App",
                c: 0,
                ex: []
              },
              {
                n: "Google One",
                c: 0,
                ex: []
              },
              {
                n: "Drive for Desktop",
                c: 0,
                ex: []
              },
              {
                n: "Shared Drives",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Google Photos",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Photos App",
                c: 0,
                ex: []
              },
              {
                n: "Backup",
                c: 0,
                ex: []
              },
              {
                n: "Shared Albums",
                c: 0,
                ex: []
              },
              {
                n: "Memories",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "OneDrive",
            c: 0,
            ex: [],
            apps: [
              {
                n: "OneDrive App",
                c: 0,
                ex: []
              },
              {
                n: "OneDrive Backup",
                c: 0,
                ex: []
              },
              {
                n: "Personal Vault",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Dropbox",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Dropbox App",
                c: 0,
                ex: []
              },
              {
                n: "Dropbox Plus",
                c: 0,
                ex: []
              },
              {
                n: "Dropbox Transfer",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "MEGA",
            c: 0,
            ex: [],
            apps: [
              {
                n: "MEGA App",
                c: 0,
                ex: []
              },
              {
                n: "MEGA Pro",
                c: 0,
                ex: []
              },
              {
                n: "MEGAsync",
                c: 0,
                ex: []
              }
            ]
          }
        ]
      },
      {
        f: "Security & Passwords",
        ph: 4,
        dev: ["iPhone","Android","Computer","Watch"],
        items: [
          {
            n: "Google Authenticator",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Authenticator App",
                c: 0,
                ex: []
              },
              {
                n: "Google Cloud Sync",
                c: 0,
                ex: []
              },
              {
                n: "Move to New Phone",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Microsoft Authenticator",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Authenticator App",
                c: 0,
                ex: []
              },
              {
                n: "Backup & Restore",
                c: 0,
                ex: []
              },
              {
                n: "Passwordless Sign-in",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Apple Passwords",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Passwords App",
                c: 0,
                ex: []
              },
              {
                n: "iCloud Keychain",
                c: 0,
                ex: []
              },
              {
                n: "Passkeys",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "1Password",
            c: 0,
            ex: [],
            apps: [
              {
                n: "1Password App",
                c: 0,
                ex: []
              },
              {
                n: "Browser Extension",
                c: 0,
                ex: []
              },
              {
                n: "Families",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Bitwarden",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Bitwarden App",
                c: 0,
                ex: []
              },
              {
                n: "Bitwarden Authenticator",
                c: 0,
                ex: []
              },
              {
                n: "Browser Extension",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "LastPass",
            c: 0,
            ex: [],
            apps: [
              {
                n: "LastPass App",
                c: 0,
                ex: []
              },
              {
                n: "LastPass Authenticator",
                c: 0,
                ex: []
              },
              {
                n: "Vault Export",
                c: 0,
                ex: []
              }
            ]
          }
        ]
      },
      {
        f: "Money & Payments",
        ph: 1,
        dev: ["iPhone","Android","Computer","Watch"],
        items: [
          {
            n: "PayPal",
            c: 0,
            ex: [],
            apps: [
              {
                n: "PayPal App",
                c: 0,
                ex: []
              },
              {
                n: "PayPal Business",
                c: 0,
                ex: []
              },
              {
                n: "Venmo link",
                c: 0,
                ex: []
              },
              {
                n: "PayPal Credit",
                c: 0,
                ex: []
              },
              {
                n: "PayPal Debit Card",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Wise",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Wise App",
                c: 0,
                ex: []
              },
              {
                n: "Wise Card",
                c: 0,
                ex: []
              },
              {
                n: "Wise Business",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Payoneer",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Payoneer App",
                c: 0,
                ex: []
              },
              {
                n: "Payoneer Card",
                c: 0,
                ex: []
              },
              {
                n: "Withdraw to Bank",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Revolut",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Revolut App",
                c: 0,
                ex: []
              },
              {
                n: "Revolut Card",
                c: 0,
                ex: []
              },
              {
                n: "Revolut Business",
                c: 0,
                ex: []
              },
              {
                n: "Revolut <18",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Skrill",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Skrill App",
                c: 0,
                ex: []
              },
              {
                n: "Skrill Card",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Chase",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Chase Card",
                c: 0,
                ex: []
              },
              {
                n: "Chase Online",
                c: 0,
                ex: []
              },
              {
                n: "Zelle in Chase",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Bank of America",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Erica",
                c: 0,
                ex: []
              },
              {
                n: "Online Banking",
                c: 0,
                ex: []
              }
            ]
          }
        ]
      },
      {
        f: "Trading & Crypto",
        ph: 3,
        dev: ["iPhone","Android","Computer"],
        items: [
          {
            n: "Binance",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Binance App",
                c: 0,
                ex: []
              },
              {
                n: "Binance Pay",
                c: 0,
                ex: []
              },
              {
                n: "Binance Web3 Wallet",
                c: 0,
                ex: []
              },
              {
                n: "Binance P2P",
                c: 0,
                ex: []
              },
              {
                n: "Binance.US",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Coinbase",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Coinbase App",
                c: 0,
                ex: []
              },
              {
                n: "Coinbase Wallet",
                c: 0,
                ex: []
              },
              {
                n: "Coinbase One",
                c: 0,
                ex: []
              },
              {
                n: "Coinbase Card",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Robinhood",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Robinhood App",
                c: 0,
                ex: []
              },
              {
                n: "Robinhood Gold",
                c: 0,
                ex: []
              },
              {
                n: "Robinhood Crypto",
                c: 0,
                ex: []
              },
              {
                n: "Robinhood Retirement",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "eToro",
            c: 0,
            ex: [],
            apps: [
              {
                n: "eToro App",
                c: 0,
                ex: []
              },
              {
                n: "eToro Money",
                c: 0,
                ex: []
              },
              {
                n: "CopyTrader",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Crypto.com",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Crypto.com App",
                c: 0,
                ex: []
              },
              {
                n: "Crypto.com Card",
                c: 0,
                ex: []
              },
              {
                n: "Onchain Wallet",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "MetaTrader 5",
            c: 0,
            ex: [],
            apps: [
              {
                n: "MT5 Desktop",
                c: 0,
                ex: []
              },
              {
                n: "Broker Login",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "TradingView",
            c: 0,
            ex: [],
            apps: [
              {
                n: "TradingView App",
                c: 0,
                ex: []
              },
              {
                n: "TradingView Premium",
                c: 0,
                ex: []
              },
              {
                n: "Alerts",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Webull",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Webull App",
                c: 0,
                ex: []
              },
              {
                n: "Webull Desktop",
                c: 0,
                ex: []
              },
              {
                n: "Options Trading",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Bybit",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Bybit App",
                c: 0,
                ex: []
              },
              {
                n: "Bybit Card",
                c: 0,
                ex: []
              },
              {
                n: "Bybit P2P",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "OKX",
            c: 0,
            ex: [],
            apps: [
              {
                n: "OKX App",
                c: 0,
                ex: []
              },
              {
                n: "OKX Wallet",
                c: 0,
                ex: []
              },
              {
                n: "OKX P2P",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Trust Wallet",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Trust Wallet App",
                c: 0,
                ex: []
              },
              {
                n: "Browser Extension",
                c: 0,
                ex: []
              },
              {
                n: "Seed Phrase Backup",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "MetaMask",
            c: 0,
            ex: [],
            apps: [
              {
                n: "MetaMask App",
                c: 0,
                ex: []
              },
              {
                n: "MetaMask Extension",
                c: 0,
                ex: []
              },
              {
                n: "MetaMask Card",
                c: 0,
                ex: []
              }
            ]
          }
        ]
      },
      {
        f: "Streaming",
        ph: 3,
        dev: ["iPhone","Android","Computer","TV","Gaming"],
        items: [
          {
            n: "Netflix",
            c: 8,
            ex: ["How to Enable Parental Controls on Netflix PC","How to Disconnect All Devices From Netflix PC","How to Disable Netflix Parental Controls PC","How to Check All Devices Using My Netflix on PC"],
            apps: [
              {
                n: "Netflix App",
                c: 8,
                ex: ["How to Enable Parental Controls on Netflix PC","How to Disconnect All Devices From Netflix PC","How to Disable Netflix Parental Controls PC","How to Check All Devices Using My Netflix on PC"]
              },
              {
                n: "Netflix Games",
                c: 0,
                ex: []
              },
              {
                n: "Profiles & Household",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Prime Video",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Prime Video App",
                c: 0,
                ex: []
              },
              {
                n: "Prime Video Channels",
                c: 0,
                ex: []
              },
              {
                n: "Prime Membership",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Disney+",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Disney+",
                c: 0,
                ex: []
              },
              {
                n: "Hulu on Disney+",
                c: 0,
                ex: []
              },
              {
                n: "ESPN",
                c: 0,
                ex: []
              },
              {
                n: "Disney Bundle",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "HBO Max",
            c: 0,
            ex: [],
            apps: [
              {
                n: "HBO Max App",
                c: 0,
                ex: []
              },
              {
                n: "Plans & Billing",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Hulu",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Hulu App",
                c: 0,
                ex: []
              },
              {
                n: "Hulu + Live TV",
                c: 0,
                ex: []
              },
              {
                n: "Hulu on Disney+",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Paramount+",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Paramount+ App",
                c: 0,
                ex: []
              },
              {
                n: "Pluto TV",
                c: 0,
                ex: []
              },
              {
                n: "Showtime Plan",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Peacock",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Peacock App",
                c: 0,
                ex: []
              },
              {
                n: "Peacock Premium",
                c: 0,
                ex: []
              },
              {
                n: "Live Sports",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Apple TV",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Apple TV App",
                c: 0,
                ex: []
              },
              {
                n: "Apple TV Subscription",
                c: 0,
                ex: []
              },
              {
                n: "Apple TV Device",
                c: 0,
                ex: []
              },
              {
                n: "MLS Season Pass",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "YouTube TV",
            c: 0,
            ex: [],
            apps: [
              {
                n: "YouTube TV App",
                c: 0,
                ex: []
              },
              {
                n: "NFL Sunday Ticket",
                c: 0,
                ex: []
              },
              {
                n: "Family Sharing",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Crunchyroll",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Crunchyroll App",
                c: 0,
                ex: []
              },
              {
                n: "Crunchyroll Premium",
                c: 0,
                ex: []
              },
              {
                n: "Crunchyroll Game Vault",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Spotify",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Spotify App",
                c: 0,
                ex: []
              },
              {
                n: "Spotify Premium",
                c: 0,
                ex: []
              },
              {
                n: "Spotify Family",
                c: 0,
                ex: []
              },
              {
                n: "Spotify for Artists",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Apple Music",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Apple Music App",
                c: 0,
                ex: []
              },
              {
                n: "Apple One",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "YouTube Music",
            c: 0,
            ex: [],
            apps: [
              {
                n: "YouTube Music App",
                c: 0,
                ex: []
              },
              {
                n: "Music Premium",
                c: 0,
                ex: []
              },
              {
                n: "Library Upload",
                c: 0,
                ex: []
              }
            ]
          }
        ]
      },
      {
        f: "Creative & Editing",
        ph: 3,
        dev: ["iPhone","Android","Computer"],
        items: [
          {
            n: "CapCut",
            c: 0,
            ex: [],
            apps: [
              {
                n: "CapCut App",
                c: 0,
                ex: []
              },
              {
                n: "CapCut Pro",
                c: 0,
                ex: []
              },
              {
                n: "CapCut Desktop",
                c: 0,
                ex: []
              },
              {
                n: "CapCut Web",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Canva",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Canva App",
                c: 0,
                ex: []
              },
              {
                n: "Canva Pro",
                c: 0,
                ex: []
              },
              {
                n: "Canva for Teams",
                c: 0,
                ex: []
              },
              {
                n: "Canva AI",
                c: 0,
                ex: []
              },
              {
                n: "Affinity",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Adobe Creative Cloud",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Creative Cloud App",
                c: 0,
                ex: []
              },
              {
                n: "Plans & Billing",
                c: 0,
                ex: []
              },
              {
                n: "Fonts & Libraries",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Photoshop",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Photoshop Desktop",
                c: 0,
                ex: []
              },
              {
                n: "Photoshop Web",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Lightroom",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Lightroom Classic",
                c: 0,
                ex: []
              },
              {
                n: "Presets",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Premiere",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Premiere Pro",
                c: 0,
                ex: []
              },
              {
                n: "Premiere Rush",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Adobe Express",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Adobe Express App",
                c: 0,
                ex: []
              },
              {
                n: "Express Premium",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Final Cut Pro",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Final Cut Pro for Mac",
                c: 0,
                ex: []
              },
              {
                n: "Final Cut Camera",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "DaVinci Resolve",
            c: 0,
            ex: [],
            apps: [
              {
                n: "DaVinci Resolve",
                c: 0,
                ex: []
              },
              {
                n: "DaVinci Resolve Studio",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Figma",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Figma Design",
                c: 0,
                ex: []
              },
              {
                n: "FigJam",
                c: 0,
                ex: []
              },
              {
                n: "Figma Slides",
                c: 0,
                ex: []
              },
              {
                n: "Figma Make",
                c: 0,
                ex: []
              }
            ]
          }
        ]
      },
      {
        f: "Shopping",
        ph: 4,
        dev: ["iPhone","Android","Computer"],
        items: [
          {
            n: "Amazon",
            c: 1,
            ex: ["How  To  Use  Your  Amazon  Echo  As  A Laptop Or PC  Speaker"],
            apps: [
              {
                n: "Amazon Shopping",
                c: 1,
                ex: ["How  To  Use  Your  Amazon  Echo  As  A Laptop Or PC  Speaker"]
              },
              {
                n: "Amazon Prime",
                c: 0,
                ex: []
              },
              {
                n: "Amazon Seller",
                c: 0,
                ex: []
              },
              {
                n: "Amazon Returns",
                c: 0,
                ex: []
              },
              {
                n: "Amazon Fresh",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Temu",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Temu App",
                c: 0,
                ex: []
              },
              {
                n: "Temu Orders & Refunds",
                c: 0,
                ex: []
              },
              {
                n: "Temu Credits",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Shein",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Shein App",
                c: 0,
                ex: []
              },
              {
                n: "Shein Points",
                c: 0,
                ex: []
              },
              {
                n: "Shein Returns",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "eBay",
            c: 0,
            ex: [],
            apps: [
              {
                n: "eBay App",
                c: 0,
                ex: []
              },
              {
                n: "eBay Seller",
                c: 0,
                ex: []
              },
              {
                n: "eBay Returns",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "AliExpress",
            c: 0,
            ex: [],
            apps: [
              {
                n: "AliExpress App",
                c: 0,
                ex: []
              },
              {
                n: "Disputes & Refunds",
                c: 0,
                ex: []
              },
              {
                n: "Choice",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Walmart",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Walmart App",
                c: 0,
                ex: []
              },
              {
                n: "Walmart+",
                c: 0,
                ex: []
              },
              {
                n: "Walmart Pay",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Vinted",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Vinted App",
                c: 0,
                ex: []
              },
              {
                n: "Vinted Go",
                c: 0,
                ex: []
              },
              {
                n: "Vinted Wallet",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Etsy",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Etsy App",
                c: 0,
                ex: []
              },
              {
                n: "Etsy Seller",
                c: 0,
                ex: []
              },
              {
                n: "Etsy Payments",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Facebook Marketplace",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Marketplace",
                c: 0,
                ex: []
              },
              {
                n: "Marketplace Shipping",
                c: 0,
                ex: []
              },
              {
                n: "Seller Ratings",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Shopify",
            c: 1,
            ex: ["Cancel Shopify Subscription on Laptop | Cancel Shopify Plan on PC | End Shopify Subscription on Mac"],
            apps: [
              {
                n: "Shopify Admin",
                c: 0,
                ex: []
              },
              {
                n: "Shop App",
                c: 0,
                ex: []
              },
              {
                n: "Shopify POS",
                c: 0,
                ex: []
              },
              {
                n: "Shopify Payments",
                c: 0,
                ex: []
              }
            ]
          }
        ]
      },
      {
        f: "Food, Ride & Travel",
        ph: 4,
        dev: ["iPhone","Android","Computer","Watch"],
        items: [
          {
            n: "Uber",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Uber App",
                c: 0,
                ex: []
              },
              {
                n: "Uber One",
                c: 0,
                ex: []
              },
              {
                n: "Uber Driver",
                c: 0,
                ex: []
              },
              {
                n: "Uber Teens",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Airbnb",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Airbnb App",
                c: 0,
                ex: []
              },
              {
                n: "Airbnb Host",
                c: 0,
                ex: []
              },
              {
                n: "Airbnb Experiences",
                c: 0,
                ex: []
              },
              {
                n: "Refunds",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Booking.com",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Booking App",
                c: 0,
                ex: []
              },
              {
                n: "Genius",
                c: 0,
                ex: []
              },
              {
                n: "Booking Partner Hub",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Expedia",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Expedia App",
                c: 0,
                ex: []
              },
              {
                n: "One Key",
                c: 0,
                ex: []
              },
              {
                n: "Hotels.com",
                c: 0,
                ex: []
              },
              {
                n: "Vrbo",
                c: 0,
                ex: []
              }
            ]
          }
        ]
      },
      {
        f: "Phone Carrier Accounts",
        ph: 4,
        dev: ["iPhone","Android","Computer"],
        items: [
          {
            n: "T-Mobile (T-Life)",
            c: 0,
            ex: [],
            apps: [
              {
                n: "T-Life App",
                c: 0,
                ex: []
              },
              {
                n: "eSIM",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Verizon",
            c: 0,
            ex: [],
            apps: [
              {
                n: "My Verizon App",
                c: 0,
                ex: []
              },
              {
                n: "Verizon Account",
                c: 0,
                ex: []
              },
              {
                n: "Visible",
                c: 0,
                ex: []
              },
              {
                n: "eSIM",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "AT&T",
            c: 0,
            ex: [],
            apps: [
              {
                n: "myAT&T App",
                c: 0,
                ex: []
              },
              {
                n: "AT&T Account",
                c: 0,
                ex: []
              },
              {
                n: "Cricket",
                c: 0,
                ex: []
              },
              {
                n: "eSIM",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Vodafone",
            c: 0,
            ex: [],
            apps: [
              {
                n: "My Vodafone App",
                c: 0,
                ex: []
              },
              {
                n: "Vodafone Account",
                c: 0,
                ex: []
              },
              {
                n: "eSIM",
                c: 0,
                ex: []
              }
            ]
          }
        ]
      },
      {
        f: "Government & Tax",
        ph: 4,
        dev: ["iPhone","Android","Computer"],
        items: [
          {
            n: "TurboTax",
            c: 0,
            ex: [],
            apps: [
              {
                n: "TurboTax App",
                c: 0,
                ex: []
              },
              {
                n: "TurboTax Online",
                c: 0,
                ex: []
              },
              {
                n: "Refund Tracking",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "IRS",
            c: 0,
            ex: [],
            apps: [
              {
                n: "IRS Online Account",
                c: 0,
                ex: []
              },
              {
                n: "IRS2Go",
                c: 0,
                ex: []
              },
              {
                n: "Where's My Refund",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "ID.me",
            c: 0,
            ex: [],
            apps: [
              {
                n: "ID.me App",
                c: 0,
                ex: []
              },
              {
                n: "Identity Verification",
                c: 0,
                ex: []
              },
              {
                n: "ID.me Wallet",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Login.gov",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Login.gov Account",
                c: 0,
                ex: []
              },
              {
                n: "Identity Verification",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "HMRC",
            c: 0,
            ex: [],
            apps: [
              {
                n: "HMRC App",
                c: 0,
                ex: []
              },
              {
                n: "Government Gateway",
                c: 0,
                ex: []
              },
              {
                n: "GOV.UK One Login",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "myGov",
            c: 0,
            ex: [],
            apps: [
              {
                n: "myGov App",
                c: 0,
                ex: []
              },
              {
                n: "myGov Account",
                c: 0,
                ex: []
              },
              {
                n: "Medicare",
                c: 0,
                ex: []
              },
              {
                n: "Centrelink",
                c: 0,
                ex: []
              },
              {
                n: "ATO",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "CRA",
            c: 0,
            ex: [],
            apps: [
              {
                n: "CRA My Account",
                c: 0,
                ex: []
              },
              {
                n: "CRA BizApp",
                c: 0,
                ex: []
              },
              {
                n: "My Benefits",
                c: 0,
                ex: []
              }
            ]
          }
        ]
      },
      {
        f: "Freelance & Jobs",
        ph: 4,
        dev: ["iPhone","Android","Computer"],
        items: [
          {
            n: "Upwork",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Upwork App",
                c: 0,
                ex: []
              },
              {
                n: "Upwork Connects",
                c: 0,
                ex: []
              },
              {
                n: "Upwork Payments",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Fiverr",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Fiverr App",
                c: 0,
                ex: []
              },
              {
                n: "Fiverr Pro",
                c: 0,
                ex: []
              },
              {
                n: "Fiverr Withdrawals",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Indeed",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Indeed Job Search",
                c: 0,
                ex: []
              },
              {
                n: "Indeed Employer",
                c: 0,
                ex: []
              },
              {
                n: "Indeed Resume",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "LinkedIn Jobs",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Job Search",
                c: 0,
                ex: []
              },
              {
                n: "Easy Apply",
                c: 0,
                ex: []
              },
              {
                n: "Open to Work",
                c: 0,
                ex: []
              }
            ]
          }
        ]
      },
      {
        f: "Education",
        ph: 4,
        dev: ["iPhone","Android","Computer"],
        items: [
          {
            n: "Google Classroom",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Classroom App",
                c: 0,
                ex: []
              },
              {
                n: "Classroom for Teachers",
                c: 0,
                ex: []
              },
              {
                n: "Assignments",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Duolingo",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Duolingo App",
                c: 0,
                ex: []
              },
              {
                n: "Super Duolingo",
                c: 0,
                ex: []
              },
              {
                n: "Duolingo Max",
                c: 0,
                ex: []
              },
              {
                n: "Streaks",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Coursera",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Coursera App",
                c: 0,
                ex: []
              },
              {
                n: "Coursera Plus",
                c: 0,
                ex: []
              },
              {
                n: "Certificates",
                c: 0,
                ex: []
              }
            ]
          }
        ]
      },
      {
        f: "Browsers & Family",
        ph: 4,
        dev: ["iPhone","Android","Computer"],
        items: [
          {
            n: "Google Chrome",
            c: 35,
            ex: ["How to Refresh and Hard Refresh on Google Chrome on PC | Refresh Chrome in Laptop","How to Stop Google Chrome Running in the Background on Pc | Disable Chrome Running in the Background","How to Make Google Chrome Go Full Screen Mode on Windows | Get Full Screen on Chrome","How to Disable or Hide Images in Google Chrome on your PC"],
            apps: [
              {
                n: "Chrome App",
                c: 35,
                ex: ["How to Refresh and Hard Refresh on Google Chrome on PC | Refresh Chrome in Laptop","How to Stop Google Chrome Running in the Background on Pc | Disable Chrome Running in the Background","How to Make Google Chrome Go Full Screen Mode on Windows | Get Full Screen on Chrome","How to Disable or Hide Images in Google Chrome on your PC"]
              },
              {
                n: "Chrome Sync",
                c: 0,
                ex: []
              },
              {
                n: "Chrome Password Manager",
                c: 0,
                ex: []
              },
              {
                n: "Extensions",
                c: 2,
                ex: ["How to Disable Extensions in Google Chrome on your PC | Remove Unwanted Extensions","How to Install Google Chrome Extensions on PC | Get Extensions on Chrome"]
              }
            ]
          },
          {
            n: "Safari",
            c: 17,
            ex: ["How To Sync Safari Web Browsing History to iCloud | Fix Safari Not Syncing With iCloud","How To Translate Web Pages on iPhone Safari | Use Auto Translation For Safari Pages on iPhone","How to Fix 403 Forbidden Error on Safari Browser on iPhone | Safari 403 Forbidden Solution in iOS 18","How to Take Full Webpage Screenshot in Safari Browser on iPhone | Take Scrolling Screenshot on iOS"],
            apps: [
              {
                n: "Safari on Mac",
                c: 0,
                ex: []
              },
              {
                n: "Safari Extensions",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Microsoft Edge",
            c: 1,
            ex: ["How to Import Bookmarks From Google Chrome To Microsoft Edge on PC | Transfer Google Bookmarks"],
            apps: [
              {
                n: "Edge App",
                c: 1,
                ex: ["How to Import Bookmarks From Google Chrome To Microsoft Edge on PC | Transfer Google Bookmarks"]
              },
              {
                n: "Edge Sync",
                c: 0,
                ex: []
              },
              {
                n: "Copilot in Edge",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Firefox",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Firefox App",
                c: 0,
                ex: []
              },
              {
                n: "Mozilla Account",
                c: 0,
                ex: []
              },
              {
                n: "Firefox Focus",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Google Family Link",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Family Link App",
                c: 0,
                ex: []
              },
              {
                n: "Supervised Accounts",
                c: 0,
                ex: []
              },
              {
                n: "Screen Time Limits",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Life360",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Life360 App",
                c: 0,
                ex: []
              },
              {
                n: "Life360 Membership",
                c: 0,
                ex: []
              },
              {
                n: "Tile",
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
    d: "TV",
    folders: [
      {
        f: "Main Accounts",
        ph: 1,
        dev: ["iPhone","Android","Computer","Watch","TV","Gaming"],
        items: [
          {
            n: "Apple Account",
            c: 0,
            ex: [],
            apps: [
              {
                n: "iCloud",
                c: 0,
                ex: []
              },
              {
                n: "App Store",
                c: 0,
                ex: []
              },
              {
                n: "Apple Pay & Wallet",
                c: 0,
                ex: []
              },
              {
                n: "iMessage",
                c: 0,
                ex: []
              },
              {
                n: "FaceTime",
                c: 0,
                ex: []
              },
              {
                n: "Apple Music",
                c: 0,
                ex: []
              },
              {
                n: "Apple TV",
                c: 0,
                ex: []
              },
              {
                n: "Find My",
                c: 1,
                ex: ["Can't FIND My Wi-Fi on GOOGLE TV | FIXED"]
              },
              {
                n: "Family Sharing",
                c: 0,
                ex: []
              },
              {
                n: "Apple Passwords",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Google Account",
            c: 2,
            ex: ["How to Create a New Google Account on Google TV | Easy Gmail Setup Guide","How to Add 2nd Google Account to GOOGLE Android TV"],
            apps: [
              {
                n: "Gmail",
                c: 1,
                ex: ["How to Create a New Google Account on Google TV | Easy Gmail Setup Guide"]
              },
              {
                n: "YouTube",
                c: 23,
                ex: ["YouTube Not Working on Google TV? Here Is the Fix!","YouTube Says No Internet but Google TV Has Internet? Fix It Now!","Fix YouTube Laggy on Google TV | Google TV Slow Issues FIXED","YouTube Keeps Logging Out on Google TV? Fix It Now!"]
              },
              {
                n: "Google Drive",
                c: 0,
                ex: []
              },
              {
                n: "Google Photos",
                c: 0,
                ex: []
              },
              {
                n: "Google Play Store",
                c: 9,
                ex: ["Fix \"Something Went Wrong\" Error on Google TV Play Store | Google Play Store Not Working on Smart TV","Fix Missing Play Store on Google TV | Play Store Not Showing on TV","Google Play Store Stuck Loading on GOOGLE TV? Here's What Works","Play Store Not Opening on Google TV? Try This"]
              },
              {
                n: "Google Maps",
                c: 0,
                ex: []
              },
              {
                n: "Google Meet",
                c: 0,
                ex: []
              },
              {
                n: "Google Wallet",
                c: 0,
                ex: []
              },
              {
                n: "Gemini",
                c: 0,
                ex: []
              },
              {
                n: "Chrome sync",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Amazon Account",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Amazon Shopping",
                c: 1,
                ex: ["How to Turn OFF or ON Notification of Amazon Prime Video App in Google TV"]
              },
              {
                n: "Prime Video",
                c: 1,
                ex: ["How to Turn OFF or ON Notification of Amazon Prime Video App in Google TV"]
              },
              {
                n: "Amazon Music",
                c: 0,
                ex: []
              },
              {
                n: "Kindle",
                c: 0,
                ex: []
              },
              {
                n: "Audible",
                c: 0,
                ex: []
              },
              {
                n: "Alexa",
                c: 0,
                ex: []
              },
              {
                n: "Fire TV",
                c: 0,
                ex: []
              },
              {
                n: "Twitch",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Samsung Account",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Samsung Cloud",
                c: 0,
                ex: []
              },
              {
                n: "Samsung Wallet",
                c: 0,
                ex: []
              },
              {
                n: "Galaxy Store",
                c: 0,
                ex: []
              },
              {
                n: "Find My Mobile",
                c: 0,
                ex: []
              },
              {
                n: "Samsung Health",
                c: 0,
                ex: []
              },
              {
                n: "SmartThings",
                c: 0,
                ex: []
              },
              {
                n: "Samsung Pass",
                c: 0,
                ex: []
              }
            ]
          }
        ]
      },
      {
        f: "Streaming",
        ph: 3,
        dev: ["iPhone","Android","Computer","TV","Gaming"],
        items: [
          {
            n: "Netflix",
            c: 23,
            ex: ["Watch Netflix on TV | How To Sign in Netflix on GOOGLE TV","How to Download Movies and TV Shows on Your Netflix Mobile App","How to Block Movies & TV Shows on Netflix PC - Remove Content from Netflix","Fix Netflix Glitchy Issue on Google TV | Solve Netflix Lagging or Freezing Problem"],
            apps: [
              {
                n: "Netflix App",
                c: 23,
                ex: ["Watch Netflix on TV | How To Sign in Netflix on GOOGLE TV","How to Download Movies and TV Shows on Your Netflix Mobile App","How to Block Movies & TV Shows on Netflix PC - Remove Content from Netflix","Fix Netflix Glitchy Issue on Google TV | Solve Netflix Lagging or Freezing Problem"]
              },
              {
                n: "Netflix on TV",
                c: 1,
                ex: ["Watch Netflix on TV | How To Sign in Netflix on GOOGLE TV"]
              },
              {
                n: "Netflix Games",
                c: 0,
                ex: []
              },
              {
                n: "Profiles & Household",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Prime Video",
            c: 1,
            ex: ["How to Turn OFF or ON Notification of Amazon Prime Video App in Google TV"],
            apps: [
              {
                n: "Prime Video App",
                c: 1,
                ex: ["How to Turn OFF or ON Notification of Amazon Prime Video App in Google TV"]
              },
              {
                n: "Prime Video Channels",
                c: 0,
                ex: []
              },
              {
                n: "Prime Membership",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Disney+",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Disney+",
                c: 0,
                ex: []
              },
              {
                n: "Hulu on Disney+",
                c: 0,
                ex: []
              },
              {
                n: "ESPN",
                c: 0,
                ex: []
              },
              {
                n: "Disney Bundle",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "HBO Max",
            c: 0,
            ex: [],
            apps: [
              {
                n: "HBO Max App",
                c: 0,
                ex: []
              },
              {
                n: "HBO Max on TV",
                c: 0,
                ex: []
              },
              {
                n: "Plans & Billing",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Hulu",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Hulu App",
                c: 0,
                ex: []
              },
              {
                n: "Hulu + Live TV",
                c: 0,
                ex: []
              },
              {
                n: "Hulu on Disney+",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Paramount+",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Paramount+ App",
                c: 0,
                ex: []
              },
              {
                n: "Pluto TV",
                c: 0,
                ex: []
              },
              {
                n: "Showtime Plan",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Peacock",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Peacock App",
                c: 0,
                ex: []
              },
              {
                n: "Peacock Premium",
                c: 0,
                ex: []
              },
              {
                n: "Live Sports",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Apple TV",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Apple TV App",
                c: 0,
                ex: []
              },
              {
                n: "Apple TV Subscription",
                c: 0,
                ex: []
              },
              {
                n: "Apple TV Device",
                c: 0,
                ex: []
              },
              {
                n: "MLS Season Pass",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "YouTube TV",
            c: 0,
            ex: [],
            apps: [
              {
                n: "YouTube TV App",
                c: 0,
                ex: []
              },
              {
                n: "NFL Sunday Ticket",
                c: 0,
                ex: []
              },
              {
                n: "Family Sharing",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Crunchyroll",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Crunchyroll App",
                c: 0,
                ex: []
              },
              {
                n: "Crunchyroll Premium",
                c: 0,
                ex: []
              },
              {
                n: "Crunchyroll Game Vault",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Spotify",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Spotify App",
                c: 0,
                ex: []
              },
              {
                n: "Spotify Premium",
                c: 0,
                ex: []
              },
              {
                n: "Spotify Family",
                c: 0,
                ex: []
              },
              {
                n: "Spotify on TV & Car",
                c: 0,
                ex: []
              },
              {
                n: "Spotify for Artists",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Apple Music",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Apple Music App",
                c: 0,
                ex: []
              },
              {
                n: "Apple Music on Android",
                c: 0,
                ex: []
              },
              {
                n: "Apple One",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "YouTube Music",
            c: 0,
            ex: [],
            apps: [
              {
                n: "YouTube Music App",
                c: 0,
                ex: []
              },
              {
                n: "Music Premium",
                c: 0,
                ex: []
              },
              {
                n: "Library Upload",
                c: 0,
                ex: []
              }
            ]
          }
        ]
      },
      {
        f: "Social Media",
        ph: 2,
        dev: ["iPhone","Android","Computer","TV"],
        items: [
          {
            n: "TikTok",
            c: 0,
            ex: [],
            apps: [
              {
                n: "TikTok App",
                c: 0,
                ex: []
              },
              {
                n: "TikTok Lite",
                c: 0,
                ex: []
              },
              {
                n: "TikTok Studio",
                c: 0,
                ex: []
              },
              {
                n: "TikTok Shop",
                c: 0,
                ex: []
              },
              {
                n: "TikTok LIVE",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "YouTube",
            c: 23,
            ex: ["YouTube Not Working on Google TV? Here Is the Fix!","YouTube Says No Internet but Google TV Has Internet? Fix It Now!","Fix YouTube Laggy on Google TV | Google TV Slow Issues FIXED","YouTube Keeps Logging Out on Google TV? Fix It Now!"],
            apps: [
              {
                n: "YouTube App",
                c: 23,
                ex: ["YouTube Not Working on Google TV? Here Is the Fix!","YouTube Says No Internet but Google TV Has Internet? Fix It Now!","Fix YouTube Laggy on Google TV | Google TV Slow Issues FIXED","YouTube Keeps Logging Out on Google TV? Fix It Now!"]
              },
              {
                n: "YouTube Premium",
                c: 0,
                ex: []
              },
              {
                n: "YouTube Shorts",
                c: 0,
                ex: []
              },
              {
                n: "YouTube Kids",
                c: 0,
                ex: []
              },
              {
                n: "YouTube on TV",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Twitch",
            c: 0,
            ex: [],
            apps: [
              {
                n: "Twitch App",
                c: 0,
                ex: []
              },
              {
                n: "Twitch Turbo",
                c: 0,
                ex: []
              },
              {
                n: "Twitch Studio",
                c: 0,
                ex: []
              },
              {
                n: "Subscriptions & Bits",
                c: 0,
                ex: []
              }
            ]
          }
        ]
      }
    ],
    note: "Planned. Comes after the new TV and Apple TV are bought."
  },
  {
    d: "Consoles",
    folders: [
      {
        f: "Console Accounts",
        ph: 3,
        dev: ["iPhone","Android","Computer","Gaming"],
        items: [
          {
            n: "PS5",
            dev: ["Gaming"],
            c: 10,
            ex: ["Best Graphics Settings for GTA 6 on PS5 PRO/Slim/FAT","GTA 6 Gameplay PS5 DAY 1","How To Enable Auto Aim Lock In Gta VI On PS5","How to Connect Apple, Facebook, Google, Xbox, PlayStation Accounts to Call of Duty Warzone 3 on PC"],
            apps: [
              {
                n: "PlayStation Plus",
                c: 0,
                ex: [],
                p: [
                  [
                    "Sign up and plans",
                    [
                      {"t":"Get a PS Plus free trial (and why you might not see one)","u":[],"v":"","r":"S","q":"compartir ps plus ps5 to ps4"},
                      {"t":"Essential vs Extra vs Premium: which plan you're on and what you get","u":[],"v":"","r":"S","q":"diferencia playstation plus premium y extra"},
                      {"t":"Upgrade or downgrade Essential, Extra and Premium","u":[],"v":"","r":"S","q":"diferencia playstation plus premium y extra"},
                      {"t":"PS Plus price went up: who pays more and how to keep your old price","u":[],"v":"Essential 1 and 3 month plans rose in May 2026","r":"S","q":"compartir ps plus ps5 to ps4"},
                      {"t":"Switch to the 12-month plan to pay less","u":[],"v":"","r":"W"}
                    ]
                  ],
                  [
                    "Paying and renewing",
                    [
                      {"t":"Cancel PlayStation Plus and turn off auto-renew","u":[],"v":"","r":"S","q":"can playstation plus be used on multiple accounts"},
                      {"t":"Get a PlayStation Plus refund (goes back to your wallet)","u":[],"v":"","r":"S","q":"can playstation plus be used on multiple accounts"},
                      {"t":"Charged for PlayStation Plus without asking","u":[],"v":"","r":"S","q":"can playstation plus be used on multiple accounts"},
                      {"t":"Auto-renew payment failed, PS Plus stopped","u":[],"v":"","r":"S","q":"compartir ps plus ps5 to ps4"},
                      {"t":"PS Plus code not working","u":[],"v":"","r":"S","q":"compartir ps plus ps5 to ps4"},
                      {"t":"Can't redeem a PS Plus code because you already have a plan (stacking rules)","u":[],"v":"","r":"S","q":"compartir ps plus ps5 to ps4"}
                    ]
                  ],
                  [
                    "PS Plus not recognised",
                    [
                      {"t":"Paid for PS Plus but still asked to subscribe","u":[],"v":"","r":"S","q":"compartir ps plus ps5 to ps4"},
                      {"t":"Error CE-107255-0: PS5 can't verify your PS Plus","u":[],"v":"","r":"S","q":"compartir ps plus ps5 to ps4"},
                      {"t":"Can't play online even with PS Plus","u":[],"v":"","r":"S","q":"compartir ps plus ps5 to ps4"}
                    ]
                  ],
                  [
                    "Games",
                    [
                      {"t":"Claim the monthly PS Plus games so you keep them","u":[],"v":"","r":"S","q":"compartir ps plus ps5 to ps4"},
                      {"t":"Monthly games not showing in your library","u":[],"v":"","r":"S","q":"playstation plus august monthly games"},
                      {"t":"PS Plus games locked after your plan ended","u":[],"v":"","r":"S","q":"compartir ps plus ps5 to ps4"},
                      {"t":"Game left the PS Plus Catalog: what happens to your save","u":[],"v":"","r":"S","q":"compartir ps plus ps5 to ps4"}
                    ]
                  ],
                  [
                    "Sharing PS Plus",
                    [
                      {"t":"Share PS Plus with other accounts on your PS5 (Console Sharing)","u":[],"v":"","r":"S","q":"compartir ps plus ps5 to ps4"},
                      {"t":"What you can and can't share (no store discounts, no cloud saves)","u":[],"v":"","r":"O","q":"playstation store can't load ps5"}
                    ]
                  ],
                  [
                    "Cloud saves",
                    [
                      {"t":"PS Plus cloud saves not uploading","u":[],"v":"","r":"S","q":"compartir ps plus ps5 to ps4"},
                      {"t":"Download your cloud saves to a new PS5","u":[],"v":"","r":"W"},
                      {"t":"Turn on auto-upload for game saves","u":[],"v":"","r":"O","q":"playstation plus turn off auto renew"},
                      {"t":"PS Plus ended: what happens to your cloud saves","u":[],"v":"","r":"S","q":"compartir ps plus ps5 to ps4"},
                      {"t":"Cloud save storage full, free up space","u":[],"v":"","r":"O","q":"playstation plus cloud storage"}
                    ]
                  ]
                ]
              },
              {
                n: "PlayStation Store and payments",
                c: 0,
                ex: [],
                p: [
                  [
                    "Paying",
                    [
                      {"t":"Card declined on PlayStation Store","u":[],"v":"","r":"S","q":"hakan playstation store kavga"},
                      {"t":"Payment error E-8210604A","u":[],"v":"","r":"O","q":"playstation store something went wrong payment"},
                      {"t":"Can't add funds to your PSN wallet","u":[],"v":"","r":"S","q":"adding funds to ps4 wallet"},
                      {"t":"PayPal not working on PlayStation Store","u":[],"v":"","r":"S","q":"hakan playstation store kavga"},
                      {"t":"Remove a saved card from your PSN wallet","u":[],"v":"","r":"S","q":"cara isi wallet psn turkey"},
                      {"t":"Unknown charge on your PSN wallet","u":[],"v":"","r":"S","q":"cara isi wallet psn turkey"},
                      {"t":"\"An unidentified error occurred\" when buying","u":[],"v":"","r":"O","q":"playstation store an unidentified error occurred"},
                      {"t":"Card keeps getting declined? Pay with a PlayStation gift card instead","u":[],"v":"","r":"S","q":"how to gift on playstation store"}
                    ]
                  ],
                  [
                    "Gift cards",
                    [
                      {"t":"PlayStation gift card code not working","u":[],"v":"","r":"S","q":"how to gift on playstation store"},
                      {"t":"Gift card from another country won't redeem","u":[],"v":"","r":"S","q":"playstation store gift card"},
                      {"t":"Bought a gift card from a store: can you get a refund? (ask the retailer)","u":[],"v":"","r":"S","q":"how to gift on playstation store"}
                    ]
                  ],
                  [
                    "Refunds",
                    [
                      {"t":"Request a refund for a game (14-day rule)","u":[],"v":"","r":"S","q":"how to refund a preorder game on ps5"},
                      {"t":"Already downloaded the game: can you still get a refund?","u":[],"v":"","r":"S","q":"how to refund a preorder game on ps5"},
                      {"t":"Can you get wallet money back? (wallet funds aren't refundable)","u":[],"v":"","r":"S","q":"adding funds to ps4 wallet"},
                      {"t":"Refund approved but money not back yet","u":[],"v":"","r":"W"}
                    ]
                  ]
                ]
              },
              {
                n: "GTA 6 and Rockstar account",
                c: 7,
                ex: ["The Best Settings in GTA 6 in PS5","How to Get Smooth Gameplay on GTA 6 PS5","Best Graphics Settings for GTA 6 on PS5 PRO/Slim/FAT","How to FIX Can't Save Game Problem on GTA 6 PS5"],
                p: [
                  [
                    "Rockstar account",
                    [
                      {"t":"Create a Rockstar Games account for GTA 6","u":[],"v":"made on iPhone, needs a PS5 version","r":"S","q":"cara unlink rockstar account epic games"},
                      {"t":"Link your PSN account to Rockstar (account Connections page)","u":[],"v":"made on iPhone, needs a PS5 version","r":"S","q":"cara unlink rockstar account epic games"},
                      {"t":"\"The Rockstar Games service is not available\" when linking","u":[],"v":"2-step accounts hit this","r":"S","q":"cara unlink rockstar account epic games"},
                      {"t":"Wrong PSN account linked to Rockstar, unlink and relink","u":[],"v":"","r":"S","q":"cara unlink rockstar account epic games"},
                      {"t":"PSN automatically unlinked from Rockstar (eligibility email)","u":[],"v":"","r":"S","q":"cara unlink rockstar account epic games"},
                      {"t":"Recover your Rockstar account or reset the password","u":[],"v":"made on iPhone, needs a PS5 version","r":"S","q":"create a rockstar games account password"},
                      {"t":"Rockstar 2-step verification code not coming","u":[],"v":"","r":"S","q":"fivem rockstar account verification"},
                      {"t":"Rockstar account hacked, get it back","u":[],"v":"","r":"S","q":"how to get rockstar account back"}
                    ]
                  ],
                  [
                    "Buying GTA 6",
                    [
                      {"t":"GTA 6 box code won't redeem (codes are region-locked)","u":[],"v":"hot","r":"S","q":"gta 5 ps5 all cheat codes"},
                      {"t":"Bought GTA 6 from another country: will it work on your account?","u":[],"v":"","r":"W"},
                      {"t":"Check which account bought GTA 6 before buying again","u":[],"v":"","r":"O","q":"gta 5 ps5 before you buy"},
                      {"t":"Special edition or pre-order bonus not showing","u":[],"v":"","r":"O","q":"gta 6 pre order without ps5"}
                    ]
                  ],
                  [
                    "GTA Online",
                    [
                      {"t":"\"Your profile does not have permission to access GTA Online\"","u":[],"v":"hot with GTA 6","r":"S","q":"começando gta online do zero ps5"},
                      {"t":"GTA Online ban or suspension, how to appeal","u":[],"v":"","r":"S","q":"começando gta online do zero ps5"},
                      {"t":"GTA Online progress or character missing","u":[],"v":"","r":"S","q":"começando gta online do zero ps5"},
                      {"t":"Bought GTA$ or Shark Cards not showing","u":[],"v":"","r":"W"}
                    ]
                  ]
                ]
              },
              {
                n: "Linked accounts",
                c: 0,
                ex: [],
                p: [
                  [
                    null,
                    [
                      {"t":"Link Discord to PS5 and fix it when it's not working","u":[],"v":"","r":"S","q":"can't link discord to ps5"},
                      {"t":"Link or unlink Spotify on PS5","u":[],"v":"","r":"S","q":"can't hear spotify on ps5"},
                      {"t":"Link YouTube or Twitch for streaming","u":[],"v":"","r":"S","q":"cara streaming ps5 di youtube"}
                    ]
                  ]
                ]
              },
              {
                n: "Fortnite & Epic link",
                c: 0,
                ex: [],
                p: [
                  [
                    null,
                    [
                      {"t":"Finish your auto-created Epic account so you don't lose progress","u":[],"v":"","r":"W"},
                      {"t":"\"This PlayStation account is linked to another Epic account\"","u":[],"v":"","r":"S","q":"can't link epic games account to ps5"},
                      {"t":"Change which Epic account your PSN is linked to","u":[],"v":"","r":"S","q":"can't link epic games account to ps5"},
                      {"t":"Unlink PSN from Epic, and what you lose","u":[],"v":"","r":"S","q":"can't link epic games account to ps5"},
                      {"t":"Sync PlayStation progress with your other devices","u":[],"v":"","r":"W"},
                      {"t":"V-Bucks missing after switching devices","u":[],"v":"","r":"W"},
                      {"t":"Epic 2-step code not coming","u":[],"v":"","r":"W"},
                      {"t":"Epic account hacked, get it back","u":[],"v":"","r":"W"},
                      {"t":"Fortnite account banned, how to appeal","u":[],"v":"","r":"W"},
                      {"t":"Refund a Fortnite purchase made on PS5","u":[],"v":"","r":"W"}
                    ]
                  ]
                ]
              },
              {
                n: "Call of Duty",
                c: 2,
                ex: ["How to Unlink Apple, Facebook, Google, Xbox, PlayStation, Twitch, Steam Account to Warzone PC","How to Connect Apple, Facebook, Google, Xbox, PlayStation Accounts to Call of Duty Warzone 3 on PC"],
                p: [
                  [
                    null,
                    [
                      {"t":"Link your Activision account to PSN","u":[],"v":"","r":"S","q":"activision account already linked to a different account"},
                      {"t":"\"Activision account already linked to another PSN\"","u":[],"v":"","r":"S","q":"activision account already linked to a different account"},
                      {"t":"Unlink PSN from Activision","u":[],"v":"","r":"S","q":"activision account already linked to a different account"},
                      {"t":"COD Points bought but not showing","u":[],"v":"","r":"W"},
                      {"t":"Account banned or \"under review\", how to appeal","u":[],"v":"","r":"W"},
                      {"t":"Shadowban on Call of Duty, what it means and what to do","u":[],"v":"","r":"S","q":"activision account call of duty"},
                      {"t":"Activision account hacked, get it back","u":[],"v":"","r":"S","q":"activision account hacked"}
                    ]
                  ]
                ]
              },
              {
                n: "EA FC",
                c: 0,
                ex: [],
                p: [
                  [
                    null,
                    [
                      {"t":"Link your EA account to PSN","u":[],"v":"","r":"S","q":"ea account already linked to psn"},
                      {"t":"\"EA account is already linked\" to another PSN","u":[],"v":"","r":"S","q":"ea account already linked to psn"},
                      {"t":"PSN linked to the wrong EA account, FC hub not working","u":[],"v":"","r":"S","q":"como jogar ea fc 26 no ps5"},
                      {"t":"Ultimate Team club gone after linking a different EA account","u":[],"v":"","r":"S","q":"ea account already linked to psn"},
                      {"t":"FC Points bought but not showing","u":[],"v":"","r":"W"},
                      {"t":"Ultimate Team or transfer market ban, how to appeal","u":[],"v":"","r":"O","q":"fc 26 ps5 ultimate team"},
                      {"t":"Transfer market locked after switching consoles","u":[],"v":"","r":"W"},
                      {"t":"EA account hacked, get it back","u":[],"v":"","r":"O","q":"ea account backup codes"}
                    ]
                  ]
                ]
              },
              {
                n: "Roblox",
                c: 0,
                ex: [],
                p: [
                  [
                    null,
                    [
                      {"t":"Sign in to Roblox on PS5","u":[],"v":"","r":"S","q":"how to afk roblox ps5"},
                      {"t":"Can't log in to Roblox on PS5","u":[],"v":"","r":"S","q":"roblox ps5 login"},
                      {"t":"Link a different Roblox account (90-day rule)","u":[],"v":"","r":"O","q":"roblox ps5 unlink account"},
                      {"t":"Roblox gift card can't be used on PS5, use a browser","u":[],"v":"","r":"W"},
                      {"t":"Bought Robux on PS5 but it's not showing","u":[],"v":"","r":"W"},
                      {"t":"Refund Robux bought on PS5 (PlayStation's policy applies)","u":[],"v":"","r":"W"},
                      {"t":"Child account can't buy Robux (spending limits)","u":[],"v":"","r":"W"},
                      {"t":"Roblox not available in your country on PS5","u":[],"v":"","r":"W"}
                    ]
                  ]
                ]
              },
              {
                n: "Minecraft",
                c: 0,
                ex: [],
                p: [
                  [
                    null,
                    [
                      {"t":"Sign in to your Microsoft account in Minecraft on PS5","u":[],"v":"","r":"S","q":"minecraft ps5 can't sign in"},
                      {"t":"\"You have to log into the previous account used\"","u":[],"v":"","r":"W"},
                      {"t":"Unlink your Microsoft account from PlayStation","u":[],"v":"","r":"W"},
                      {"t":"Minecoins or Marketplace items missing","u":[],"v":"","r":"W"},
                      {"t":"Cancel a Realms subscription on PS5","u":[],"v":"","r":"W"},
                      {"t":"Can't join friends: crossplay and account settings","u":[],"v":"","r":"O","q":"minecraft ps5 can't join friends"}
                    ]
                  ]
                ]
              }
            ],
            p: [
              [
                "Sign in",
                [
                  {"t":"Can't sign in to PSN, error NP-102955-2 (wrong email or password)","u":[],"v":"","r":"S","q":"can't sign in minecraft ps5"},
                  {"t":"Error WS-116331-5: account suspended or PSN down, how to tell","u":[],"v":"","r":"S","q":"my psn account got suspended"},
                  {"t":"Forgot PSN password, reset it","u":[],"v":"","r":"S","q":"playstation 4 account lockout/password reset"},
                  {"t":"PSN 2-step verification code not coming","u":[],"v":"","r":"S","q":"how to sign in ps5 without 2 step verification"},
                  {"t":"Lost your phone, sign in with PSN backup codes","u":[],"v":"","r":"S","q":"how to sign in ps5 with qr code"},
                  {"t":"Create a PlayStation Network account on PS5","u":[],"v":"","r":"S","q":"can't sign in playstation network ps5"},
                  {"t":"Remove your PlayStation account from someone else's PS5","u":[],"v":"found in YouTube search","r":"S","q":"how to remove playstation account from another ps5"}
                ]
              ],
              [
                "Security",
                [
                  {"t":"PSN account hacked, how to get it back","u":[],"v":"","r":"S","q":"how to recover psn account after being hacked"},
                  {"t":"\"New sign-in to your account\" email you didn't do","u":[],"v":"","r":"S","q":"how to sign in ps5 new account"},
                  {"t":"Spot fake PlayStation emails and scam messages","u":[],"v":"","r":"S","q":"playstation account change email"},
                  {"t":"Sign out of PSN on all devices","u":[],"v":"","r":"S","q":"how to sign in psn on ps5"}
                ]
              ],
              [
                "Region and country",
                [
                  {"t":"Can you change your PSN region? (No, here's what to do)","u":[],"v":"people search it anyway","r":"S","q":"how to change psn account age"},
                  {"t":"Moved to another country: new PSN account, what happens to your games and wallet","u":[],"v":"","r":"S","q":"buying psn account with games"},
                  {"t":"Make a second account in another region for its games or prices","u":[],"v":"","r":"O","q":"ps5 second account games locked"},
                  {"t":"\"Content not available in your region\" on PS Store","u":[],"v":"","r":"W"}
                ]
              ],
              [
                "Account details and age",
                [
                  {"t":"Change your PSN online ID (and what it costs)","u":[],"v":"","r":"S","q":"how to change psn account age"},
                  {"t":"Change your PSN sign-in email","u":[],"v":"","r":"S","q":"how to change psn account age"},
                  {"t":"Wrong date of birth on your PSN account","u":[],"v":"","r":"S","q":"how to check ps5 account date of birth"},
                  {"t":"Child account turned 18, upgrade it to a full account","u":[],"v":"","r":"W"},
                  {"t":"Delete your PSN account","u":[],"v":"","r":"S","q":"add psn account to ps5"}
                ]
              ],
              [
                "Bans",
                [
                  {"t":"PSN account suspended or banned, how to appeal","u":[],"v":"","r":"S","q":"my psn account got banned"}
                ]
              ],
              [
                "Licenses and two PS5s",
                [
                  {"t":"Game locked with a padlock, restore licenses (CE-11773-6)","u":[],"v":"hot with GTA 6","r":"O","q":"ps5 second account games locked"},
                  {"t":"Turn on Console Sharing and Offline Play","u":[],"v":"","r":"W"},
                  {"t":"Share your games with family on two PS5s","u":[],"v":"","r":"W"},
                  {"t":"Pre-order or add-on error CE-107880-4","u":[],"v":"","r":"W"}
                ]
              ],
              [
                "Privacy and friends",
                [
                  {"t":"Hide your online status (appear offline)","u":[],"v":"","r":"W"},
                  {"t":"Block someone on PS5","u":[],"v":"","r":"O","q":"playstation account blocked"}
                ]
              ],
              [
                "Family and kids",
                [
                  {"t":"Create a child account on PS5","u":[],"v":"","r":"S","q":"create playstation account on phone"},
                  {"t":"Set spending limits and parental controls","u":[],"v":"","r":"W"}
                ]
              ],
              [
                "Support",
                [
                  {"t":"Contact PlayStation support about your account","u":[],"v":"","r":"O","q":"psn can't create an account. contact customer support for assistance"}
                ]
              ]
            ]
          },
          {
            n: "PlayStation Portal",
            c: 0,
            ex: [],
            p: [
              [
                "Sign in",
                [
                  {"t":"Can't sign in to PlayStation Portal","u":[],"v":"","r":"S","q":"how to connect playstation portal"},
                  {"t":"2-step verification code not coming on Portal","u":[],"v":"","r":"O","q":"playstation portal qr code"},
                  {"t":"Forgot your PSN password while setting up Portal","u":[],"v":"","r":"W"},
                  {"t":"Switch to a different PSN account on Portal","u":[],"v":"","r":"S","q":"playstation portal vs nintendo switch"}
                ]
              ],
              [
                "Connecting to your PS5",
                [
                  {"t":"Portal won't connect: PS5 and Portal must use the same account","u":[],"v":"","r":"S","q":"how to connect playstation portal"},
                  {"t":"Turn on Remote Play for your user on PS5","u":[],"v":"","r":"S","q":"how to play ps portal without turning on ps5"},
                  {"t":"PS5 in Rest Mode can't be reached from Portal","u":[],"v":"","r":"S","q":"playstation portal can't connect to server"},
                  {"t":"Portal can't find your PS5 when you're away from home","u":[],"v":"","r":"S","q":"how to use playstation portal away from home"}
                ]
              ],
              [
                "Cloud streaming (PS Plus Premium)",
                [
                  {"t":"Cloud streaming not showing on Portal (needs PS Plus Premium)","u":[],"v":"","r":"S","q":"how to connect ps portal"},
                  {"t":"\"Not available in your country\" for cloud streaming","u":[],"v":"only some countries","r":"S","q":"playstation portal cloud streaming"},
                  {"t":"Child account can't use cloud streaming","u":[],"v":"","r":"S","q":"playstation portal cloud streaming"},
                  {"t":"Game you own won't stream (only some digital PS5 games)","u":[],"v":"","r":"O","q":"ps portal can't start the streaming game"}
                ]
              ],
              [
                "Reset and selling",
                [
                  {"t":"Signed out after resetting Portal, sign back in","u":[],"v":"","r":"O","q":"ps portal can't login to your ps5"},
                  {"t":"Remove your account before selling or gifting Portal","u":[],"v":"","r":"W"}
                ]
              ]
            ]
          },
          {
            n: "Xbox (postponed)",
            dev: ["Gaming"],
            c: 3,
            ex: ["How to Connect Apple, Facebook, Google, Xbox, PlayStation Accounts to Call of Duty Warzone 3 on PC","How to Fix eFootball Not Launching from Xbox App or Microsoft Store on PC","How to Unlink Apple, Facebook, Google, Xbox, PlayStation, Twitch, Steam Account to Warzone PC"],
            apps: [
              {
                n: "Microsoft Account on Xbox",
                c: 0,
                ex: []
              },
              {
                n: "Game Pass",
                c: 0,
                ex: []
              },
              {
                n: "Microsoft Store",
                c: 1,
                ex: ["How to Fix eFootball Not Launching from Xbox App or Microsoft Store on PC"]
              },
              {
                n: "Xbox Cloud Gaming",
                c: 0,
                ex: []
              },
              {
                n: "Call of Duty",
                c: 2,
                ex: ["How to Unlink Apple, Facebook, Google, Xbox, PlayStation, Twitch, Steam Account to Warzone PC","How to Connect Apple, Facebook, Google, Xbox, PlayStation Accounts to Call of Duty Warzone 3 on PC"]
              },
              {
                n: "Fortnite",
                c: 0,
                ex: []
              },
              {
                n: "Minecraft",
                c: 0,
                ex: []
              },
              {
                n: "Roblox",
                c: 0,
                ex: []
              },
              {
                n: "EA FC",
                c: 0,
                ex: []
              }
            ]
          },
          {
            n: "Nintendo Switch",
            dev: ["Gaming"],
            c: 7,
            ex: ["How To Find Your Nintendo Account QR Code (Easy & Fast!","How To Play Fortnite Nintendo Switch Lite","How to Buy a Nintendo Switch Online Membership to Play Games online","How to Change Language on Fortnite from PC | Switch Language in Fortnite"],
            apps: [
              {
                n: "Nintendo Account",
                c: 4,
                ex: ["How to Fix Error Code 2124-0290 on Nintendo Switch | You Can't Use a Nintendo Account","How To Find Your Nintendo Account QR Code (Easy & Fast!","How to Reset Nintendo Account Password on iPhone | Reset Nintendo Switch Password","How to Recover Nintendo Account on iPhone | Forgot Nintendo Login Password"],
                p: [
                  [
                    null,
                    [
                      {"t":"Create a Nintendo Account (and a child account)","u":[],"v":""},
                      {"t":"Forgot Nintendo Account password or sign-in ID","u":[],"v":""},
                      {"t":"Nintendo Account 2-step code not working, lost phone (backup codes)","u":[],"v":""},
                      {"t":"Nintendo Account hacked, unknown purchases","u":[],"v":""},
                      {"t":"Change your Nintendo Account country (US needs a $0 balance)","u":[],"v":""},
                      {"t":"Change your Nintendo Account email","u":[],"v":""},
                      {"t":"Two Nintendo Accounts: can you merge them?","u":[],"v":""},
                      {"t":"Nintendo Account locked or suspended","u":[],"v":""},
                      {"t":"Delete your Nintendo Account","u":[],"v":""}
                    ]
                  ]
                ]
              },
              {
                n: "Nintendo Switch Online",
                c: 1,
                ex: ["How to Buy a Nintendo Switch Online Membership to Play Games online"],
                p: [
                  [
                    null,
                    [
                      {"t":"Cancel Nintendo Switch Online and turn off auto-renew","u":[],"v":""},
                      {"t":"Unknown Nintendo charge on your card","u":[],"v":""},
                      {"t":"Family membership: add members and fix missing benefits","u":[],"v":""},
                      {"t":"Upgrade to the Expansion Pack","u":[],"v":""},
                      {"t":"What happens to cloud saves when Switch Online ends","u":[],"v":""},
                      {"t":"Can't play online even with Switch Online","u":[],"v":""}
                    ]
                  ]
                ]
              },
              {
                n: "Nintendo eShop",
                c: 0,
                ex: [],
                p: [
                  [
                    null,
                    [
                      {"t":"\"Contact your card issuer\" when paying on eShop","u":[],"v":""},
                      {"t":"\"The credit card's issuing country is not compatible with this eShop\"","u":[],"v":""},
                      {"t":"eShop payment error 2813","u":[],"v":""},
                      {"t":"Nintendo eShop card not working or from the wrong region","u":[],"v":""},
                      {"t":"Cancel a pre-order on Nintendo eShop","u":[],"v":""},
                      {"t":"Can you get a refund on Nintendo eShop?","u":[],"v":""},
                      {"t":"Remove a saved card or PayPal from eShop","u":[],"v":""},
                      {"t":"Unauthorized eShop purchase, what to do","u":[],"v":""}
                    ]
                  ]
                ]
              },
              {
                n: "Parental Controls",
                c: 0,
                ex: [],
                p: [
                  [
                    null,
                    [
                      {"t":"Set up Nintendo Switch Parental Controls on your phone","u":[],"v":""},
                      {"t":"Forgot the Parental Controls PIN","u":[],"v":""},
                      {"t":"Child can't buy games or play online (restrictions)","u":[],"v":""}
                    ]
                  ]
                ]
              },
              {
                n: "Fortnite",
                c: 2,
                ex: ["How To Play Fortnite Nintendo Switch Lite","How to Change Language on Fortnite from PC | Switch Language in Fortnite"],
                p: [
                  [
                    null,
                    [
                      {"t":"Link your Switch to your Epic account for Fortnite","u":[],"v":""},
                      {"t":"\"This Nintendo account is linked to another Epic account\"","u":[],"v":""},
                      {"t":"Fortnite progress or V-Bucks missing on Switch","u":[],"v":""},
                      {"t":"Refund a Fortnite purchase made on Switch","u":[],"v":""}
                    ]
                  ]
                ]
              },
              {
                n: "Minecraft",
                c: 0,
                ex: [],
                p: [
                  [
                    null,
                    [
                      {"t":"Sign in to your Microsoft account in Minecraft on Switch","u":[],"v":""},
                      {"t":"\"You have to log into the previous account used\" on Switch","u":[],"v":""},
                      {"t":"Minecoins or Marketplace items missing on Switch","u":[],"v":""}
                    ]
                  ]
                ]
              },
              {
                n: "Pokémon HOME",
                c: 0,
                ex: [],
                p: [
                  [
                    null,
                    [
                      {"t":"Cancel a Pokémon HOME Premium plan","u":[],"v":""},
                      {"t":"Pokémon HOME not connecting to your Nintendo Account","u":[],"v":""},
                      {"t":"Pokémon HOME data lost after changing Nintendo Account","u":[],"v":""}
                    ]
                  ]
                ]
              }
            ],
            p: [
              [
                "Link and consoles",
                [
                  {"t":"Link your Nintendo Account to your Switch user","u":[],"v":""},
                  {"t":"\"The Nintendo Account used to purchase this software has been unlinked\"","u":[],"v":""},
                  {"t":"Virtual game cards on Switch 2: load and move games between your two consoles","u":[],"v":""},
                  {"t":"Lend a game to family with virtual game cards","u":[],"v":""},
                  {"t":"Move your account and games to a new Switch 2","u":[],"v":""},
                  {"t":"Remove your Nintendo Account before selling your Switch","u":[],"v":""}
                ]
              ],
              [
                "Bans and errors",
                [
                  {"t":"Switch 2 banned from going online, error 2124-4508","u":[],"v":""},
                  {"t":"Error 2124 when signing in to your Nintendo Account","u":[],"v":""}
                ]
              ]
            ]
          },
          {
            n: "Meta Quest",
            dev: ["Gaming"],
            c: 0,
            ex: [],
            apps: [
              {
                n: "Meta Account on Quest",
                c: 0,
                ex: [],
                p: [
                  [
                    null,
                    [
                      {"t":"Can't set up a Meta Horizon profile","u":[],"v":""},
                      {"t":"Recover a Meta Horizon profile you can't log in to","u":[],"v":""},
                      {"t":"Meta account hacked, get it back","u":[],"v":""},
                      {"t":"Quest account suspended or restricted, how to appeal","u":[],"v":""},
                      {"t":"Set up a parent-managed account for a 10 to 12 year old","u":[],"v":""},
                      {"t":"Delete your Meta account or Horizon profile","u":[],"v":""}
                    ]
                  ]
                ]
              },
              {
                n: "Meta Horizon Store",
                c: 0,
                ex: [],
                p: [
                  [
                    null,
                    [
                      {"t":"Refund a Quest game (14 days, under 2 hours of play)","u":[],"v":""},
                      {"t":"Refund a game you gave as a gift","u":[],"v":""},
                      {"t":"Card declined on the Meta Horizon Store","u":[],"v":""},
                      {"t":"Bought a game but it's not in your library","u":[],"v":""},
                      {"t":"Meta gift card or credits not working","u":[],"v":""}
                    ]
                  ]
                ]
              },
              {
                n: "Horizon+",
                c: 0,
                ex: [],
                p: [
                  [
                    null,
                    [
                      {"t":"Cancel Horizon+ and turn off auto-renew","u":[],"v":""},
                      {"t":"Charged for Horizon+ after the free trial","u":[],"v":""},
                      {"t":"Horizon+ games locked after cancelling","u":[],"v":""}
                    ]
                  ]
                ]
              },
              {
                n: "Beat Saber",
                c: 0,
                ex: [],
                p: [
                  [
                    null,
                    [
                      {"t":"Beat Saber DLC bought but not showing","u":[],"v":""}
                    ]
                  ]
                ]
              },
              {
                n: "Gorilla Tag",
                c: 0,
                ex: [],
                p: [
                  [
                    null,
                    [
                      {"t":"Banned in Gorilla Tag, how long and how to appeal","u":[],"v":""},
                      {"t":"Gorilla Tag Shiny Rocks bought but missing","u":[],"v":""}
                    ]
                  ]
                ]
              }
            ],
            p: [
              [
                "Sign in",
                [
                  {"t":"Log in to your Quest with a Meta account","u":[],"v":""},
                  {"t":"Logged out of your Quest and can't log back in","u":[],"v":""},
                  {"t":"Stuck in a 2-step verification loop on Quest","u":[],"v":""},
                  {"t":"Stuck moving from an Oculus or Facebook login to a Meta account","u":[],"v":""},
                  {"t":"meta.com says your email is wrong or doesn't know your Quest","u":[],"v":""}
                ]
              ],
              [
                "Phone app and sharing",
                [
                  {"t":"Pair your Quest with the Meta Horizon app","u":[],"v":""},
                  {"t":"Add a second account to your Quest and share games","u":[],"v":""},
                  {"t":"Remove your account and reset Quest before selling","u":[],"v":""}
                ]
              ]
            ]
          }
        ]
      }
    ]
  },
  {
    d: "Trending",
    note: "Updated 5 Dec 2026. Only hot trends that fit Tech Analytics 360 (account and app problems). Dead trends get removed.",
    folders: [
      {
        f: "Trending now",
        ph: 1,
        dev: ["iPhone","Android","Computer","Gaming"],
        items: [
          {
            n: "GTA 6 on PS5 and Xbox",
            ic: "game",
            c: 20,
            ex: ["How to Turn On Accessible Combat (Easy Mode) in GTA 6","How to Adjust the Difficulty Settings on GTA 6 for Beginners","GTA 6 How to Enable and Disable Subtitles","The Best Settings in GTA 6 in PS5"],
            p: [
              [
                "Account and license (our lane)",
                [
                  {"t":"GTA 6 locked with a padlock on PS5, restore the license","u":[],"v":"hot since the 19 Nov launch"},
                  {"t":"Can't sign in to PlayStation Network (launch outage)","u":[],"v":"about 10K US reports at peak"},
                  {"t":"\"Your profile does not have permission to access GTA Online\"","u":[],"v":""},
                  {"t":"Play GTA 6 on two PS5s with Console Sharing and Offline Play","u":[],"v":""},
                  {"t":"Check which account bought GTA 6 before buying again","u":[],"v":""},
                  {"t":"GTA 6 stuck on the first loading screen","u":[],"v":""},
                  {"t":"Suspended on Xbox or PSN after a GTA 6 clip auto-uploaded: turn off auto-upload and appeal","u":[],"v":"2 to 30 day suspensions reported, new"}
                ]
              ]
            ],
            heat: 5,
            since: "19 Nov",
            why: "Biggest launch of the year. PSN went down at launch and many PS5 owners see a padlock on the game.",
            today: true,
            dev: "PS5 and Xbox"
          },
          {
            n: "Spotify Wrapped 2026",
            ic: "music",
            heat: 5,
            since: "2 Dec",
            today: true,
            dev: "iPhone and Android",
            why: "Out since 2 December. Every year millions search why their Wrapped isn't showing.",
            c: 0,
            ex: [],
            p: [
              [
                null,
                [
                  {"t":"Spotify Wrapped 2026 not showing","u":[],"v":"out 2 Dec"},
                  {"t":"Wrapped says not enough listening data","u":[],"v":""},
                  {"t":"Update the Spotify app so Wrapped appears","u":[],"v":""},
                  {"t":"Wrapped missing on a Family or Duo plan account","u":[],"v":""},
                  {"t":"Share your Wrapped to Instagram Stories not working","u":[],"v":""}
                ]
              ]
            ]
          },
          {
            n: "YouTube Recap and Apple Music Replay",
            ic: "music",
            heat: 5,
            since: "30 Nov and 1 Dec",
            today: true,
            dev: "iPhone and Android",
            why: "Both year-in-review features just dropped. Same search spike as Spotify Wrapped, much less competition.",
            c: 0,
            ex: [],
            p: [
              [
                null,
                [
                  {"t":"YouTube Recap 2026 not showing","u":[],"v":"out 1 Dec"},
                  {"t":"Where to find YouTube Recap (youtube.com/recap)","u":[],"v":""},
                  {"t":"Apple Music Replay '26 not showing","u":[],"v":"out 30 Nov"},
                  {"t":"Replay says not enough listening history","u":[],"v":""},
                  {"t":"Turn on listening history so Replay works next year","u":[],"v":""}
                ]
              ]
            ]
          },
          {
            n: "New phone for the holidays",
            ic: "gift",
            heat: 4,
            since: "Late Nov to Jan",
            dev: "iPhone and Android",
            why: "My pick: the holiday season. New phone owners need to move WhatsApp and sign in to every account.",
            c: 14,
            ex: ["How to transfer data from your old Android phone to your new one","How to Remove Data's That are No Longer Needed in Mobile Legends","How to Solve Apple Watch Unable to Pair with New iPhone!","Messages Didn’t Transfer to New iPhone? Here’s the Quick Fix!"],
            p: [
              [
                null,
                [
                  {"t":"Move WhatsApp chats to your new iPhone","u":[],"v":"seasonal, my pick"},
                  {"t":"Sign in to your Apple Account on a new iPhone, code goes to the old phone","u":[],"v":""},
                  {"t":"Google Authenticator codes on a new phone","u":[],"v":""},
                  {"t":"Bank app asks to verify the new device","u":[],"v":""}
                ]
              ]
            ]
          },
          {
            n: "iOS 27 update",
            ic: "phone",
            c: 5,
            ex: ["How to Fix iPhone That Turns Off Automatically after iOS 27 update","How to Fix iPhone Hanging or Freezing Problem After iOS 27 Update","iPhone Green Screen Fix After iOS 27 Update (Works 100%)","FIX iPhone ‘No Service’ Problem After iOS 27 Update"],
            p: [
              [
                null,
                [
                  {"t":"Asked to sign in to Apple Account again after updating","u":[],"v":"my pick, check search"},
                  {"t":"iMessage or FaceTime waiting for activation after the update","u":[],"v":"my pick, check search"},
                  {"t":"Apps crashing or not opening after iOS 27","u":[],"v":"my pick, check search"},
                  {"t":"iCloud or Mail stopped syncing after the update","u":[],"v":"my pick, check search"}
                ]
              ]
            ],
            heat: 3,
            since: "Sep, still rolling",
            why: "Each iOS 27.x point update brings new sign-in and sync complaints.",
            dev: "iPhone"
          },
          {
            n: "Gift card season",
            ic: "card",
            heat: 3,
            since: "Dec to Jan",
            dev: "iPhone and Consoles",
            why: "My pick: Christmas gift cards. People get stuck redeeming them.",
            c: 5,
            ex: ["How to Redeem Robux on Roblox on Android | REDEEM ROBLOX GIFT CARD on ANDROID","What I Learned from Trying to Use a PlayStation Gift Card on Amazon","How to Redeem Gift Card or Codes In The App Store | Apply Promo Codes And Redeem Gift Cards on iOS","Fix Redeem iTunes gift card not working on App Store | Apple Gift Card Not Working"],
            p: [
              [
                null,
                [
                  {"t":"Apple gift card not working or \"already redeemed\"","u":[],"v":"seasonal, my pick"},
                  {"t":"PlayStation gift card code not working","u":[],"v":""},
                  {"t":"Steam gift card not adding to your wallet","u":[],"v":""},
                  {"t":"Gift card for the wrong country","u":[],"v":""}
                ]
              ]
            ]
          },
          {
            n: "Facebook and Instagram accounts disabled",
            ic: "lock",
            heat: 3,
            since: "Ban waves all through 2026",
            dev: "iPhone and Android",
            why: "Meta keeps disabling accounts by mistake in waves. People search for the appeal steps every time.",
            c: 1,
            ex: ["How to Fix a Suspended Instagram Account on iPhone | Restore Suspended Instagram Account"],
            p: [
              [
                null,
                [
                  {"t":"Facebook account disabled, how to appeal","u":[],"v":""},
                  {"t":"Instagram account suspended by mistake, get it back","u":[],"v":""},
                  {"t":"Appeal rejected, what to do next","u":[],"v":""},
                  {"t":"Does Meta Verified help get a banned account back","u":[],"v":""}
                ]
              ]
            ]
          },
          {
            n: "Roblox age check for chat",
            ic: "face",
            heat: 3,
            since: "Jan 2026, still going",
            dev: "iPhone and Android",
            why: "Roblox needs a face age check to use chat. Many players get the wrong age and lose chat.",
            c: 10,
            ex: ["FIX Unable to Verify Roblox Account on iPhone | Fix Roblox Login & Verification","How To Fix Roblox Chat Option Not Showing/Missing | Full Guide","Fix Chat Setting in Roblox Mobile – Fix Can’t Chat on Roblox – iPhone & Android","How to turn off chat in Roblox | Disable Roblox Chat Tutorial"],
            p: [
              [
                null,
                [
                  {"t":"Roblox age check gave the wrong age, fix it","u":[],"v":""},
                  {"t":"Roblox chat not working after the age check","u":[],"v":""},
                  {"t":"Verify age on Roblox with ID instead of face scan","u":[],"v":""},
                  {"t":"Parents: manage a child's Roblox age and chat settings","u":[],"v":""}
                ]
              ]
            ]
          },
          {
            n: "Apple services outage (17 Nov)",
            ic: "cloud",
            c: 0,
            ex: [],
            p: [
              [
                null,
                [
                  {"t":"Is it Apple or my iPhone? Check Apple System Status","u":[],"v":"App Store, Apple Music, iCloud and Apple Pay went down"},
                  {"t":"App Store or Apple Music not loading during an outage","u":[],"v":""},
                  {"t":"Apple Pay not working, what to use meanwhile","u":[],"v":""}
                ]
              ]
            ],
            heat: 2,
            since: "17 Nov",
            why: "App Store, Apple Music, iCloud and Apple Pay went down. Fading, but \"is Apple down\" videos keep working for the next outage.",
            dev: "iPhone"
          },
          {
            n: "Chase and Zelle outage (16 Nov)",
            ic: "bank",
            c: 0,
            ex: [],
            p: [
              [
                null,
                [
                  {"t":"Can't log in to the Chase app","u":[],"v":"thousands of reports"},
                  {"t":"Zelle payment pending or not going through","u":[],"v":""},
                  {"t":"Check if your bank app is down before resetting your password","u":[],"v":""}
                ]
              ]
            ],
            heat: 2,
            since: "16 Nov",
            why: "Thousands couldn't log in. Money topics pay the best ad rates.",
            dev: "iPhone and Android"
          }
        ]
      }
    ]
  }
];

export default topics;
