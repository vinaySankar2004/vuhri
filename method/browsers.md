# Browsers

Which browser the agent uses for websites, and when it switches. How to behave on a
logged-in site is a personal preference and lives in `local/preferences/`.

## Built-in browser first

In the Claude desktop app, the Browser pane in a Code session is the default. It is
separate from the person's own browsers, so each site needs signing in there once. Use it
for reading, research, previews, and any signed-in site that works there.

## Claude in Chrome when the pane fails

Switch to [Claude in Chrome](https://claude.com/chrome) only when the built-in browser
cannot finish the task. Say which failure caused the switch, and go back to the pane for
the next task. Failures seen so far:

- **A passkey kept in the person's own browser or Apple Passwords.** The pane cannot reach
  it, and the sign-in ends with a message saying the passkey prompt was cancelled. Seen on an
  AWS console sign-in, 2026-10-08; the same sign-in worked in Chrome.
- **reCAPTCHA served from `www.recaptcha.net`.** It loads with the page, then the pane can no
  longer reach that host, and the form refuses to submit with "Could not connect to the
  reCAPTCHA service". Seen twice on one hosted web form, 2026-10-19, while
  `www.google.com` stayed reachable; the same form submitted in Chrome.
- **Media uploads on X.** A video attached in the pane shows "Ready" but is never sent to X's
  upload server, so Post stays disabled. Seen 2026-10-23; the same post went out from Chrome.
- **Image uploads in YouTube Studio.** A banner and profile picture picked in the pane's file
  dialog never reached the channel, and Studio still showed the placeholders. Seen 2026-11-19;
  the same files went up from Chrome through the extension's file upload.

Add a failure to this list only when it has been seen, with its date.

Some sites are blocked in both browsers, so switching does not help. Ask the person to read
them and pass on what matters:

- **Reddit.** Both browsers refuse it as "not allowed due to safety restrictions", even when
  the person is signed in. Seen 2026-11-19.
- **Amazon.** Both browsers refuse amazon.ca the same way. It worked in Chrome on
  2026-12-03, signed in, and was refused in both on 2026-12-07; Chrome refused amazon.in
  the same day.

Claude in Chrome is Anthropic's extension. It works in new tabs of the person's real Chrome,
with the sign-ins they already have there. Recent Chrome on macOS can use passkeys saved in
[iCloud Keychain](https://developer.chrome.com/blog/passkeys-on-icloud-keychain), now Apple
Passwords. The person sets it up once per computer: install it from the Chrome Web Store,
sign in with the same Claude account the app uses, and follow Anthropic's
[setup guide](https://support.claude.com/en/articles/12012173-get-started-with-claude-in-chrome).
If no browser is connected, tell the person and ask them to check that Chrome is open with
the extension signed in. Do not retry in a loop.

The extension sees only its own tab group, not the person's other tabs. To follow a page
they are working on, open it in that group and have them carry on in that tab.

## Either way

- Passwords, passkeys, and one-time codes are the person's to enter.
- Read a page through its text, its accessibility tree, or a screenshot. Never call the
  page's own scripts to read it. On 2026-10-09 that replaced a code editor and its unsaved text.
- Computer use can see a browser window but not click or type in it, so it is no substitute
  for either browser.
- Do not drive the person's browser through AppleScript or similar scripting. The reason is
  in `DECISIONS.md`.

Agents other than Claude Code follow the same order with their host's tools: an isolated
browser first, the person's own browser only when the isolated one fails.
