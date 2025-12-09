# Local-First: Why I'm Moving My Data Off the Cloud

Last month, Evernote changed their free tier limits again. A few months before that, Google killed another product I relied on. A company whose name I don't even remember anymore shut down, taking three years of my notes with them.

I'm done.

Not with technology—I'm more invested in digital tools than ever. But I'm done treating the cloud as the default, done assuming that any service I depend on will exist next year, done accepting that my data lives on someone else's server at their discretion.

I'm going local-first. Here's why, and what that actually means.

## The Cloud's Broken Promises

The pitch for cloud computing was compelling: your data, everywhere, automatically synced, professionally backed up, accessible from any device. No more lost files. No more manual backups. No more "I left that document on my other computer."

And for a while, it worked. It still works, technically. But the promise came with fine print we ignored.

Your data is everywhere, but it's not really yours. It lives on servers you don't control, governed by terms of service you didn't read, subject to price changes, policy changes, and corporate priorities that have nothing to do with your needs.

Automatically synced—until the company decides that feature is too expensive, or they want to upsell you to a premium tier.

Professionally backed up—but you can't access those backups yourself. You're trusting that their systems work, that their security holds, that they won't lock you out.

Accessible from any device—as long as you have internet access and the service isn't experiencing an outage and you're not in a country where it's blocked.

## What Local-First Actually Means

Local-first is a design philosophy that inverts the cloud model. Instead of your data living primarily on remote servers with local copies cached for convenience, your data lives primarily on your devices with optional syncing to other devices or servers.

The distinction matters more than it might seem.

In a cloud-first world, if the service dies, your data is gone or trapped. In a local-first world, if the syncing service dies, you still have all your data—you just need to find another way to sync.

In a cloud-first world, you need internet access to get anything done. In a local-first world, you can work offline indefinitely; syncing happens when it's convenient.

In a cloud-first world, the company decides how long your data lives. In a local-first world, your data lives until you delete it.

## The Tools Exist Now

This isn't theoretical. A real ecosystem of local-first tools has emerged:

**Obsidian** stores your notes as plain Markdown files on your device. You can sync them however you want—iCloud, Dropbox, Git, or Obsidian's own sync service. But the files are always yours, always accessible, always portable.

**Standard Notes** offers end-to-end encrypted notes that sync across devices but remain fully functional offline and export to standard formats.

**Logseq** is an outliner and knowledge base that stores everything locally in plain text, with optional sync.

**Cryptomator** lets you encrypt any files before uploading them to cloud storage, so even if you use Dropbox or Google Drive, the provider can't read your data.

**Syncthing** synchronizes files directly between your devices without any central server at all. Your laptop and your phone talk to each other directly.

**Git** isn't new, but it's the ultimate local-first tool for text. Your entire project history lives on your machine, and you choose when and where to push it.

## My Current Setup

Here's what I've migrated to:

Notes live in Obsidian, stored in a folder synced via iCloud. This isn't perfectly local-first since iCloud is still a cloud service, but the files are plain Markdown. If Apple discontinued iCloud tomorrow, I'd move the folder somewhere else and lose nothing.

Passwords are in a local Keepass database, synced via Syncthing between my devices. No LastPass, no 1Password servers. My encrypted password file exists on my devices and nowhere else.

Important documents get encrypted with Cryptomator before going to any cloud storage. Even if Google Drive gets breached, those files are meaningless without my key.

Code and writing projects use Git, with GitHub as a backup but not a dependency. Everything works offline, and GitHub is just one possible remote among many.

Photos are the hardest. I'm still working on a good solution that doesn't involve paying for iCloud or Google Photos. Probably some combination of local storage and Syncthing with a NAS.

## The Tradeoffs Are Real

I won't pretend this is strictly easier than the cloud-first approach.

Setup takes more time. Cloud services are convenient precisely because someone else handles the infrastructure. Doing it yourself means learning tools, configuring sync, and troubleshooting when things break.

Some features disappear. Cloud services can offer real-time collaboration, powerful search, and AI features because your data is on their servers. Local-first tools are catching up, but there's still a gap.

Backup is your responsibility. If your laptop dies and you didn't set up proper sync or backups, your data dies with it. The cloud's professional backup was a genuine benefit.

Cross-device experience is sometimes rougher. Apple Notes "just works" across all my Apple devices. My local-first setup works, but it took effort to make it work.

## Why It's Worth It Anyway

Despite the friction, I keep coming back to the same reasons:

**Longevity.** Plain text files will be readable in fifty years. Evernote's proprietary format might not survive another decade. I'm betting on formats, not companies.

**Privacy.** I'd rather handle my own security than trust a company that has economic incentives to mine my data.

**Control.** I can switch tools without switching ecosystems. If a better note app comes out tomorrow, I move my folder and I'm done. No export process, no vendor lock-in, no begging for data liberation.

**Resilience.** My system works on an airplane, in a cabin without internet, during cloud outages. The number of times I've been unable to work because a cloud service was down is zero since making this switch.

## The Philosophical Bit

There's something deeper here about ownership in the digital age. We've been conditioned to think of digital services as products we buy, but they're really relationships we enter. And those relationships are unequal—the company can change terms, raise prices, or end the relationship whenever they want.

Local-first is a way of maintaining ownership. It's a recognition that data is valuable and that whoever controls it has power. I'd rather that be me.

This doesn't mean rejecting the internet or living in a bunker. I use cloud services all the time. I just try to make sure they're not the single point of failure, not the only place my data lives, not the foundation everything depends on.

The cloud is a good backup. It's a bad primary.

That's the shift. And once you make it, you start to wonder why we ever did it any other way.
