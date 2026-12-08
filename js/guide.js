/* =========================================================
   Guide tab — a complete, searchable tutorial with a live
   setup checklist and "Show me" spotlights into the app.
   ========================================================= */
(function (global) {
  'use strict';
  const esc = (s) => U.esc(s);
  const Guide = {};

  /* ---------- tiny building blocks for illustrations ---------- */
  const k = (t) => `<kbd>${t}</kbd>`;
  const b = (t, cls = '') => `<span class="g-btn ${cls}">${t}</span>`;
  const chip = (t, c) => `<span class="g-chip" style="--c:${c}">${t}</span>`;
  const badge = (t, cls) => `<span class="badge ${cls}">${t}</span>`;
  const go = (view, spot, label = 'Show me') => `<button type="button" class="g-go" data-go="${view}"${spot ? ` data-spot="${spot}"` : ''}>${label} <span aria-hidden="true">→</span></button>`;

  /* ---------- content ---------- */
  const CH = [
    {
      id: 'start', icon: '🚀', color: '#2a7a70', title: 'Getting started',
      lead: 'Five minutes to a safe, ready-to-use shop. Everything is locked with your app password, and cloud sync keeps your phone, computer and family in step — turn it on so the same items, sales and photos are on every device.',
      blocks: [
        { t: 'steps', h: 'Your first visit', items: [
          ['Create your app password', 'The first screen asks for a password and to type it again. It locks <b>everything</b> — items, photos, sales and settings are encrypted with it. Pick something you will remember; nobody (not even the developer) can read your data without it.'],
          ['Add a password hint', `Settings → Security → <b>Password hint</b>. It shows on the lock screen after a wrong try. Write a reminder, never the password itself. ${go('settings', '#setHint')}`],
          ['Set up reset questions', `Settings → 🔒 Security → <b>Set up reset questions</b>. If you ever forget the password, answering them lets you choose a new one without losing data. ${go('settings', '#btnRecNew')}`],
          ['Bring in your inventory', 'Import the spreadsheet, a backup or another program’s data — see <a href="#g-import">Bringing in your inventory</a>.'],
          ['Turn on cloud sync (recommended)', `Settings → Data &amp; backups → <b>Cloud sync</b>. Sign in once on each phone and computer — each person with their own cloud e-mail, everyone with the same app password — and every change shows up everywhere within seconds. Your data is encrypted with your app password <b>before</b> it leaves the device, so it stays private in the cloud. It also means a lost or broken phone doesn’t lose the shop. ${go('settings', '#cloudCard', 'Set up sync')}`],
          ['Make a first backup', `Click ${b('⬇ Backup')} at the top. Keep the file somewhere safe (a USB stick, Google Drive, e-mail to yourself). ${go('dashboard', '#btnExportJson')}`]
        ] },
        { t: 'grid', h: 'Locking and unlocking', items: [
          ['🔒', 'Lock now', 'The padlock in the top bar locks the app instantly — handy on a shared computer.'],
          ['👆', 'Open without typing', `Settings → 🔒 Security → <b>Opening the app on this device</b>. Each phone and computer picks one: <b>🔑 Password every time</b>, <b>👆 Fingerprint or face</b> (the phone’s fingerprint, face or screen-lock PIN, or Windows Hello on a PC — your password still works if it fails), or <b>🔓 Stay open</b> (straight to the Dashboard, no auto-lock; the 🔒 button still locks it until you next start the app). ${go('settings', '#openModes')}`],
          ['🔑', 'Change password', `Settings → 🔒 Security → <b>Change password</b>. All your data is re-locked with the new one, and fingerprint/face or Stay open keep working on this device. With cloud sync on, your other devices ask for the new password once. ${go('settings', '#btnChangePass')}`],
          ['⏱️', 'Auto-lock', 'Settings → 🔒 Security → <b>Auto-lock after inactivity</b>. 0 means never. It’s off on devices set to Stay open.'],
          ['💡', 'Forgot it?', 'On the lock screen, click <b>Forgot password?</b> and answer your reset questions — or, once the Gmail script is set up, tap <b>✉️ Email me a reset code</b>. Your hint appears after a wrong try.'],
          ['☁️', 'Keep every device in step', 'With cloud sync on, Chrome, Safari and every phone share the same shop automatically. Without it, each browser keeps its own separate copy.'],
          ['👯', 'Working at the same time', 'You and Andy can both use the app at once. If you each change something different on the same item — say you fix the color while she changes the price — both changes are kept. If you both change the very same field, the most recent change wins. Changes from the other device appear without interrupting what you’re typing, and your own Undo keeps working.'],
        ] },
        { t: 'steps', h: 'Install it like a phone app', items: [
          ['iPhone / iPad', 'Open the site in <b>Safari</b> → tap the Share button → <b>Add to Home Screen</b>.'],
          ['Android', 'Open it in <b>Chrome</b> → ⋮ menu → <b>Install app</b> (or <b>Add to Home screen</b>).'],
          ['Computer', 'In Chrome or Edge, click the install icon at the right end of the address bar.'],
          ['Offline', 'Once installed, it opens without internet. Changes sync when you’re back online (if cloud sync is on).']
        ] },
        { t: 'note', kind: 'tip', html: 'The app saves every change instantly — there is no Save button for the tables. The top bar shows <b>All changes saved</b> when it’s done.' }
      ]
    },
    {
      id: 'tour', icon: '🧭', color: '#3f7fb5', title: 'A tour of the screen',
      lead: 'Everything starts from the top bar and the tabs under it.',
      blocks: [
        { t: 'mock' },
        { t: 'grid', h: 'The top bar', items: [
          ['🖼️', 'Logo slot', 'Click it to upload your logo (PNG works best). It appears on reports, labels, slips and cards.'],
          ['✍️', 'Name & tagline', 'Your business name and tagline. Change them in Settings → Business, or hide them if the logo already says it.'],
          ['💾', 'Save status', '<i>Saving…</i> then <i>All changes saved</i>.'],
          ['🌙', 'Light / dark', 'Switches the look. Settings → Business → Appearance has <b>Auto</b> (follow your device).'],
          ['⬇', 'Backup', 'Downloads a full JSON backup (optionally encrypted).'],
          ['⬆', 'Restore', 'Loads a backup — replace everything, or merge it in.'],
          ['📊', 'Excel Report', 'A formatted workbook with sales, costs, taxes and the whole inventory.'],
          ['☁', 'Sync pill', 'Shows cloud sync status: Off, Connecting…, Syncing…, Up to date, Offline. Click it to open sync settings.'],
          ['⌖', 'Scan', 'Opens the camera to read a QR label or barcode and jump to that item.'],
          ['🔎', 'Search everything', 'Find any item, sale, expense, setting or Guide topic — or run a command like “new haul” or “backup”. Shortcut: Ctrl+K (⌘K on a Mac).'],
          ['🔒', 'Lock', 'Locks the app right away.'],
          ['↶', 'Undo / Redo', 'Always in the bottom-left corner, on every tab. It names the change it will undo; the little number shows how many steps you can go back.']
        ] },
        { t: 'grid', h: 'The tabs', items: [
          ['📈', 'Dashboard', 'How the business is doing at a glance.'],
          ['👗', 'Inventory', 'Every item you own or sold — the heart of the app.'],
          ['✅', 'Action Center', 'Today’s to-do list: delists, price drops, relists, decisions, taxes, backups.'],
          ['💰', 'Orders & Sales', 'Every sale with fees, profit and margin.'],
          ['🏪', 'Platforms', 'Fees for each site you sell on, plus a fee calculator.'],
          ['🧾', 'Expenses', 'Business costs and the mileage log.'],
          ['📑', 'Reports', 'Profit & loss, taxes, assets, Excel and PDF reports.'],
          ['⚙️', 'Settings', 'Your business, security, lists, taxes, plans, labels, sync and data tools.']
        ] }
      ]
    },
    {
      id: 'voice', icon: '🎤', color: '#d93a2f', title: 'Voice typing & read aloud',
      lead: 'Speak instead of typing, and have the app read any box out loud. Handy when your hands are full of clothes — or your eyes are on a garment tag.',
      blocks: [
        { t: 'steps', h: 'How to use it', items: [
          ['Tap into any text box', 'A round 🎤 microphone appears at the right edge of the box — in the item editor, haul rows, offers, notes, the cross-list helper, everywhere. The Inventory search, the Guide search and Search everything (Ctrl+K) have their own 🎤 built in.'],
          ['Tap the microphone and speak', 'It turns red and a bubble shows what it hears. Stop talking and it finishes by itself — or tap the microphone again to stop.'],
          ['Keep going', 'Tap again to add more: new words are added after what’s already in the box, so you can dictate a description sentence by sentence.'],
          ['The first time', 'Your phone asks to use the microphone — tap <b>Allow</b>.']
        ] },
        { t: 'grid', h: 'Smart about money', items: [
          ['💲', 'Prices', 'In price boxes, say “twenty five dollars”, “25”, “4 dollars 50” or “4.50” — only the number goes in.'],
          ['🔎', 'Searches', 'Say a name, brand, SKU or bin (“bin A1”), or a command like “new haul” in Search everything.'],
          ['✍️', 'Descriptions', 'The first word is capitalized for you. Edit anything by tapping into the text as usual.'],
          ['🙈', 'Turn it off', `Settings → Business → <b>Voice typing buttons on this device</b>. It’s per device — your setting doesn’t change the other person’s. ${go('settings', '#setVoice')}`]
        ] },
        { t: 'cards', items: [
          ['🤖', 'Android (Chrome)', 'Works in Chrome and in the installed Thriftaholics app. Speech is turned into text by Google’s speech service, so you need an internet connection. <b>Samsung phones:</b> set <b>Google</b> as the voice input service first (see the questions at the end of this guide).', ''],
          ['🍎', 'iPhone (Safari)', 'Works when the app is open in <b>Safari</b>; needs <b>Siri &amp; Dictation</b> turned on (Settings → Siri). Apple doesn’t yet allow this microphone inside apps added to the Home Screen, so there the app hides its 🎤 — use the keyboard’s 🎤 instead (below).', '']
        ] },
        { t: 'steps', h: 'Always works: the keyboard microphone', items: [
          ['iPhone', 'Tap any box, then the 🎤 key at the bottom-right of the keyboard. If it’s missing: Settings → General → Keyboard → <b>Enable Dictation</b>. Say “period”, “comma” or “new line” for punctuation.'],
          ['Android', 'Tap any box, then the 🎤 at the top-right of Gboard. Say “period” or “comma” for punctuation.'],
          ['Anywhere', 'The keyboard microphone works in every box of the app, on any phone, even when the app’s own 🎤 isn’t available.']
        ] },
        { t: 'note', kind: 'tip', html: 'Speak clearly and a little slower than normal for brand names; if a word comes out wrong, tap into the box and fix just that word.' },
        { t: 'steps', h: '🔊 Read aloud — press and hold a box or an item', items: [
          ['Press and hold', 'Touch any box — a name, description, price, date, dropdown — or a whole item card, and keep your finger on it for about half a second. The box glows gold (Android phones also give a little buzz).'],
          ['Let go to listen', 'The app reads the box’s label and what’s in it, like “Selling Price: $28.00” or “Date Posted: Friday, November 1, 2024”. Empty boxes say “… is empty”.'],
          ['Stop any time', 'Tap <b>■ Stop</b> on the green bubble, or press and hold another box to hear that one instead.'],
          ['Whole items, too', 'Hold an inventory <b>card</b>, a table <b>row</b>, a <b>gallery</b> photo, a sale in Orders, an Action Center item or the item details window, and it reads the whole item: name, status and price (or what it sold for, where and the profit), how old it is, where it’s listed, cost, SKU, brand, size, color, condition, category and bin. Expenses and mileage rows read their details too.'],
          ['A quick tap still works normally', 'Only a press-and-hold reads — a normal tap still opens a card, edits a cell or opens an item.'],
          ['On a computer', 'Click and hold the mouse on a box or a row, then let go.']
        ] },
        { t: 'grid', h: 'Read-aloud settings', items: [
          ['🔊', 'On or off', `Settings → Business → <b>Read aloud</b>. Per device, like voice typing. ${go('settings', '#setTts')}`],
          ['🐢', 'Reading speed', 'Slower, Normal or Faster — then <b>▶ Try it</b>.'],
          ['📱', 'Both phones', 'Uses the phone’s own reading voice — works on Android and iPhone, including the Home Screen app, and usually works without internet.'],
          ['🔈', 'No sound?', 'Turn up the volume. On iPhone, also flip the silent switch (or Action button) off — silent mode mutes reading.']
        ] }
      ]
    },
    {
      id: 'import', icon: '📥', color: '#6b6fa8', title: 'Bringing in your inventory',
      lead: 'Start from your spreadsheet, a backup, or another program — the app keeps a safety snapshot before every import.',
      blocks: [
        { t: 'cards', items: [
          ['📗', 'From the Excel spreadsheet', `Inventory → ${b('Import Excel')} → choose <b>Inventory.xlsx</b>. Rows are read straight from the original layout (Item Name, Category, SKU, prices, status, platform, dates, total after fees). Choose <b>Add new only</b> or <b>Replace inventory</b>.`, go('inventory', '#btnImportXlsx')],
          ['🗂️', 'From another program', `Inventory → ${b('Import JSON')}, or Settings → <b>Import from another program</b>. The app finds the records anywhere in the file, matches the old field names, reads money like “$1,234.50” and any date style, and imports photos. You review the mapping and a preview with totals <b>before</b> anything is saved. Re-importing updates matches instead of duplicating.`, go('inventory', '#btnImportOther')],
          ['💾', 'From a backup', `${b('⬆ Restore')} at the top. <b>Replace all</b> makes this browser an exact copy of the backup; <b>Merge</b> adds and updates records without removing any.`, go('dashboard', '#btnImportJson')],
          ['✍️', 'By hand', `Inventory → ${b('+ Add item', 'pri')}. Only the name is required — fill in the rest as you go.`, go('inventory', '#btnAddItem')]
        ] },
        { t: 'note', kind: 'good', html: 'Every import or restore saves a <b>safety snapshot</b> first (Settings → Safety snapshots). If something looks wrong, restore the snapshot and you’re back where you were.' }
      ]
    },
    {
      id: 'hauls', icon: '🛍️', color: '#c9952e', title: 'Hauls & storage bins',
      lead: 'Record each sourcing trip in one go, see when it pays for itself — and always know which bin an item lives in.',
      blocks: [
        { t: 'steps', h: 'Log a haul when you get home', items: [
          ['Open Hauls', `Inventory → <b>🛍️ Hauls</b> → <b>+ New haul</b>. ${go('inventory', '#btnHauls')}`],
          ['Where and how much', 'Store, date and the <b>receipt total</b>. Add the miles you drove and a mileage trip is logged for you (round trip by default).'],
          ['Type the items', 'One row each: name, category, size and list price — press Enter for the next row. Already added some items? Tick them under <i>Add items already in your inventory</i>.'],
          ['Spread the cost', '<b>By list price</b> (a $40 jacket carries more of the cost than a $10 tee), <b>evenly</b>, or <b>by weight</b> — perfect for bins sold by the pound. The preview shows each item’s cost before you save.'],
          ['Done', 'New items get the next SKUs, the store as their source, the date as their purchase date, and their share of the cost.']
        ] },
        { t: 'grid', h: 'Every haul shows', items: [
          ['💵', 'Paid vs earned', 'What you paid, what the sold items brought in after fees, shipping and refunds, and the profit so far.'],
          ['📊', 'Payback bar', 'Fills as items sell. When it’s full, the haul has paid for itself — and you earn the <b>Haul hero</b> milestone.'],
          ['🧾', 'Item list', 'Every item with its status, cost share, price and profit. Click one to open it.'],
          ['✏️', 'Edit any time', 'Add forgotten items, change the total or the split — costs are recalculated.']
        ] },
        { t: 'steps', h: 'Storage bins', items: [
          ['Give items a home', 'Fill in <b>Storage location</b> (Bin 4, Shelf B, Tote 12) in the item editor — or select many and use <b>Set location…</b>.'],
          ['See every bin', `Inventory → <b>📦 Bins</b> lists each bin with how many items are in it and their value. Click a bin to show just those items; <b>Rename</b> updates every item at once. ${go('inventory', '#btnBins')}`],
          ['Print bin labels', 'Tick bins → <b>Print bin labels</b>. Each big label has the bin name and a QR code — scan it with your phone to list what’s inside.'],
          ['When it sells', 'The app reminds you: “📦 Pull it from Bin 4”. Returned items remind you where they go back.']
        ] }
      ]
    },
    {
      id: 'inventory', icon: '👗', color: '#c9952e', title: 'Working with inventory',
      lead: 'A spreadsheet-like grid that edits in place, with photos, colors, filters, three views and bulk actions.',
      blocks: [
        { t: 'steps', h: 'Editing like a spreadsheet', items: [
          ['Click any cell to edit it', `${k('Tab')} moves to the next cell, ${k('Enter')} saves, ${k('Esc')} cancels.`],
          ['Undo anything', `The <b>Undo</b> button in the bottom-left corner is always there — it shows what it will undo, like “edit price”. <b>Redo</b> next to it puts it back. Keyboard: ${k('Ctrl')} + ${k('Z')} to undo, ${k('Ctrl')} + ${k('Shift')} + ${k('Z')} (or ${k('Ctrl')} + ${k('Y')}) to redo — use ${k('⌘')} on a Mac.`],
          ['Edit every field at once', 'The ✎ button on a row opens the full editor: brand, size, color, condition, material, measurements, weight, location, source, purchase date, lowest acceptable price, listings and notes.'],
          ['Active items first', 'Items you still have always come first, in SKU order. Sold and donated items follow below a gold line, newest sale first. Clicking a column header sorts within each group.'],
          ['Totals row', 'The bottom row adds up the items that match your search and filters. <b>Inventory Estimate</b> is the selling price of items still in stock (sold items never count). Hiding sold items doesn’t change any total.'],
          ['🔢 Group by SKU', 'Click <b>🔢 Group by SKU</b> to see each SKU together: every item with SKU 1 (the ones you still have first, then the sold ones), then SKU 2, and so on. Items without a SKU come last. Click again to go back to all active items first. Works together with 🙈 Hide sold.'],
          ['🙈 Hide sold', 'The <b>🙈 Hide sold</b> button hides sold and donated items so you see only your active inventory. Click <b>👁 Show sold</b> to bring them back. Each phone or computer remembers its own choice.'],
          ['Sort', 'Click a column header. <b>Shift</b> + click adds a second sort column.'],
          ['Get a price suggestion', 'In the item editor, fill in the brand and/or category: <b>💡 Suggested price</b> appears, based on what similar items <b>you</b> sold (same brand and category, then brand, then category and size, then category). It shows the price range, how fast they usually sold and the sell-through rate. <b>Use $X</b> fills it in. It needs at least 3 similar sales; it also appears in each unsold item’s details.']
        ] },
        { t: 'colors' },
        { t: 'grid', h: 'Finding things', items: [
          ['🔎', 'Search', `Searches every text field — name, SKU, brand, notes, listings. ${go('inventory', '#invSearch', 'Try it')}`],
          ['#️⃣', 'Search by SKU', 'Type a SKU number (<b>1</b>, or <b>#1</b> / <b>sku 1</b>) to see exactly that SKU — the items in stock and sold under it. <b>1*</b> shows every SKU starting with 1. To search a number as text instead (a size, a price), put it in quotes: <b>"1"</b>. Works the same in Orders and in Search everything (Ctrl+K).'],
          ['🏷️', 'SKU on gallery cards', 'In Gallery view, each card shows its SKU in a dark pill on the top right of the photo.'],
          ['🎚️', 'Filters', 'Status, category, platform and age (Fresh, Aging, Stale, Sold). <b>Clear</b> resets them.'],
          ['🧱', 'Columns', `Show or hide columns. Rarely used ones start hidden. ${go('inventory', '#btnColumns')}`],
          ['📷', 'Scan', 'Point the camera at a printed label to jump straight to that item.']
        ] },
        { t: 'views' },
        { t: 'grid', h: 'Photos', items: [
          ['🖱️', 'Add', 'Drag one or more pictures onto any row, card or gallery tile, onto the item details window, the photo viewer or the item editor — or click the photo placeholder. On a phone, “Take photo” opens the camera.'],
          ['📥', 'Photos from links', 'A restore file can include links to pictures (for example the photos from your Poshmark and Depop listings). After a <b>Merge</b>, the app downloads them in the background with a progress bar at the bottom — keep the tab open; you can keep working. Photos an item already has are skipped, so if it’s stopped or a few fail, just import the same file again to finish. Pictures from sites that block downloads (like Poshmark) come through the free wsrv.nl image relay.'],
          ['🏪', 'My shops', 'On the <b>Platforms</b> tab, tap <b>Edit</b> on a site and fill in <b>My shop on this site</b> (your shop link and username). Then: item details show a <b>My shops</b> panel — which of your shops the item is on, with <b>🔍 Find in my shop</b> for the ones without a saved link (it searches your Poshmark and eBay shop for the item; for other sites it opens your shop); the Dashboard gets one-tap <b>Open my shop</b> buttons; and packing slips, thank-you cards and invoices add a “Shop with me” line, with the site the buyer used first.'],
          ['🎞️', 'Animated logo', 'Upload an animated <b>GIF</b> (Settings → Upload logo, or click the logo in the top bar) and it plays in the top bar on every device. Keep it under 400&nbsp;KB. Your <b>PNG</b> logo is still used on labels, packing slips, invoices and reports — printers can’t animate. <b>Stop animation</b> in Settings switches back to the still logo; phones set to “Reduce motion” show the still logo too.'],
          ['⇅', 'Arrange platforms', 'On the Platforms tab, press <b>⇅ Arrange</b>. Drag a site by its ⠿ handle (or use ↑ ↓), or tap <b>My shops first</b>, <b>Most sales</b> or <b>A–Z</b>, then <b>Save order</b>. That order is used on the Platforms tab, in Cross-list and in the platform menus.'],
          ['🔑', 'Sign in & Cross-list sites', 'Each site on the Platforms tab has a <b>🔑 Sign in</b> button (also on the Dashboard’s My shops card and in Cross-list) that opens that site’s sign-in page, and a place to note which email you use there. Passwords aren’t kept in the app — stay signed in in each site’s app, and let your phone or browser remember passwords (iPhone Passwords / Google Password Manager). To choose which sites Cross-list offers, tick or untick <b>Show this site in Cross-list</b> under Edit — handy for sites without a shop page, like Facebook Marketplace.'],
          ['💲', 'A different price on each site', 'Also under <b>Edit</b> on the Platforms tab: <b>Listing defaults for this site</b>. Set a price rule (for example Curtsy “add $3”, eBay “add 10%”, rounded to whole dollars or .99), your own title and description style for that site, and a sign-off line like “Bundle & save!”. <b>Cross-list</b> fills all of this in for you — and if an item already has its own price on that site, that price wins.'],
          ['📋', 'Paste a link, any site', 'In <b>Edit all fields → Where it’s listed</b>, paste a listing link into the 📋 box and it’s added under the right site automatically. In Cross-list, pasting a link from a different site than the one selected saves it under the right site too.'],
          ['🔗', 'Not on all my shops', 'In Inventory, the age filter has <b>🔗 Not on all my shops</b>: items for sale that are missing from at least one of your shops (the sites where you’ve set a shop link). The Dashboard’s My shops card shows how many, and the item details panel shows which.'],
          ['🧹', 'Fix misspelled brands', 'The Brand, Color, Size and Material suggestions come from what’s typed on your items, so one typo keeps showing up as a choice. Go to <b>Settings → Fix spellings</b> (or Ctrl+K → “Fix spellings”). <b>Look-alikes</b> groups spellings of the same thing (“Shien” and “SHEIN”) — tap the right one and every item switches to it. Or tap <b>Rename…</b> next to any value. Tick <b>Also fix it in item names</b> to correct the name too. Listing titles made from the template ({brand} {name} {size}) follow automatically. It’s one change you can Undo, and it syncs to the other phone.'],
          ['➕', 'Quick add on the phone', 'On a phone or tablet, the round <b>＋ Add item</b> button in the bottom-right corner is always there (it shrinks to a “+” while you scroll). Tap it and choose: <b>📷 Start with photos</b> (take or pick pictures first), <b>✍️ Type it in</b>, or <b>⧉ Copy an item</b> (start from one you already have — handy for the same brand and size in another colour). The Quick add form has just the essentials. <b>Save &amp; add another</b> keeps the category, condition and cost for the next piece, so you can enter a whole haul in a row; <b>More details</b> opens the full editor with everything you typed and your photos carried over. The SKU is filled in automatically — change it or clear it if you’d rather set it later.'],
          ['🧬', 'No duplicate photos', 'Adding a photo the item already has is skipped automatically — even renamed, resized or sent from the other phone — and a message tells you how many were skipped. The app compares the pictures themselves (a tiny color fingerprint), not names or dates, and is strict: a different shot of the same item, like the back, a crop or an edited version, is still added. Using an existing photo as the new cover just moves it to the front.'],
          ['❓', 'Already has a photo?', 'You’re asked what to do: <b>➕ Add to photos</b> (keeps everything and adds the new ones to the item’s photo carousel), <b>🔁 Replace cover</b> (the new photo becomes the main one; the old cover is deleted) or <b>Keep current</b> (nothing changes). In the item editor the same choice appears under the photo box, with a note saying what will happen — new photos are saved when you tap <b>Save changes</b> (the button pulses to remind you), and Cancel warns you once before discarding them.'],
          ['🔍', 'View', 'Click a photo to see it full size, replace, download or remove it.'],
          ['🔐', 'Private', 'Photos are resized and encrypted like everything else, and included in backups.'],
          ['📊', 'In Excel', 'Settings → Data → <b>Include product photos in the Excel report</b>.']
        ] },
        { t: 'sheet' },
        { t: 'bulk' },
        { t: 'grid', h: 'Table window', items: [
          ['↕️', 'Height', 'Drag the bar under the table, or pick Fit screen, Small, Medium or Large.'],
          ['📏', 'Row size', 'Compact, Comfortable or Large.'],
          ['📌', 'Frozen columns', 'The checkbox, photo and name stay put while you scroll sideways.'],
          ['🧩', 'Item details', 'Brand, size, color, condition, material (fabric content like “95% cotton, 5% spandex” — some platforms require it), measurements, weight, storage location, source, purchase date and lowest acceptable price.']
        ] }
      ]
    },
    {
      id: 'photos', icon: '📸', color: '#3f7fb5', title: 'Photos',
      lead: 'Several photos per item, a cover photo, and quick fixes — square crops, rotation and brightness — without leaving the app.',
      blocks: [
        { t: 'note', kind: 'good', html: '<b>Yes — every item can have many photos.</b> The first is the cover; the rest form a carousel you can flip through in the item details window. Drag &amp; drop works everywhere a photo can be added.' },
        { t: 'grid', h: 'Flipping through photos', items: [
          ['👆', 'Item details', 'Swipe the big photo left or right on a phone, click <b>‹ ›</b> or the dots on a computer, use the ← → keys, or tap a thumbnail in the strip below. “2 / 5” shows where you are.'],
          ['🖼️', 'Photos on cards', 'Settings → Business → <b>Photos on cards</b> (per device): <b>Cover only</b> keeps every card still; <b>Slideshow</b> cycles the photos of items that have two or more; <b>On hover</b> cycles a card only while the mouse is over it.'],
          ['⏱️', 'Speed &amp; transition', 'For Slideshow and On hover, choose every 3, 5 or 8 seconds, and <b>Fade</b>, <b>Slide</b> or <b>None</b>.'],
          ['🧘', 'Easy on the eyes', 'Only cards on screen move, each at its own moment; nothing moves while you scroll or a window is open, the table view always stays still, and phones set to reduce motion keep photos still.']
        ] },
        { t: 'steps', h: 'Manage an item’s photos', items: [
          ['Open the photo manager', 'Item details → <b>📷 Photos</b>. Drag pictures onto the window, click <b>＋ Add photos</b> (pick several at once), or <b>Take photo</b> on a phone.'],
          ['Choose the cover', 'The first photo is the <b>★ Cover</b> — it appears in the table, gallery, labels, reports and Excel. Tap ★ on another photo to make it the cover.'],
          ['Put them in order', '◀ ▶ move a photo; the order is the order you’ll upload them to marketplaces.'],
          ['Edit a photo', '✎ opens the editor: rotate, <b>Square (crop)</b>, <b>Square (white edges)</b> to keep the whole item, brightness, contrast, and <b>✨ Auto-brighten</b> for dim thrift-store lighting.'],
          ['Save them all', '<b>⬇ Save all</b> downloads every photo, named by SKU. The cross-list helper does the same for each site.'],
          ['Delete several at once', 'Tick the box on each photo you want gone (or <b>Select all</b>), then <b>🗑 Delete selected</b>. If the cover is among them, the first photo you keep becomes the new cover. 🗑 on a single photo still deletes just that one.'],
          ['Many items at once', 'In Inventory, tick the items, then <b>Remove photos…</b> in the bar at the bottom: <b>Keep covers, delete extra</b> or <b>Delete all photos</b>. Deleted photos can’t be undone — download them first if you might want them back.']
        ] },
        { t: 'note', kind: 'tip', html: 'Poshmark and Depop show photos as squares. <b>Square (white edges)</b> keeps the whole garment in frame instead of cutting off sleeves or hems.' },
        { t: 'note', kind: 'good', html: 'Photos are encrypted like everything else, included in backups, and shared through cloud sync as smaller copies.' }
      ]
    },
    {
      id: 'listings', icon: '🔗', color: '#8a5a9e', title: 'Cross-listing on several sites',
      lead: 'One item, many marketplaces. The Cross-list helper gets each listing ready to paste, tracks where everything is live, and reminds you to delist the moment it sells.',
      blocks: [
        { t: 'xlflow' },
        { t: 'note', kind: 'tip', html: 'Why cross-list? The same item is seen by different buyers on Poshmark, Depop, eBay and Mercari — more eyes usually means a faster sale. The catch is remembering to take it down everywhere else when it sells. The app handles that part for you.' },
        { t: 'steps', h: 'Before your first cross-list (once)', items: [
          ['Hide the sites you don’t use', `Platforms tab → <b>Hide</b> on each one you never sell on. The helper only shows the platforms you keep. ${go('platforms', '#platGrid')}`],
          ['Check each site’s details', 'Platforms → <b>Edit</b> → <i>Cross-listing helper</i>: the site’s “Sell an item” page, its title limit, description limit, how many hashtags to add, and whether it has a title field at all (Depop doesn’t). The common sites come filled in.'],
          ['Write your listing templates', `Settings → <b>Listing templates</b>. The title and description you write there, with placeholders like {brand} {size} {condition} {measurements}, become the starting text for every site. ${go('settings', '#tplTitle')}`],
          ['Fill in the item', 'Brand, size, color, condition, material and measurements make better listings — and each becomes a one-tap copy button in the helper.']
        ] },
        { t: 'steps', h: 'Cross-list an item', items: [
          ['Open the helper', `Any of these: the <b>share</b> icon on an inventory row, <b>Cross-list</b> in the item’s details, or tick several items and choose <b>Cross-list…</b> on the bottom bar to work through them one after another (<b>Next item →</b>). ${go('inventory', '#invWrap')}`],
          ['Pick a site', 'The chips across the top show every platform you use — ✓ means it’s already live there. The helper starts on the first site you haven’t listed on yet.'],
          ['Save the photo', '<b>Save photo</b> downloads it; on a phone, <b>Share / save to Photos</b> puts it in your camera roll so the marketplace app can pick it up.'],
          ['Open the site', '<b>Open … “sell” page</b> starts a new listing in another tab. Keep the Thriftaholics tab open to copy from.'],
          ['Copy, paste, repeat', 'Tap <b>Copy</b> next to the title, description and price, then paste each into the site. Brand, size, color, condition, material, measurements and SKU are copy buttons too, and <b>Copy everything at once</b> grabs it all. Edit any text first — changes apply to this listing only.'],
          ['Publish, then come back', 'Publish the listing on the site, copy its link, paste it into step 4 and tap <b>✓ Mark listed</b>. The item now shows that site’s chip, and the helper jumps to the next site you haven’t done.']
        ] },
        { t: 'grid', h: 'Made for each marketplace', items: [
          ['✂️', 'Title limits', 'Titles are trimmed at a word boundary to fit — for example 80 characters on eBay and 140 on Etsy. A counter turns red if you go over while editing.'],
          ['🏷️', 'Depop style', 'Depop has no title field, so the title goes at the top of the description, which is capped at 1,000 characters and ends with up to 5 hashtags built from the brand, category, color and name.'],
          ['💲', 'Fee-aware price', 'Each site shows what you’d keep after its fees. <b>Use $X to keep $Y</b> suggests the price that pays you your full list price there.'],
          ['🔗', 'Link check', 'Paste a Poshmark link while eBay is selected and the helper warns you, so a listing is never filed under the wrong site.'],
          ['📈', 'Progress bar', '“Listed on 3 of 5 sites” — see at a glance where each item still needs to go.'],
          ['💵', 'A price for each site', 'Listed for different amounts on different sites? In the item editor (or the Listed On cell), type a price next to each site — leave it blank to use the main price. The price column then shows the range (like $29–$32; hover or long-press for each site), each site chip shows its own price, and when you record a sale, picking the site fills in that site’s price. The main price is still used for totals, the Inventory Estimate and suggestions.'],
          ['✏️', 'Your rules', 'Every limit, hashtag count and sell-page link is editable per platform, so the helper keeps working when a site changes.'],
          ['🔎', 'Price it right', 'Before you list, open <b>Research prices</b> (in the item’s details and the editor). Each site has its own buttons: <b>Sold</b> shows what buyers actually paid (eBay, Poshmark and Mercari — the only sites that can filter to sold items) and <b>Listed</b> shows what’s for sale right now, so you can see the competition. Depop, Curtsy, Vinted, ThredUp, Facebook Marketplace and Etsy are listed-only; Google shows <b>Shopping</b> (new retail prices). If the item is already listed somewhere, <b>★ Ours</b> jumps straight to your own listing. Tap <b>⚙ Sites</b> to choose which sites show — the choice is shared with the other phone. Edit the search words to widen or narrow the results.'],
          ['The delist checklist opens', 'It lists every other site where the item is still active, each with a link straight to the listing.'],
          ['Take each one down', 'Open each link, end or delete the listing on that site, then tick it in the checklist.'],
          ['Nothing slips through', 'Until every listing is down, the item keeps a red <b>Delist</b> tag and stays in the Action Center under <b>Delist needed</b>.']
        ] },
        { t: 'grid', h: 'Listing statuses', items: [
          ['🟢', 'Active', 'Live on that site.'],
          ['⚪', 'Delisted', 'You took it down.'],
          ['🟡', 'Sold', 'It sold on that site.'],
          ['🔴', 'Expired', 'The site ended it (for example an eBay listing that ran out).']
        ] },
        { t: 'note', kind: 'warn', html: 'The helper prepares everything, but <b>you</b> press Publish on each site. Marketplaces like Poshmark, Depop, Mercari and Vinted don’t let outside apps post for you, and many forbid bots — copy-and-paste keeps your accounts safe. Always double-check the category, size and shipping options each site asks for.' }
      ]
    },
    {
      id: 'sales', icon: '💸', color: '#2f8a57', title: 'Recording a sale',
      lead: 'Two clicks, with fees estimated for you — and a little celebration.',
      blocks: [
        { t: 'steps', h: 'Mark an item sold', items: [
          ['Click the ✓ Mark sold button', 'On the item’s row, in its details, or select several and use <b>Mark sold…</b>. You can also record a sale from Orders & Sales → <b>+ Record sale</b>.'],
          ['Pick the platform and price', 'The app estimates the fees from that platform’s settings and fills in <b>Total after fees</b> (and your shipping, if you pay it).'],
          ['Check the payout', 'Edit <b>Total After Fees — your actual payout</b> to match what the site actually paid you. That’s what profit is based on.'],
          ['Check the fees', 'Under <b>💳 Fees</b>, the transaction &amp; processing fees and any ad / promotion fee are filled in from the site’s fee settings. Tap <b>＋ Add a fee</b> for anything else the site took (a boost, a promoted-closet charge…) and give it a name. Selling Price − Fees = <b>Total After Fees</b>, your payout. If the site paid you a different amount, type the real payout and the transaction fee adjusts to match.'],
          ['Add your costs', 'Under <b>🧾 Costs of this sale</b>, enter the shipping you paid, and tap <b>＋ Add a cost</b> for anything else you spent to make this sale (packaging, a thank-you card…). Costs don’t change the payout — they come off your profit, which is shown at the bottom.'],
          ['Enjoy the moment', 'Dollar bills burst across the screen with a SOLD! badge showing price and profit. Turn it off or preview it in Settings → Business.']
        ] },
        { t: 'grid', h: '💵 Selling price, payout and the buyer’s sales tax', items: [
          ['🏷️', 'Selling Price', 'The price of the item — what the buyer agreed to pay for it, <b>without</b> the sales tax the site adds at checkout.'],
          ['💵', 'Total After Fees (your actual payout)', 'Selling Price minus every fee: transaction &amp; processing fees, the ad / promotion fee and any fee you added with ＋. The app fills in an estimate; if the site paid you a different amount, type the real payout and the transaction fee adjusts so everything adds up.'],
          ['🧾', 'Fees vs. costs', '<b>Fees</b> are what the site keeps before paying you, so they lower Total After Fees. <b>Costs</b> are money you spent yourself — shipping you paid, packaging, a thank-you card — so they lower your profit. Profit = Total After Fees − what you paid for the item − costs.'],
          ['🧾', 'The buyer’s sales tax', 'The site adds sales tax on top for the buyer and sends it to the state. It is <b>not</b> your income and <b>not</b> your cost, so don’t type it anywhere.'],
          ['🪙', 'Fees charged on that tax', 'Some sites work out their fee on the buyer’s whole total, tax included — eBay, Depop (processing), Facebook Marketplace, Etsy (processing) and Whatnot (processing). That costs you a few cents per sale. The estimate shows it as “includes about $0.12 of fee on the buyer’s sales tax”, and your actual payout already has it taken off — so your profit is the real number.'],
          ['⚙️', 'Changing it', 'Platforms → Edit → <b>Sales tax the buyer pays</b>: tick whether the selling fee and/or processing is charged on the tax, and the typical tax rate (7.5% is the US average; buyers in different states pay different rates).']
        ] },
        { t: 'grid', h: 'Orders & Sales tab', items: [
          ['📋', 'Every sale', 'Price, fees, profit, margin and days to sell, with totals.'],
          ['🔎', 'Filter', 'By platform and date range, plus search.'],
          ['↩️', 'Undo a sale', 'The ↩ button returns an item to inventory and reactivates its listings.'],
          ['📦', 'Ship it', 'ⓘ opens the item’s details with <b>Packing slip</b> and <b>Thank-you card</b> buttons.']
        ] },
        { t: 'note', kind: 'tip', html: 'Profit = <b>total after fees − item cost − your shipping</b>. Keep the purchase price filled in for accurate profit and taxes.' }
      ]
    },
    {
      id: 'invoices', icon: '🧾', color: '#c9952e', title: 'Invoices for buyers',
      lead: 'A branded PDF invoice for any sale — emailed from your own Gmail in one tap, or shared from your phone.',
      blocks: [
        { t: 'steps', h: 'Send an invoice', items: [
          ['Open the sold item', 'Orders & Sales → ⓘ on the sale (or click the sold item in Inventory) → <b>🧾 Invoice</b>. Right after you record a sale, a <b>“Send the buyer an invoice?”</b> button also pops up for a few seconds.'],
          ['Fill in the buyer', 'Name and email (address is optional). Bundles are handled for you: if the item was sold in a bundle, the invoice lists every item in that order.'],
          ['Check the numbers', 'Invoice number (automatic: INV-2026-0001, 0002…), date, how they paid, shipping the buyer paid, any discount and sales tax. The total updates as you type.'],
          ['Send it', '<b>✉️ Email invoice</b> sends it from your Gmail with the PDF attached (after the one-time setup below). <b>📤 Send / share PDF</b> works with no setup. <b>⬇ Download PDF</b> just saves it.']
        ] },
        { t: 'grid', h: 'Two ways to send', items: [
          ['✉️', 'One-tap email (Gmail)', 'The buyer gets a branded email from <b>your</b> Gmail address with the PDF invoice attached; replies come back to you. Free — Google allows about 100 emails a day on a regular Gmail account. Needs the one-time setup below.'],
          ['📤', 'Send / share (always works)', 'On a phone it opens the share sheet with the PDF attached — pick Gmail, Outlook, Messages or WhatsApp. The buyer’s email is copied for you: paste it into the <b>To</b> line. On a computer it downloads the PDF and opens a pre-written email; attach the PDF from Downloads.'],
          ['🔁', 'Sent before?', 'The item’s details show the invoice number and when and how it was sent. Opening 🧾 Invoice again keeps the same number, so you can resend it.'],
          ['✏️', 'Your wording', 'Settings → Email invoices: subject, message (with {buyer}, {invoice}, {total} and more), number prefix, a copy to yourself, and whether to offer an invoice after each sale.']
        ] },
        { t: 'steps', h: 'One-time setup: one-tap email from Gmail (about 10 minutes, on a computer)', items: [
          ['Copy the script', 'In Thriftaholics: <b>Settings → Email invoices → 📋 Copy the Gmail script</b>. It already contains your private secret key. (If you set this up before installing, use the script file you were given instead.)'],
          ['Create the project', 'Sign in to the Gmail account the invoices should come <b>from</b>, then go to <b>script.google.com</b> → <b>New project</b>. Click “Untitled project” at the top and name it <b>Thriftaholics Invoices</b>.'],
          ['Paste and save', 'In <b>Code.gs</b>, select everything and delete it, paste the script, then click the 💾 <b>Save</b> icon.'],
          ['Give permission', 'In the toolbar, choose the function <b>authorize</b> and click <b>▶ Run</b> → <b>Review permissions</b> → pick your Google account. Google warns “Google hasn’t verified this app” because it is your own private script: click <b>Advanced</b> → <b>Go to Thriftaholics Invoices (unsafe)</b> → <b>Allow</b>. The log should say “Ready. Sending as …”.'],
          ['Deploy it as a web app', 'Click <b>Deploy → New deployment</b>. Click the ⚙️ gear next to “Select type” → <b>Web app</b>. Set <b>Execute as: Me</b> and <b>Who has access: Anyone</b>, then <b>Deploy</b>. If asked, authorize again.'],
          ['Copy the link', 'Copy the <b>Web app URL</b> — it starts with https://script.google.com/macros/s/ and ends with <b>/exec</b>.'],
          ['Connect Thriftaholics', '<b>Settings → Email invoices</b>: paste the link into <b>Gmail script link</b>, make sure the <b>Secret key</b> matches the one in the script, enter <b>your email</b>, then tap <b>✅ Test the connection</b>. Say yes to the sample invoice to see exactly what buyers receive.']
        ] },
        { t: 'note', kind: 'good', html: '<b>Is it safe?</b> The script lives in your own Google account and only sends email — it can’t read your inbox. It refuses any request without your secret key, and the link and key are stored encrypted in Thriftaholics (never in the public GitHub files). “Anyone” access only means the app can reach it; without the key nothing is sent.' },
        { t: 'note', kind: 'tip', html: '<b>Set it up once for both of you.</b> The link and key sync to the other person’s devices, so Andy can send invoices too — they come from the Gmail account that ran the setup. Want hers to come from her own Gmail? She repeats the setup in her account and pastes <b>her</b> link and key on her phone (that replaces the shared ones for both, so pick one).' },
        { t: 'faq', items: [
          ['“You do not have permission to call MailApp…”', 'Google’s permission screen has a checkbox for each permission, and “Send email as you” wasn’t ticked. In script.google.com (signed in as the Gmail owner) open the project, choose <b>authorize</b> → <b>▶ Run</b>, and on Google’s screen tick <b>Select all</b> before <b>Continue</b>. No new deployment is needed. If Google doesn’t ask again, remove the app at <b>myaccount.google.com → Security → Your connections to third-party apps</b> and run <b>authorize</b> once more.'],
          ['The test says “Google answered with a web page”', 'The deployment’s <b>Who has access</b> isn’t set to <b>Anyone</b>, or the link is the editor link. Deploy → Manage deployments → ✏️ → Who has access: Anyone → Deploy, and copy the <b>/exec</b> Web app URL.'],
          ['It says the secret key does not match', 'The key in Settings must be the same as the line <code>const SECRET = \'…\'</code> in the script. Either fix one of them, or use <b>📋 Copy the Gmail script</b> again and paste it over the old code (then deploy a new version, below).'],
          ['Will I have to re-enter the link and key after updates?', 'No. Sync merges settings one by one, so the other phone can’t wipe them, and each device keeps a protected, encrypted copy of the Gmail link, key and email that is put back automatically if they ever go missing (for example after restoring an old backup).'],
          ['I changed the script — how do I update it?', 'After saving: <b>Deploy → Manage deployments → ✏️ Edit → Version: New version → Deploy</b>. The link stays the same.'],
          ['“Failed to fetch” or “Load failed”', 'Check your internet connection and that the link is complete. If the script was just deployed, wait a minute and try again.'],
          ['How many can I send?', 'About 100 recipients a day on a regular Gmail account (a copy to yourself counts as one). After a successful send the app warns you when fewer than 10 are left.'],
          ['The buyer says it went to spam', 'Ask them to mark it “Not spam” — after that, your emails land in their inbox. Emails sent from a real Gmail account rarely end up in spam.'],
          ['Can I send without the Gmail setup?', 'Yes — <b>📤 Send / share PDF</b> always works, and <b>⬇ Download PDF</b> saves the invoice to attach anywhere.']
        ] }
      ]
    },
    {
      id: 'orders', icon: '🎁', color: '#c2413b', title: 'Offers, bundles & returns',
      lead: 'Real orders are messy: buyers make offers, bundle several items, and sometimes send things back. The app handles all of it so profit stays honest.',
      blocks: [
        { t: 'steps', h: 'Offers', items: [
          ['Log an offer', 'Item details → <b>+ Log an offer</b>: amount, site, date and status (Waiting, Countered, Accepted, Declined), plus your counter-offer.'],
          ['See what it’s worth', 'As you type, the app shows what you’d keep after that site’s fees, your profit, and warns if it’s below your lowest acceptable price.'],
          ['Accept and sell', 'Mark an offer <b>Accepted</b> and the app offers to record the sale. In the sale window, your offers appear as one-tap price buttons.']
        ] },
        { t: 'steps', h: 'Bundles — several items, one order', items: [
          ['Select the items', 'Tick them in Inventory → <b>Mark sold…</b>.'],
          ['Choose “One order (bundle)”', 'Enter the order total, the payout after fees (estimated for you) and the shipping you paid for the whole order.'],
          ['Pick how to split it', 'In proportion to list prices (the usual choice), evenly, or in proportion to what you paid. The preview shows each item’s share and profit.'],
          ['One order, correct totals', 'Each item records its share, so profit by item, category and brand stays right. Orders & Sales shows a <b>bundle ×3</b> tag, and each item’s details link to the others in the order.']
        ] },
        { t: 'steps', h: 'Refunds & returns', items: [
          ['Open it', 'Orders & Sales → the <b>refund</b> icon on a sale, or <b>Refund / return</b> in a sold item’s details.'],
          ['Partial refund', 'The buyer keeps the item and you give some money back. Profit drops by the refund plus any return shipping.'],
          ['Returned — back in stock', 'The sale is reversed and the item becomes Available again (with a reminder of its bin). Return shipping you paid goes into Expenses.'],
          ['Refunded — not coming back', 'The sale is reversed and the item is marked Lost, so its cost is written off in your taxes.']
        ] },
        { t: 'note', kind: 'good', html: 'Refunds and return shipping appear as their own line in the Reports P&amp;L, the Excel workbook and the PDF reports.' }
      ]
    },
    {
      id: 'actions', icon: '✅', color: '#c2413b', title: 'The Action Center',
      lead: 'One tab for everything that needs you today. The number on the tab counts what’s waiting.',
      blocks: [
        { t: 'cards', items: [
          ['🚩', 'Delist needed', 'Sold items still active on other sites, with a link to each listing. Tick each one off as you remove it.'],
          ['🏷️', 'Price drops due', 'Based on your <b>selling plan</b> (Settings → Selling plan). Example: −10% at 60 days, −15% at 120, −20% at 180. Never goes below an item’s lowest acceptable price. Apply one, all, or skip.'],
          ['🔁', 'Refresh / relist', 'Items not refreshed for a while (you set the days). Mark them refreshed once you’ve relisted or shared them.'],
          ['🤔', 'Decide', 'Items listed longer than a year: <b>bundle</b>, <b>deep-discount</b>, <b>donate</b> (written off at cost in the P&L) or <b>keep</b> for 90 more days.'],
          ['🧾', 'Estimated taxes', 'The next quarterly payment, its due date and the estimated amount.'],
          ['💾', 'Backups', 'How long since your last backup, with a button to make one.']
        ] },
        { t: 'grid', h: 'At the top of the Action Center', items: [
          ['💯', 'Inventory health', 'A score out of 100 for how complete your unsold items are: cost, price, photo, size, brand, measurements, a live listing, listing links and a storage bin. Each gap is a button that lists the items to fix — click one to fix it.'],
          ['☀️', 'Today’s routine', 'Your daily checklist — share your closet, send offers, relist, list new items, ship orders. Tick them off; finish them all to build a 🔥 streak. Edit the tasks in Settings → Daily routine.']
        ] },
        { t: 'go', html: go('settings', '#mdSteps', 'Set up my selling plan') + go('actions', '', 'Open the Action Center') }
      ]
    },
    {
      id: 'platforms', icon: '🏪', color: '#3f7fb5', title: 'Platforms & fees',
      lead: 'Accurate fees mean accurate profit. Seventeen marketplaces come preset with US fees as published in November 2026.',
      blocks: [
        { t: 'plats' },
        { t: 'grid', h: 'Each platform card', items: [
          ['💲', 'Selling fee', 'Percent, fixed fee, minimum, price tiers (like Amazon clothing 5% / 10% / 17%) and small-order rules (like Poshmark’s $2.95 under $15).'],
          ['💳', 'Processing', 'Percent, fixed and minimum; whether fees also apply to shipping.'],
          ['➕', 'Extra costs', 'Listing fees, and any number of extras as % of sale, $ per sale or $ per month.'],
          ['🚚', 'Shipping', 'Who usually pays, the typical charge and your own extra cost.'],
          ['📊', 'Results', 'What you keep on a $40 sale, plus real totals: items listed, sold, gross sales and average fee.'],
          ['✏️', 'Yours to change', 'Edit, hide, delete or add platforms. Renaming one updates every item that uses it.']
        ] },
        { t: 'steps', h: 'When a marketplace changes its fees', items: [
          ['Watch for the gold banner', 'Once a day, opening the Platforms tab quietly checks the shared fee list. If a site you use has new fees, a gold <b>Fee updates available</b> banner appears.'],
          ['Review the changes', `Click <b>Review &amp; update</b> — or <b>↻ Check for fee updates</b> any time. You see each change, old → new, with an explanation. ${go('platforms', '#btnFeeCheck')}`],
          ['Your edits are respected', 'Platforms you changed yourself are marked <b>you edited this one</b> and left unticked, so your own numbers are never overwritten by surprise.'],
          ['Update once, everyone gets it', 'Tick and update. With cloud sync on, the new fees reach every phone and computer within seconds, and the change appears in the activity history.'],
          ['Look it up yourself', 'Every platform card has <b>Look up current fees ↗</b> to check the marketplace’s published rates.']
        ] },
        { t: 'note', kind: 'good', html: 'Where do new fees come from? The app reads <b>platform-fees.json</b> from your own website (the same GitHub folder as the app). When a marketplace announces new fees, that one file is updated and uploaded — every device then offers the update. Marketplaces don’t publish their fees in a form apps can read automatically, so the file is the dependable way to keep everyone in step.' },
        { t: 'note', kind: 'tip', html: `The <b>fee calculator</b> at the top compares every platform for any price, cost and shipping — perfect for deciding where to list something. ${go('platforms', '#pcPrice', 'Try the calculator')}` }
      ]
    },
    {
      id: 'expenses', icon: '🧾', color: '#c2413b', title: 'Expenses & mileage',
      lead: 'Every deduction you track lowers your taxes. Item purchase prices are already counted — add everything else here.',
      blocks: [
        { t: 'grid', items: [
          ['🧾', 'Expenses', `Supplies, postage, subscriptions, storage — date, category, vendor, amount and payment. ${go('expenses', '#btnAddExpense', 'Add one')}`],
          ['📊', 'By category', 'A running breakdown so you see where money goes.'],
          ['🚗', 'Mileage log', `Log trips to thrift stores, the post office and sales. Round trips double the miles. ${go('expenses', '#btnAddTrip', 'Log a trip')}`],
          ['📐', 'IRS rate', 'Each trip uses the IRS standard rate for its date (2026: 72.5¢, then 76¢ from July 1). Edit rates in Settings.'],
          ['⧉', 'Repeat a trip', 'The duplicate button logs the same trip again today — great for regular routes.'],
          ['🗂️', 'Your categories', 'Settings → Lists → Expense categories.']
        ] },
        { t: 'note', kind: 'warn', html: 'Using the standard mileage rate means you can’t also deduct actual car costs like gas. Ask your tax professional which is better for you.' }
      ]
    },
    {
      id: 'dashboard', icon: '📈', color: '#2a7a70', title: 'The Dashboard',
      lead: 'Your business on one page — choose the period at the top right (all time, this year, last year, 90 or 30 days, this month).',
      blocks: [
        { t: 'kpi' },
        { t: 'grid', items: [
          ['🎯', 'Goal rings', 'Monthly goals for sales, profit and items sold. The ring fills as you go; a marker shows where you should be by today. Set them in Settings → Monthly goals.'],
          ['🎉', 'Goal celebrations', 'The moment a sale pushes you past a monthly goal, confetti and a “Goal reached” card pop up. The goals card shows ✓ goals reached this month and 🔥 streaks, like “sales goal 3 months in a row”.'],
          ['📊', 'Monthly chart', 'Sales and profit by month.'],
          ['🍩', 'Platform donut', 'Which sites bring in the money.'],
          ['🗓️', 'Sales calendar', 'Every day of the year shaded by sales — spot your best days and streaks.'],
          ['🏆', 'Best sellers', 'Your most profitable items with photos. Click one for details.'],
          ['⏳', 'Aging & stale', 'How old your inventory is, and the items that need attention most.'],
          ['🕘', 'Recent activity', 'Who changed what, most recent first. <b>View all</b> opens the full history.'],
          ['🗃️', 'By category', 'Stock, cost, list value, sold and profit for each category.'],
          ['🏆', 'Milestones', 'Badges for sales (first sale up to 1,000), best months, total profit, cross-listing, bundles, hauls, a spotless inventory and routine streaks — with your progress toward the next ones. A new one pops up with confetti.'],
          ['✨', 'Year in Review', 'A full-screen, animated recap of your year: items sold, sales and profit, best month, top brand and category, flip of the year, fastest sale, where it sold, your lucky day and the milestones you unlocked. <b>Save as PDF</b> makes a branded one-page summary to share.']
        ] }
      ]
    },
    {
      id: 'reports', icon: '📑', color: '#6b6fa8', title: 'Reports & taxes',
      lead: 'Profit & loss, estimated taxes and assets for any dates — plus files you can hand to your accountant.',
      blocks: [
        { t: 'cards', items: [
          ['📑', 'Financial report', 'Reports tab: pick From/To or a preset (all time, year to date, last year, this quarter, this month). Shows revenue, fees, cost of goods, shipping, expenses, mileage, net profit, estimated taxes and inventory assets.', go('reports', '#repPreset')],
          ['📗', 'Excel workbook', 'Summary, Sales, Itemized Costs, Assets, Taxes by month, Expenses and Full Inventory — with live formulas and your logo.', go('reports', '#btnExportXlsx2')],
          ['📄', 'Monthly PDF', 'A branded one-page profit summary: KPIs, daily sales bars, P&L, platforms and every sale. Choose a month, then “Save as PDF”.', go('reports', '#btnPdfMonth')],
          ['🧮', 'Tax-year PDF', 'Gross receipts, deductions, expenses, mileage, estimated tax, quarterly payments and sales by platform to compare with any 1099-K.', go('reports', '#btnPdfTax')]
        ] },
        { t: 'grid', h: 'Tax helpers', items: [
          ['📅', 'Quarterly estimates', 'Due dates, estimated tax per quarter and what you paid. Reminders arrive N days before each due date.'],
          ['🧾', '1099-K check', 'Sales by platform per year. Federal threshold: over $20,000 <b>and</b> over 200 transactions.'],
          ['⚙️', 'Your rates', 'Settings → Taxes: income tax rate, self-employment rate and any sales tax you collect yourself.'],
          ['🌴', 'Selling from Florida', 'Florida has no state income tax, so the income tax rate is just your federal rate. Self-employment tax (15.3%) is federal and still applies. The selling sites collect sales tax from buyers and pay it for you, so leave the sales tax rate at 0 unless you sell in person or directly. The sites don’t take income tax out of your payouts — set aside what the Taxes estimate shows.'],
          ['🔍', 'What sells', 'Performance by brand, size, category and source — sell-through, days to sell, profit and ROI.']
        ] },
        { t: 'note', kind: 'warn', html: 'Tax figures are estimates from the numbers you enter, for planning only — not tax advice.' }
      ]
    },
    {
      id: 'print', icon: '🖨️', color: '#c9952e', title: 'Labels, slips & thank-you cards',
      lead: 'Branded printables that make a small shop look big.',
      blocks: [
        { t: 'printables' },
        { t: 'steps', h: 'How to print', items: [
          ['Select items', 'Tick the checkboxes in Inventory (or use one item’s details).'],
          ['Choose what to print', `${b('Print labels')} ${b('Packing slips')} ${b('Thank-you cards')} on the bar that appears.`],
          ['In the print window', 'Choose your printer — or <b>Save as PDF</b>. For labels, set scale to <b>Actual size / 100%</b>.']
        ] },
        { t: 'grid', h: 'Set them up once', items: [
          ['🏷️', 'Label format', `Avery 5160 (30 per sheet), Avery 5163 (10 per sheet), 2×1 in or 4×6 in label printers. ${go('settings', '#setLabelFmt')}`],
          ['🔗', 'Shop link', `Choose where the QR code on slips and cards goes: <b>the shop on the site the item sold on</b> (a Poshmark sale gets your Poshmark shop, and so on), always one of your shops, or another link you type in. Your shops come from the Platforms tab. ${go('settings', '#setQrShop')}`],
          ['💌', 'Message', 'Write your own thank-you message and social handle.'],
          ['📐', 'Slip size', 'Letter page or a 4×6 thermal label.']
        ] },
        { t: 'steps', h: '📣 Share cards for social media', items: [
          ['Open an item', 'Item details → <b>📣 Share card</b>.'],
          ['Pick the card', '<b>For sale</b> (with the price tag; items listed over a month say “Still available”) or <b>Just sold!</b> (with a SOLD ribbon — great for showing buyers things move fast).'],
          ['Pick the size', '<b>Post (4:5)</b> for Instagram and Facebook feeds, or <b>Story (9:16)</b> for Stories and Reels covers.'],
          ['Share or save', '<b>📤 Share</b> opens your phone’s share sheet — Instagram, Facebook, Messages, WhatsApp. <b>⬇ Save image</b> downloads it.']
        ] },
        { t: 'note', kind: 'good', html: 'Cards use the item’s cover photo, your logo, brand, size, condition and color, and your shop link or social handle from Settings → Labels — so every post looks on-brand.' },
        { t: 'note', kind: 'tip', html: 'Every label’s QR code links to that item. Scan it with any phone camera — or the app’s scan button — to open the item instantly. Perfect for finding things in storage bins.' }
      ]
    },
    {
      id: 'sync', icon: '☁️', color: '#3f7fb5', title: 'Sharing between devices & people',
      lead: 'Cloud sync keeps every phone and computer in step within seconds, encrypted with your app password.',
      blocks: [
        { t: 'steps', h: 'Turning it on (each device, once)', items: [
          ['Open Settings → Cloud sync', `${go('settings', '#cloudCard')}`],
          ['Sign in with your cloud e-mail and cloud password', 'Each person uses their own e-mail. Only e-mails listed in the Firestore rules can get in.'],
          ['Answer the first-connect question', '<b>Use the cloud data</b> (recommended for a second device) or <b>Combine</b> both. A safety snapshot is saved first.'],
          ['Watch the pill', '<i>Connecting…</i> → <i>Syncing…</i> → <b>Up to date</b>.']
        ] },
        { t: 'grid', h: 'Good to know', items: [
          ['🔐', 'Scrambled in the cloud', 'Every record is encrypted with your app password before it leaves the device. Firebase only stores unreadable data.'],
          ['🔑', 'Same app password', 'Every device must use the same app password. If one differs, the app asks for the cloud one.'],
          ['⚖️', 'Newest edit wins', 'Changes merge record by record. Photos (as smaller copies), the logo, settings and reset questions sync too.'],
          ['🛡️', 'Mass-delete guard', 'If one change would delete lots of records everywhere, the app asks first.'],
          ['📴', 'Offline', 'Keep working — changes upload when you reconnect.'],
          ['🖥️', 'Per device', 'Theme, view, table sizes and your name stay on each device.']
        ] }
      ]
    },
    {
      id: 'activity', icon: '🕘', color: '#8a5a9e', title: 'Activity history',
      lead: 'Who changed what, and when — with one-click revert.',
      blocks: [
        { t: 'activity' },
        { t: 'steps', items: [
          ['Tell the app who you are', `Settings → Business → <b>Your name on this device</b>. ${go('settings', '#setYourName')}`],
          ['See what happened', 'Dashboard → <b>Recent activity</b>. Click an entry to open the item.'],
          ['Find anything', '<b>View all</b> filters by person (Everyone, Jorge, Andy…), by type (inventory, expenses, mileage) and by words.'],
          ['Revert a change', '<b>Revert</b> puts the record back the way it was before that change. If it changed again later, the app warns you. Reverts can be undone too.']
        ] },
        { t: 'note', kind: 'good', html: 'Adds, edits, sales, deletions, imports, restores and undos are all recorded. Each item’s details also show <b>Last edited by</b> and who changed its price. History is kept for one year and shared through cloud sync.' }
      ]
    },
    {
      id: 'safety', icon: '🛟', color: '#2f8a57', title: 'Keeping your data safe',
      lead: 'Several layers of protection — use them and you’ll never lose a sale.',
      blocks: [
        { t: 'layers' },
        { t: 'grid', items: [
          ['⬇', 'Backups', 'The Backup button downloads everything, including photos. Settings → Data → <b>Encrypt JSON backups</b> protects the file with your password.'],
          ['⏰', 'Reminders', 'Settings → Reminders → <b>Backup reminder</b> shows a banner every N days.'],
          ['📸', 'Safety snapshots', 'Saved automatically before every import, restore, sync takeover and new app version. The last 10 are kept; restore or download one any time.'],
          ['↩️', 'Undo & redo', `The Undo / Redo buttons in the bottom-left corner work on every tab and remember your last 50 changes since you unlocked the app. ${k('Ctrl')} + ${k('Z')} works too.`],
          ['🕘', 'Revert', 'Activity history can roll back any single change.'],
          ['🧨', 'Erase', 'Settings → Danger zone erases everything in this browser — and, if you choose, the cloud copy too. Back up first!']
        ] },
        { t: 'steps', h: '🔑 Forgot the password? Reset it by email', items: [
          ['Turn it on (once)', 'It turns on by itself on each phone or computer the next time it unlocks after the Gmail script is set up (Settings → Email invoices). Settings → Email invoices → <b>Password reset by email</b> shows “✓ On for this device”.'],
          ['On the lock screen', 'Tap <b>Forgot password?</b> → <b>✉️ Email me a reset code</b>. The code goes to the Gmail account that runs the script (Andy’s), never anywhere else.'],
          ['Enter the code', 'Type the code from the email (or open the email’s button <b>on that same device</b>), tap <b>Continue</b> and choose a new password.'],
          ['A fresh code', 'After a reset, the device sets up a new code by itself, so an old email can’t be used again.']
        ] },
        { t: 'note', kind: 'good', html: 'Each device has its own code. A reset needs both the device <b>and</b> the code from the email, so keep the Gmail account safe with 2-Step Verification. Changing the Gmail password doesn’t break it. Reset questions and your hint keep working, even offline.' }
      ]
    },
    {
      id: 'personal', icon: '🎨', color: '#c9952e', title: 'Make it yours',
      lead: 'Settings that shape how the app looks and works.',
      blocks: [
        { t: 'grid', items: [
          ['🌗', 'Light, dark or auto', 'The ☀/🌙 button, or Settings → Business → Appearance.'],
          ['🖼️', 'Logo & name', 'Upload a logo, change the name and tagline, or hide them in the header.'],
          ['🎨', 'Color thresholds', 'When items turn amber (aging) and red (stale).'],
          ['🗂️', 'Lists', 'Categories, statuses and expense categories.'],
          ['💱', 'Currency', 'How money is shown.'],
          ['🎉', 'Celebration', 'Turn the sale celebration on or off; preview it.'],
          ['✨', 'Seasonal & holiday touches', 'Gentle decorations float across the top bar: snow in winter, petals in spring, sparkles in summer, leaves in fall. In the days before a holiday its own decorations join in — hearts for Valentine’s Day, clovers for St. Patrick’s, eggs for Easter, flowers for Mother’s Day, fireworks for the Fourth of July, pumpkins for Halloween, marigolds for Día de los Muertos, turkeys for Thanksgiving, shopping bags from Black Friday to Cyber Monday, trees and gifts for Christmas and confetti for New Year. When two holidays are near, the closest one wins. Turn either one off in Settings → Business (✨ Seasonal touches / 🎉 Holiday touches). They pause when your device is set to reduce motion.'],
          ['🆕', 'What’s new', 'After each update, a short note shows what changed — once per device. See it again any time: Settings → Business → <b>🆕 What’s new</b>, or search “what’s new”.'],
          ['📉', 'Selling plan', 'Price-drop steps, days between drops, rounding (cents, whole dollars, .99), relist and decide timing, deep discount.'],
          ['🎯', 'Goals', 'Monthly sales, profit and items sold.'],
          ['📦', 'Shipping packages', 'Your usual packages (poly mailers, boxes) with their weight and what shipping one costs you. Choose one per item; when you sell on a site where you pay shipping, the cost fills in for you.'],
          ['☀️', 'Daily routine', 'Turn the routine on or off and write your own tasks.']
        ] }
      ]
    },
    {
      id: 'faq', icon: '💬', color: '#6b7672', title: 'Shortcuts & questions',
      lead: 'Quick answers to the things people ask most.',
      blocks: [
        { t: 'keys' },
        { t: 'faq', items: [
          ['I forgot my app password.', 'On the lock screen click <b>Forgot password?</b>. Tap <b>✉️ Email me a reset code</b> (if reset by email is on) and type the code from the email, or answer your reset questions, to set a new one. Your hint appears after a wrong try. Without the questions, the only way back in is erasing and restoring a backup — so set them up now.'],
          ['My data isn’t on my other device.', 'Each browser keeps its own copy. Turn on cloud sync on both devices with the same app password, or make a Backup here and Restore it there.'],
          ['The sync pill says something other than “Up to date”.', '<i>Offline</i>: no internet — changes wait. <i>Different app password in the cloud</i>: click Sync now and enter the password the cloud uses. Errors: sign out and back in, and check the e-mail is listed in the Firestore rules.'],
          ['Profit looks wrong on a sale.', 'Open the item and check <b>purchase price</b>, <b>total after fees</b> (what the site actually paid you) and <b>shipping cost</b> (only what you paid).'],
          ['Fee estimates are off.', 'Platforms tab → <b>↻ Check for fee updates</b>. If the shared list hasn’t caught up yet, click <b>Look up current fees ↗</b> on that platform and edit its numbers.'],
          ['Can the app post listings to Poshmark, Depop or Mercari by itself?', 'No — those marketplaces don’t allow outside apps to post for you. The Cross-list helper gets everything ready so each site takes about a minute: open, paste, publish, paste the link back.'],
          ['The “sell” page link opens the wrong page.', 'Sites move pages around. Open the site, go to its “sell an item” page yourself, copy that address, and paste it into Platforms → Edit → Cross-listing helper → “Sell an item” page.'],
          ['A title is cut off.', 'It was trimmed to that site’s title limit. Edit it in the helper, or change the limit in Platforms → Edit if the site allows more.'],
          ['Can two items have the same SKU?', 'Yes. Every item has its own hidden ID, so sales, profit, photos and sync keep them apart. Reusing a SKU after an item sells is fine — only items still in stock count as sharing one. When two in-stock items share a SKU, the app helps you notice: the SKU shows a small <b>×2</b> badge, the editor says which other item uses it, and Inventory → <b>⚠ Duplicate SKUs</b> (in the age filter) lists them all. QR labels open the exact item, and typing or scanning a shared SKU asks which one you mean.'],
          ['I made a mistake. How do I take it back?', 'Click <b>Undo</b> in the bottom-left corner (or press Ctrl/⌘ + Z) — as many times as you need, up to 50 steps. Went one too far? <b>Redo</b>. Undo remembers what <b>you</b> did on <b>this device</b> since you unlocked the app; for older changes, or something someone else did, use <b>Revert</b> in the activity history (Dashboard → Recent activity → View all).'],
          ['A buyer bought three items together. How do I record it?', 'Select the three items → <b>Mark sold…</b> → <b>One order (bundle)</b>. Enter the order total; the app splits it between the items.'],
          ['Where did my photo go after I edited it?', 'It replaced the original. If you want both, add the photo again before editing one copy.'],
          ['There’s no 🎤 in the boxes on my iPhone.', 'In the Home Screen app, Apple doesn’t let web apps use the microphone for dictation yet — use the 🎤 on your keyboard instead, which works everywhere. In Safari, make sure Siri &amp; Dictation is on.'],
          ['I tap the 🎤 and speak, but no words appear (Android / Samsung).', 'Your phone is probably using its own speech service instead of Google’s, which Chrome needs. On a Samsung phone: Settings → General management → Language (or Languages and input) → <b>Text-to-speech / Voice input</b> → choose <b>Google</b> as the speech recognition (voice input) service. On other Android phones: Settings → System → Languages → <b>Voice input</b> → Google. Also allow the microphone for the site and stay online — Chrome sends the audio to Google to turn it into text.'],
          ['iPhone: how do I turn on voice typing?', 'Turn on <b>Siri &amp; Dictation</b>: Settings → <b>Siri</b> (or Siri &amp; Search) → turn on Siri, and Settings → General → Keyboard → turn on <b>Enable Dictation</b>. In Safari the app’s 🎤 then works; in the Home Screen app, use the 🎤 key on the keyboard.'],
          ['The microphone says it’s blocked.', 'You tapped “Don’t allow” once. Android Chrome: tap the icon left of the address → Permissions → Microphone → Allow. iPhone Safari: Settings → Apps → Safari → Microphone → Allow (or aA in the address bar → Website Settings).'],
          ['Press and hold doesn’t read anything.', 'Check Settings → Business → Read aloud is ticked, the volume is up, and (iPhone) the phone isn’t on silent. Hold still for about half a second — moving your finger counts as scrolling.'],
          ['Why does the dashboard shimmer when I unlock?', 'Those are placeholders while your encrypted data is being opened — they turn into your real numbers a moment later.'],
          ['How do I replay the tour?', 'Guide tab → <b>▶ Take the 60-second tour</b>, or search “tour” with Ctrl+K.'],
          ['I imported the wrong file.', 'Settings → Safety snapshots → restore the snapshot from just before the import.'],
          ['Labels print the wrong size.', 'In the print window set scale to <b>Actual size / 100%</b>, margins to <b>Default</b>, and check the label format in Settings.'],
          ['Where are the PDFs saved?', 'Wherever you choose in the print window after picking <b>Save as PDF</b> (usually Downloads).'],
          ['The app looks old after an update.', 'Close all its tabs and open it again; on a phone, close and reopen the app. It always checks for the newest version.'],
          ['Is my information private?', 'Yes. Everything is encrypted with your app password in the browser, and the cloud only stores scrambled data. Never put backup files or Firebase rules in a public place.']
        ] }
      ]
    }
  ];

  /* ---------- illustrated blocks ---------- */
  const ILLUS = {
    mock: () => `<div class="g-mock" aria-hidden="true">
        <div class="gm-top"><span class="gm-logo"></span><span class="gm-name">Thriftaholics</span><span class="gm-sp"></span>
          <span class="gm-pill ok">☁ Up to date</span><span class="gm-b">⬇ Backup</span><span class="gm-b">⬆ Restore</span><span class="gm-b gold">Excel Report</span><span class="gm-ic">⌖</span><span class="gm-ic">🔒</span></div>
        <div class="gm-tabs"><span class="on">Dashboard</span><span>Inventory <i>144</i></span><span>Action Center <i>12</i></span><span>Orders &amp; Sales</span><span>Platforms</span><span>Expenses</span><span>Reports</span><span>Settings</span><span>Guide</span></div>
        <div class="gm-body"><span></span><span></span><span></span><span></span></div>
        <span class="gm-n" style="left:3%;top:6%">1</span><span class="gm-n" style="left:52%;top:6%">2</span><span class="gm-n" style="right:6%;top:6%">3</span><span class="gm-n" style="left:3%;top:36%">4</span>
      </div>
      <ol class="g-legend"><li><b>1</b> Logo &amp; name</li><li><b>2</b> Sync status</li><li><b>3</b> Backup, reports, scan &amp; lock</li><li><b>4</b> Tabs</li></ol>`,
    colors: () => `<div class="g-sub">Color coding</div><div class="g-colors">
        <div style="--c:#2f8a57"><b>Sold</b><span>Done and counted</span></div>
        <div style="--c:#3f7fb5"><b>Fresh</b><span>Recently listed</span></div>
        <div style="--c:#c9952e"><b>Aging</b><span>Getting older (you set the days)</span></div>
        <div style="--c:#c2413b"><b>Stale</b><span>Needs action</span></div>
        <div style="--c:#8b9490"><b>Pending / other</b><span>Custom statuses</span></div></div>`,
    views: () => `<div class="g-sub">Three ways to look at it</div><div class="g-views">
        <figure><div class="gv gv-table"><i></i><i></i><i></i><i></i><i></i></div><figcaption><b>Table</b>Every column, spreadsheet-style. Best on a computer.</figcaption></figure>
        <figure><div class="gv gv-cards"><i></i><i></i><i></i><i></i></div><figcaption><b>Cards</b>Tap a card to open it; collapsed cards keep the name, photo, price and SKU.</figcaption></figure>
        <figure><div class="gv gv-gallery"><i></i><i></i><i></i><i></i><i></i><i></i></div><figcaption><b>Gallery</b>Big photos — tap one for its details. Inventory only.</figcaption></figure></div>
        <p class="g-small">Switch with the <b>View</b> buttons under the table. <b>Auto</b> uses cards on a phone and the table on a computer. ${go('inventory', '#invWrap + .resize-bar', 'Show me the switch')}</p>`,
    sheet: () => `<div class="g-split"><div class="g-sheet" aria-hidden="true"><div class="gs-ph"></div><div class="gs-r"><span class="gs-l w60"></span><span class="gs-l w40"></span><div class="gs-wf"><i style="width:90%"></i><i style="width:30%;background:#c2413b"></i><i style="width:60%;background:#2f8a57"></i></div><div class="gs-tl"><i></i><i></i><i></i></div></div></div>
        <div><div class="g-sub">The item details sheet</div><p>Click a gallery tile, a best seller, or the <b>ⓘ</b> button on any row. You get a big photo, all the facts, <b>where the money goes</b> (price → fees → cost → profit), a <b>price history</b> chart and a <b>timeline</b> of when it was bought, listed, repriced, relisted and sold — and by whom.</p>
        <p>From there: edit, mark sold, duplicate, print its QR label, packing slip or thank-you card, or add a photo.</p></div></div>`,
    bulk: () => `<div class="g-sub">Bulk actions</div><p>Tick the checkboxes on several rows and a bar appears at the bottom:</p>
        <div class="g-bulk"><span class="gb-n">3 selected</span>${['Mark sold…', 'Mark available', 'Change price…', 'Set category…', 'Set location…', 'Print labels', 'Packing slips', 'Thank-you cards', 'Refreshed', 'Duplicate', 'Delete'].map((x) => `<span>${x}</span>`).join('')}</div>
        <p class="g-small"><b>Change price…</b> does % off, $ off, a set price or % increase, with rounding — and every change goes into the item’s price history.</p>`,
    plats: () => `<div class="g-plats">${[['Poshmark', '#c2413b'], ['Depop', '#e0483e'], ['eBay', '#3f7fb5'], ['Mercari', '#6b6fa8'], ['Facebook', '#2f6fd1'], ['Vinted', '#1a9e95'], ['Amazon', '#e7a03c'], ['Etsy', '#e06a2c'], ['Grailed', '#333'], ['Whatnot', '#c9952e'], ['TikTok Shop', '#111'], ['Vestiaire', '#8a5a9e'], ['The RealReal', '#555'], ['StockX', '#2f8a57'], ['OfferUp', '#14a085'], ['Shopify', '#5e8e3e'], ['In person', '#6b7672']].map(([n, c]) => chip(n, c)).join('')}</div>`,
    kpi: () => `<div class="g-kpis" aria-hidden="true">${[['Gross sales', '$362', '#2f8a57', '▲ 12%'], ['Net profit', '$231', '#c9952e', '▲ 8%'], ['Items sold', '12', '#2a7a70', '▼ 2']].map(([l, v, c, d]) => `<div style="--c:${c}"><span>${l}</span><b>${v}</b><em class="${d[0] === '▲' ? 'up' : 'dn'}">${d}</em><svg viewBox="0 0 60 18"><polyline fill="none" stroke="${c}" stroke-width="2" points="0,14 10,12 20,13 30,8 40,9 50,4 60,5"/></svg></div>`).join('')}</div>
        <p class="g-small">Each tile shows the change against the previous period (▲ better, ▼ worse) and a 12-month sparkline.</p>`,
    printables: () => `<div class="g-prints" aria-hidden="true">
        <figure><div class="gp gp-label"><span class="qr"></span><span><b>SKU 159</b><i></i><i></i><em>$28.00</em></span></div><figcaption>QR label</figcaption></figure>
        <figure><div class="gp gp-slip"><span class="hd"></span><i></i><i></i><i></i><span class="ty">Thank you!</span></div><figcaption>Packing slip</figcaption></figure>
        <figure><div class="gp gp-card"><span class="l"></span><span class="r"><b>Thank you!</b><i></i><i></i><span class="qr"></span></span></div><figcaption>Thank-you card</figcaption></figure>
        <figure><div class="gp gp-rep"><span class="hd"></span><span class="k"><i></i><i></i><i></i><i></i></span><span class="bars"><i style="height:30%"></i><i style="height:70%"></i><i style="height:45%"></i><i style="height:90%"></i><i style="height:55%"></i></span></div><figcaption>PDF report</figcaption></figure></div>`,
    activity: () => `<ul class="acts g-acts" aria-hidden="true">
        <li class="act"><span class="av" style="--av:#c9952e">A</span><div class="act-t"><b>Andy</b> marked “Pleated Mini Skirt” sold for $28.00<span class="act-when">2 minutes ago</span></div><span class="g-btn sm">Revert</span></li>
        <li class="act"><span class="av" style="--av:#2a7a70">J</span><div class="act-t"><b>Jorge</b> changed the price of “Blue Tank Top” $18.00 → $14.00<span class="act-when">1 hour ago</span></div><span class="g-btn sm">Revert</span></li>
        <li class="act"><span class="av" style="--av:#c9952e">A</span><div class="act-t"><b>Andy</b> added “Y2K Denim Jacket”<span class="act-when">yesterday</span></div><span class="g-btn sm">Revert</span></li></ul>`,
    xlflow: () => `<div class="g-xl" aria-hidden="true">
        <div class="gx-item"><span class="gx-ph"></span><b>Y2K Denim Jacket</b><em>$42</em></div>
        <div class="gx-arrows"><i></i><i></i><i></i><i></i></div>
        <div class="gx-sites">${[['Poshmark', '#8c2f39', 1], ['Depop', '#d1492e', 1], ['eBay', '#3a6ea5', 1], ['Mercari', '#7b4fa0', 0]].map(([n, c, ok]) => `<span style="--c:${c}">${n}${ok ? ' ✓' : ''}</span>`).join('')}</div>
        <div class="gx-cap">1 item · copy-ready for each site · <b>3 of 4 live</b></div></div>`,
    layers: () => `<div class="g-layers" aria-hidden="true">${[['🔐', 'Encryption', 'locks everything'], ['☁️', 'Cloud sync', 'a live copy'], ['⬇', 'Backups', 'files you keep'], ['📸', 'Snapshots', 'automatic restore points'], ['↩️', 'Undo & revert', 'oops-proof']].map(([i, t, s], n) => `<div style="--n:${n}"><span>${i}</span><b>${t}</b><em>${s}</em></div>`).join('')}</div>`,
    keys: () => `<div class="g-keys">${[[k('Ctrl') + '/' + k('⌘') + ' + ' + k('Z'), 'Undo'], [k('Ctrl') + '/' + k('⌘') + ' + ' + k('Shift') + ' + ' + k('Z'), 'Redo (or ' + k('Ctrl') + ' + ' + k('Y') + ')'], [k('Tab'), 'Next cell'], [k('Enter'), 'Save the cell'], [k('Esc'), 'Cancel editing / close a window'], ['<b>Shift</b> + click header', 'Sort by a second column'], ['Drag a photo onto a row', 'Add a photo']].map(([a, d]) => `<div><span>${a}</span><em>${d}</em></div>`).join('')}</div>`
  };

  /* ---------- render ---------- */
  function block(x) {
    if (ILLUS[x.t]) return `<div class="g-block g-ill">${ILLUS[x.t]()}</div>`;
    const h = x.h ? `<div class="g-sub">${esc(x.h)}</div>` : '';
    if (x.t === 'steps') return `<div class="g-block">${h}<ol class="g-steps">${x.items.map(([t, d]) => `<li data-s><b>${t}</b><p>${d}</p></li>`).join('')}</ol></div>`;
    if (x.t === 'grid') return `<div class="g-block">${h}<div class="g-grid">${x.items.map(([i, t, d]) => `<div class="g-feat" data-s><span class="g-ico">${i}</span><div><b>${t}</b><p>${d}</p></div></div>`).join('')}</div></div>`;
    if (x.t === 'cards') return `<div class="g-block">${h}<div class="g-cards">${x.items.map(([i, t, d, g]) => `<div class="g-card2" data-s><span class="g-ico lg">${i}</span><b>${t}</b><p>${d}</p>${g || ''}</div>`).join('')}</div></div>`;
    if (x.t === 'note') return `<div class="g-note ${x.kind}" data-s><span>${x.kind === 'warn' ? '⚠️' : x.kind === 'good' ? '🛡️' : '💡'}</span><p>${x.html}</p></div>`;
    if (x.t === 'go') return `<div class="g-block g-gorow">${x.html}</div>`;
    if (x.t === 'faq') return `<div class="g-block g-faq">${x.items.map(([q, a]) => `<details data-s><summary>${q}</summary><p>${a}</p></details>`).join('')}</div>`;
    return '';
  }

  const READ_KEY = 'thrift-guide-read';
  const readSet = () => { try { return new Set(JSON.parse(localStorage.getItem(READ_KEY) || '[]')); } catch (_) { return new Set(); } };
  const saveRead = (s) => { try { localStorage.setItem(READ_KEY, JSON.stringify([...s])); } catch (_) { /* ignore */ } };

  function shell() {
    const read = readSet();
    return `<div class="guide">
      <header class="g-hero">
        <div class="g-hero-art"><img src="icons/brand-mark.png" alt=""><span class="g-spark s1">✦</span><span class="g-spark s2">✦</span><span class="g-spark s3">✧</span></div>
        <div class="g-hero-tx">
          <div class="g-kicker">The complete guide</div>
          <h2><span class="script">Welcome to Thriftaholics</span></h2>
          <p>Everything this app can do — from your first item to tax time — in ${CH.length} short chapters. Read it top to bottom, jump to what you need, or search.</p>
          <div class="g-hero-btns"><button type="button" class="g-tourbtn" data-tour>▶ Take the 60-second tour</button></div>
          <div class="g-search"><svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="6.5"/><path d="M20 20l-4.2-4.2"/></svg><input type="search" id="gSearch" placeholder="Search the guide — try “label”, “fees” or “backup”" autocomplete="off"><span id="gCount" class="g-count"></span></div>
        </div>
      </header>
      <section class="g-check" id="gCheck"></section>
      <div class="g-layout">
        <nav class="g-toc" id="gToc" aria-label="Chapters">
          <div class="g-toc-h">Chapters <span id="gReadCt"></span></div>
          ${CH.map((c, i) => `<a href="#g-${c.id}" data-toc="${c.id}" class="${read.has(c.id) ? 'read' : ''}"><span class="n" style="--c:${c.color}">${read.has(c.id) ? '✓' : i + 1}</span>${esc(c.title)}</a>`).join('')}
        </nav>
        <div class="g-main" id="gMain">
          ${CH.map((c, i) => `<article class="g-ch" id="g-${c.id}" data-ch="${c.id}" style="--c:${c.color}">
            <div class="g-ch-head"><span class="g-num">${String(i + 1).padStart(2, '0')}</span><span class="g-ch-ico">${c.icon}</span><div><h3>${esc(c.title)}</h3><p>${c.lead}</p></div></div>
            ${c.blocks.map(block).join('')}
            <div class="g-ch-foot"><button type="button" class="g-done ${read.has(c.id) ? 'on' : ''}" data-done="${c.id}">${read.has(c.id) ? '✓ Read' : 'Mark as read'}</button>${i < CH.length - 1 ? `<a class="g-next" href="#g-${CH[i + 1].id}">Next: ${esc(CH[i + 1].title)} →</a>` : '<a class="g-next" href="#g-start">Back to the top ↑</a>'}</div>
          </article>`).join('')}
          <div class="g-empty hidden" id="gNone">${Dash.empty('Nothing found', 'Try another word — or browse the chapters.', '🔎')}</div>
          <footer class="g-end"><img src="icons/brand-mark.png" alt=""><div><span class="script">Happy thrifting!</span><p>You can come back to this guide any time from the <b>Guide</b> tab.</p></div></footer>
        </div>
      </div>
    </div>`;
  }

  /* ---------- live setup checklist ---------- */
  async function checklist(root, ctx) {
    const c = await ctx();
    const items = [
      ['Protect your password', 'Add a hint or reset questions', c.recovery, 'settings', '#btnRecNew'],
      ['Add your logo', 'It goes on every printout', c.logo, 'dashboard', '#logoSlot'],
      ['Bring in your inventory', 'Import or add your first item', c.items > 0, 'inventory', '#btnImportXlsx'],
      ['Check your platforms', 'Hide the sites you don’t use', c.platformsTouched, 'platforms', '#platGrid'],
      ['Cross-list an item', 'Live on two or more sites', c.crossListed, 'inventory', '#invWrap'],
      ['Record a sale', 'Watch the celebration', c.sold > 0, 'inventory', ''],
      ['Make a backup', 'Keep a copy somewhere safe', c.backup, 'dashboard', '#btnExportJson'],
      ['Tell the app your name', 'For the activity history', c.name, 'settings', '#setYourName'],
      ['Add your shop link', 'For QR codes on slips & cards', c.shop, 'settings', '#setQrShop'],
      ['Turn on cloud sync', 'Recommended — the same shop on every device', c.sync, 'settings', '#cloudCard']
    ];
    const done = items.filter((x) => x[2]).length, frac = done / items.length;
    const R = 34, C = 2 * Math.PI * R;
    const box = root.querySelector('#gCheck');
    const collapsed = localStorage.getItem('thrift-guide-check') === 'min';
    box.classList.toggle('min', collapsed);
    box.innerHTML = `<div class="g-check-head">
        <svg class="g-ring" viewBox="0 0 80 80"><circle cx="40" cy="40" r="${R}" class="bg"/><circle cx="40" cy="40" r="${R}" class="fg" stroke-dasharray="${C}" stroke-dashoffset="${C * (1 - frac)}" transform="rotate(-90 40 40)"/><text x="40" y="45">${done}/${items.length}</text></svg>
        <div><h3>${done === items.length ? 'All set — you’re a pro! 🎉' : 'Your setup checklist'}</h3><p>${done === items.length ? 'Every step is done. The rest of this guide is here whenever you need it.' : 'These tick themselves off as you go. Click one to jump straight there.'}</p></div>
        <button type="button" class="g-min" data-min>${collapsed ? 'Show' : 'Hide'}</button></div>
      <div class="g-check-list">${items.map(([t, s, ok, v, sp]) => `<button type="button" class="g-ci ${ok ? 'ok' : ''}" data-go="${v}" data-spot="${sp}"><span class="tick">${ok ? '✓' : ''}</span><span><b>${t}</b><em>${s}</em></span></button>`).join('')}</div>`;
  }

  /* ---------- spotlight: jump into the app and point at something ---------- */
  function spotlight(sel) {
    if (!sel) return;
    setTimeout(() => {
      const el = document.querySelector(sel);
      if (!el) return;
      // a setting inside a closed Settings tile: open the tile first, then point at it
      if (!el.getClientRects().length && window.SetUI && SetUI.reveal(el)) { setTimeout(() => spotlight(sel), 60); return; }
      if (!el.getClientRects().length) return;
      el.scrollIntoView({ block: 'center', behavior: 'smooth' });
      const ring = document.createElement('div');
      ring.className = 'g-spot';
      document.body.appendChild(ring);
      const t0 = performance.now();
      const place = () => {
        if (!ring.isConnected) return;
        const r = el.getBoundingClientRect();
        ring.style.cssText = `left:${r.left - 8}px;top:${r.top - 8}px;width:${r.width + 16}px;height:${r.height + 16}px`;
        if (performance.now() - t0 < 3300) requestAnimationFrame(place);
      };
      place();
      setTimeout(() => ring.classList.add('out'), 2800);
      setTimeout(() => ring.remove(), 3400);
      // a click anywhere dismisses it early
      setTimeout(() => document.addEventListener('pointerdown', () => ring.remove(), { once: true }), 50);
    }, 160);
  }
  function goTo(view, spot) {
    const tab = document.querySelector(`.tab[data-view="${view}"]`);
    if (tab) tab.click();
    if (view === 'settings' && spot && /cloudCard/.test(spot) === false) { /* settings fields live in cards — scroll works the same */ }
    spotlight(spot);
  }

  /* ---------- search ---------- */
  function search(root, q) {
    q = q.trim().toLowerCase();
    let hits = 0;
    root.querySelectorAll('.g-ch').forEach((ch) => {
      const parts = ch.querySelectorAll('[data-s]');
      let any = !q || ch.querySelector('.g-ch-head').textContent.toLowerCase().includes(q);
      parts.forEach((p) => {
        const m = !q || p.textContent.toLowerCase().includes(q);
        p.classList.toggle('g-hit', !!q && m);
        p.classList.toggle('g-dim', !!q && !m);
        if (m && q) { any = true; hits++; if (p.tagName === 'DETAILS') p.open = true; }
      });
      ch.classList.toggle('hidden', !any);
      ch.querySelectorAll('.g-ill').forEach((x) => x.classList.toggle('hidden', !!q));
      const t = root.querySelector(`[data-toc="${ch.dataset.ch}"]`); if (t) t.classList.toggle('g-off', !any);
    });
    root.querySelector('#gNone').classList.toggle('hidden', !q || root.querySelectorAll('.g-ch:not(.hidden)').length > 0);
    root.querySelector('#gCount').textContent = q ? `${hits} match${hits === 1 ? '' : 'es'}` : '';
    root.querySelector('#gCheck').classList.toggle('hidden', !!q);
  }

  function updateReadCount(root) {
    const n = readSet().size;
    root.querySelector('#gReadCt').textContent = `${n}/${CH.length} read`;
  }

  /* ---------- public ---------- */
  let built = false, ctxFn = null, observer = null;
  Guide.render = (root, ctx) => {
    ctxFn = ctx;
    if (!built) {
      built = true;
      root.innerHTML = shell();
      updateReadCount(root);
      root.addEventListener('click', (e) => {
        if (e.target.closest('[data-tour]')) { if (window.Ext && Ext.startTour) Ext.startTour(true); return; }
        const g = e.target.closest('[data-go]');
        if (g) { e.preventDefault(); goTo(g.dataset.go, g.dataset.spot); return; }
        const d = e.target.closest('[data-done]');
        if (d) {
          const s = readSet(), id = d.dataset.done;
          if (s.has(id)) s.delete(id); else s.add(id);
          saveRead(s);
          const on = s.has(id);
          d.classList.toggle('on', on); d.textContent = on ? '✓ Read' : 'Mark as read';
          const t = root.querySelector(`[data-toc="${id}"]`); t.classList.toggle('read', on);
          t.querySelector('.n').textContent = on ? '✓' : CH.findIndex((c) => c.id === id) + 1;
          updateReadCount(root);
          return;
        }
        if (e.target.closest('[data-min]')) {
          const box = root.querySelector('#gCheck'); const min = !box.classList.contains('min');
          try { localStorage.setItem('thrift-guide-check', min ? 'min' : ''); } catch (_) { /* ignore */ }
          box.classList.toggle('min', min); e.target.textContent = min ? 'Show' : 'Hide';
          return;
        }
        const a = e.target.closest('a[href^="#g-"]');
        if (a) {
          e.preventDefault();
          const el = root.querySelector(a.getAttribute('href'));
          if (el) { const s = root.querySelector('#gSearch'); if (s.value) { s.value = ''; search(root, ''); } el.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
        }
      });
      root.querySelector('#gSearch').addEventListener('input', U.debounce((e) => search(root, e.target.value), 120));
      // highlight the chapter in view
      if ('IntersectionObserver' in global) {
        observer = new IntersectionObserver((ents) => {
          ents.forEach((en) => {
            if (!en.isIntersecting) return;
            root.querySelectorAll('[data-toc]').forEach((t) => t.classList.toggle('cur', t.dataset.toc === en.target.dataset.ch));
            const cur = root.querySelector('[data-toc].cur'); const toc = root.querySelector('#gToc');
            if (cur && toc.scrollWidth > toc.clientWidth + 4) toc.scrollTo({ left: cur.offsetLeft - 16, behavior: 'smooth' });
          });
        }, { rootMargin: '-30% 0px -60% 0px' });
        root.querySelectorAll('.g-ch').forEach((c) => observer.observe(c));
      }
    }
    checklist(root, ctxFn).catch((e) => console.error('guide checklist', e));
  };
  Guide.chapters = CH;
  global.Guide = Guide;
})(window);
