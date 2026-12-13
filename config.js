// ╔══════════════════════════════════════════════════════════════════════════════╗
// ║                   🔎  DISLIST · CUSTOMIZE EVERYTHING HERE  🔎                  ║
// ║                                                                              ║
// ║  This is the ONLY file you need to edit. Sections:                           ║
// ║     1. SERVER         5. GET MORE REACH    9. COLOURS & FONTS                ║
// ║     2. TOP BAR        6. FEATURED SERVERS 10. BACKGROUND                     ║
// ║     3. HOW IT WORKS   7. TEAM             11. ANIMATIONS                     ║
// ║     4. HOW TO SEARCH  8. FAQ + FINAL CARD 12. PAGE INFO                      ║
// ║                                                                              ║
// ║  RULES                                                                       ║
// ║  • Text goes inside quotes:        title: 'DisList',                         ║
// ║  • On/off switches are true/false: show: true,                               ║
// ║  • Numbers have no quotes:         count: 60,                                ║
// ║  • Lists are in [ square brackets ], items separated by commas.              ║
// ║  • Every line ends with a comma. Lines starting with // are notes.           ║
// ║  • Put *stars* around a word in a title to give it the highlight colour.     ║
// ║  • Broke something? The page shows a red box. Undo your last edit.           ║
// ║                                                                              ║
// ║  ICONS you can use anywhere it says icon:                                    ║
// ║    search users star sparkle rocket shield bot ticket gift megaphone bell    ║
// ║    handshake hash crown check clock chart book link heart globe discord      ║
// ╚══════════════════════════════════════════════════════════════════════════════╝
window.SITE = {

  // ══════════════════════════════════════════════════════════════════════════
  //  1. SERVER: the top of the page. Icon, members & online load live from the invite.
  // ══════════════════════════════════════════════════════════════════════════
  server: {
    invite: 'mkemP89q6y',           // DisList's invite code (the part after discord.gg/). Keep it never-expire
    name: 'DisList',                // shown in the top bar. '' = live server name
    icon: '',                       // '' = live server icon, or paste an image link
    badge: '{online} online · {members} members', // small live badge above the title. '' hides it
    title: 'Explore Discord *communities*',
    subtitle: 'Find your next server by size and category, or list yours for free. Reviewed by real moderators, bumped to the top every 5 hours.',
    searchDemo: [                   // typed into the fake search bar, one after another. [] hides it
      'anime servers',
      'giveaway servers 500+',
      'community 0–500',
      'youtube creators',
      'tiktok servers',
    ],
    buttons: [                      // url '' = the invite, '#how' / '#search' / '#reach' / '#faq' = jump there
      { label: 'Join DisList', icon: 'discord', url: '', style: 'solid' },
      { label: 'List your server', icon: 'ticket', url: '#how', style: 'ghost' },
    ],
    stats: [                        // value 'members' / 'online' = live
      { value: 'members', label: 'members' },
      { value: 'online',  label: 'online now' },
      { value: '5h',      label: 'bump cooldown' },
      { value: 'free',    label: 'to list' },
    ],
    marquee: ['Community', 'Gaming', 'Anime', 'Giveaway', 'YouTube', 'TikTok', 'SFW', 'Listing', 'Discord Server', 'Premium', 'Boosters', 'Partnerships'], // scrolling tags. [] hides it
  },

  // ══════════════════════════════════════════════════════════════════════════
  //  2. TOP BAR
  // ══════════════════════════════════════════════════════════════════════════
  nav: {
    links: [                        // section links in the top bar
      { label: 'How it works', url: '#how' },
      { label: 'Search', url: '#search' },
      { label: 'Reach', url: '#reach' },
      { label: 'FAQ', url: '#faq' },
    ],
    button: 'Join',                 // the button on the right. '' hides it
  },

  // ══════════════════════════════════════════════════════════════════════════
  //  3. HOW IT WORKS (shown as a timeline)
  // ══════════════════════════════════════════════════════════════════════════
  how: {
    show: true,
    eyebrow: 'list your server',
    title: 'How it *works*',
    subtitle: 'From set-up to the top of the list in four steps.',
    steps: [
      // url: '' = paste a Discord channel link to add an "open channel" link under that step
      { icon: 'ticket', title: 'Click List Now',    text: 'Hit the List Now button in #how-this-works and set your server up in seconds.', url: '', linkText: 'Open #how-this-works' },
      { icon: 'shield', title: 'Moderators review', text: 'Our moderators check your server follows the rules.', url: '', linkText: '' },
      { icon: 'bot',    title: 'The bot posts it',  text: 'Once approved, our bot posts it in the right category channel.', url: '', linkText: '' },
      { icon: 'rocket', title: 'Bump it',           text: 'Bump every 5 hours to jump back to the top. Premium servers are bumped automatically.', url: '', linkText: 'Open #bumps' },
    ],
    rulesTitle: 'Listing rules',
    rules: [
      'Must follow Discord ToS',
      'Must bump at least once a week to keep your listing up',
      'Must follow the server rules',
      'No @here or @everyone pings (the bot takes them down)',
    ],
  },

  // ══════════════════════════════════════════════════════════════════════════
  //  4. HOW TO SEARCH
  // ══════════════════════════════════════════════════════════════════════════
  search: {
    show: true,
    eyebrow: 'explore',
    title: 'How to *search*',
    subtitle: 'Searching for servers is meant to be easy. Use the tags below.',
    // ┌─ CHANNEL LINKS ──────────────────────────────────────────────────────┐
    // │ Paste a Discord link into any url: '' below and that item becomes    │
    // │ clickable. It opens the real channel/tag in Discord.                 │
    // │ How to copy a link: in Discord, long-press (phone) or right-click    │
    // │ (PC) the channel → Copy Link. It looks like:                         │
    // │   https://discord.com/channels/SERVER_ID/CHANNEL_ID                  │
    // │ For a forum TAG, open the forum, pick the tag, and copy that link.   │
    // │ Leave url: '' to keep an item not clickable.                         │
    // └──────────────────────────────────────────────────────────────────────┘
    sizeTitle: 'member-count',
    sizeUrl: '',                    // link to the #member-count channel (the green title chip)
    sizeText: 'Sort servers by how big they are.',
    sizes: [
      { name: '0–500',       url: 'https://discord.com/channels/1572989156261363845/1573423883472736297' },
      { name: '501–1,000',   url: 'https://discord.com/channels/1572989156261363845/1573423883472736297' },
      { name: '1,001–5,000', url: 'https://discord.com/channels/1572989156261363845/1573423883472736297' },
      { name: '5,000+',      url: 'https://discord.com/channels/1572989156261363845/1573423883472736297' },
    ],
    categoryTitle: 'category',
    categoryUrl: '',                // link to the #category channel (the green title chip)
    categoryText: 'Sorted by what type of server it is.',
    categories: [
      { name: 'Listing',        url: 'https://discord.com/channels/1572989156261363845/1573424415360946408' },
      { name: 'Community',      url: 'https://discord.com/channels/1572989156261363845/1573424415360946408' },
      { name: 'Discord Server', url: 'https://discord.com/channels/1572989156261363845/1573424415360946408' },
      { name: 'SFW',            url: 'https://discord.com/channels/1572989156261363845/1573424415360946408' },
      { name: 'Anime',          url: 'https://discord.com/channels/1572989156261363845/1573424415360946408' },
      { name: 'Giveaway',       url: 'https://discord.com/channels/1572989156261363845/1573424415360946408' },
      { name: 'YouTube',        url: 'https://discord.com/channels/1572989156261363845/1573424415360946408' },
      { name: 'TikTok',         url: 'https://discord.com/channels/1572989156261363845/1573424415360946408' },
    ],
    channelsTitle: 'more channels',
    channels: [                     // shown like Discord channel rows
      { icon: 'star',      name: 'premium',       text: 'Premium servers are posted here.',      url: 'https://discord.com/channels/1572989156261363845/1573424568633393225' },
      { icon: 'sparkle',   name: 'boosters',      text: 'Servers where a member boosted DisList.', url: 'https://discord.com/channels/1572989156261363845/1573424631405092884' },
      { icon: 'megaphone', name: 'promote-here',  text: 'Promote anything.',                     url: 'https://discord.com/channels/1572989156261363845/1573425179583844464' },
      { icon: 'handshake', name: 'partnerships',  text: 'Partner with DisList.',                 url: 'https://discord.com/channels/1572989156261363845/1573797635545104474' },
      { icon: 'rocket',    name: 'bumps',         text: 'Bump your listing back to the top.',    url: '' },
      { icon: 'bell',      name: 'notifications', text: 'Get pinged for bumps.',          url: 'https://discord.com/channels/1572989156261363845/1573452770307219557' },
    ],
    linkHint: 'tap a channel to open it in Discord', // small hint shown when any link is set. '' hides it
  },

  // ══════════════════════════════════════════════════════════════════════════
  //  5. GET MORE REACH
  // ══════════════════════════════════════════════════════════════════════════
  reach: {
    show: true,
    eyebrow: 'stand out',
    title: 'Get more *reach*',
    subtitle: 'Free for everyone, with extra spots for supporters.',
    tiers: [
      { icon: 'rocket',  name: 'Free',     tag: 'everyone',
        perks: ['Listed in your category', 'Bump every 5 hours', 'Reviewed by moderators'] },
      { icon: 'sparkle', name: 'Boosters', tag: 'thank you', highlight: false,
        perks: ['Everything in Free', 'Posted in the boosters channel', 'When a member of your server boosts DisList'] },
      { icon: 'star',    name: 'Premium',  tag: 'best', highlight: true,
        perks: ['Everything in Free', 'Posted in the premium channel', 'Auto bump, no need to bump yourself', 'Ask staff for details'] },
    ],
    extras: ['Giveaways', 'Staff applications', 'Partnerships', 'Promote here'], // chips under the cards. [] hides them
  },

  // ══════════════════════════════════════════════════════════════════════════
  //  6. FEATURED SERVERS: live cards from invites. [] hides the section.
  // ══════════════════════════════════════════════════════════════════════════
  featured: {
    show: true,
    eyebrow: 'featured',
    title: 'Featured *servers*',
    subtitle: 'Some of the communities on DisList.',
    joinText: 'Join',
    list: [
      // { invite: 'abc123', tag: 'Community' },
      // { invite: 'xyz789', tag: 'Gaming' },
    ],
  },

  // ══════════════════════════════════════════════════════════════════════════
  //  7. TEAM: [] hides the section. id = Discord user ID (avatar loads live if they are in discord.gg/lanyard).
  // ══════════════════════════════════════════════════════════════════════════
  team: {
    show: true,
    eyebrow: 'team',
    title: 'Meet the *team*',
    subtitle: 'The moderators reviewing your listings.',
    members: [
      // { id: '', name: 'Name', role: 'Owner', avatar: '' },
      // { id: '', name: 'Name', role: 'Moderator', avatar: '' },
    ],
  },

  // ══════════════════════════════════════════════════════════════════════════
  //  8. FAQ + FINAL CARD
  // ══════════════════════════════════════════════════════════════════════════
  faq: {
    show: true,
    eyebrow: 'questions',
    title: 'Good to *know*',
    items: [
      { q: 'Is listing my server free?', a: 'Yes. Set your server up with the List Now button and our moderators will review it.' },
      { q: 'How do I list my server?', a: 'Join DisList, go to #how-this-works and click List Now. Once a moderator approves it, the bot posts it.' },
      { q: 'How often can I bump?', a: 'Every 5 hours. Bumping moves your listing back to the top, and you need to bump at least once a week to keep it up. Premium servers are bumped automatically.' },
      { q: 'Why was my listing taken down?', a: 'Usually it wasn\'t bumped for over a week, it broke Discord ToS or the server rules, or it had @here / @everyone pings.' },
      { q: 'How do I find a server?', a: 'Use the member-count channels to pick a size, or the category channels to pick a type, like Anime, Giveaway or Community.' },
      { q: 'Can I join the staff team?', a: 'Yes! DisList has staff applications. Join the server and check the staff application channel.' },
    ],
    cta: {
      show: true,
      title: 'Grow anything *fast*',
      text: 'Join DisList and list your server in seconds.',
      button: 'Join DisList',
    },
  },

  // ══════════════════════════════════════════════════════════════════════════
  //  9. COLOURS & FONTS (matched to the DisList icon)
  // ══════════════════════════════════════════════════════════════════════════
  theme: {
    accent: '#55ba62',              // icon green (buttons, icons)
    accent2: '#2b6e3a',             // deep icon green (gradients)
    highlight: '#e5fef3',           // mint white from the icon stripes (*starred* words)
    background: '#070a09',
    card: '#0e1310',
    text: '#f3fbf6',
    muted: '#8b9a91',
    radius: 18,                     // corner roundness in px
    font: 'Plus Jakarta Sans',      // any Google Font
    headingFont: 'Plus Jakarta Sans',
  },

  // ══════════════════════════════════════════════════════════════════════════
  //  10. BACKGROUND: a slowly drifting "community network"
  // ══════════════════════════════════════════════════════════════════════════
  background: {
    network: { show: true, count: 60, linkDistance: 140, speed: 1, mouseLinks: true },
    grid: true,                     // faint grid lines
    glow: true,                     // green glow at the top
  },

  // ══════════════════════════════════════════════════════════════════════════
  //  11. ANIMATIONS
  // ══════════════════════════════════════════════════════════════════════════
  animations: {
    entrance: true,                 // sections slide in as you scroll
    countUp: true,                  // numbers count up
    marquee: true,                  // tags scroll sideways
    clickRipple: true,              // a ring pops where you click
  },

  // ══════════════════════════════════════════════════════════════════════════
  //  12. PAGE INFO
  // ══════════════════════════════════════════════════════════════════════════
  meta: {
    title: 'DisList · Explore Discord Communities',
    footer: '© DisList · Explore Discord Communities',
  },
};
