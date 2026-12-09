# Browsers

Which browser the agent uses for websites, and when it switches. How to behave on a logged-in site is a personal preference in `local/preferences/`.

## Built-in browser first

In the Claude desktop app, the Browser pane is the default for reading, research, previews, and any signed-in site that works there. It is separate from the person's own browsers, so each site needs signing in once.

## Claude in Chrome when the pane fails

Switch to [Claude in Chrome](https://claude.com/chrome) only when the pane cannot finish the task. Say which failure caused the switch, and return to the pane for the next task. Failures seen so far, each worked in Chrome:

- **Passkeys kept in the person's own browser or Apple Passwords.** The pane's sign-in ends with the passkey prompt cancelled. AWS console, 2026-10-08.
- **reCAPTCHA served from `www.recaptcha.net`.** After the page loads the pane cannot reach that host, and the form fails with "Could not connect to the reCAPTCHA service". A hosted web form, twice, 2026-10-19.
- **Media uploads on X.** The attached video shows "Ready" but never uploads, so Post stays disabled. 2026-10-23.
- **Image uploads in YouTube Studio.** Files picked in the pane's dialog never reach the channel. 2026-11-19; Chrome uploaded them through the extension's file upload.

Add a failure only once seen, with its date.

Some sites refuse both browsers as "not allowed due to safety restrictions", so switching does not help. Ask the person to read them and pass on what matters:

- **Reddit**, even signed in. 2026-11-19.
- **Amazon.** amazon.ca worked in Chrome on 2026-12-03 and was refused in both on 2026-12-07, when Chrome also refused amazon.in.

Claude in Chrome is Anthropic's extension. It works in new tabs of the person's real Chrome with their existing sign-ins, and recent Chrome on macOS can use passkeys from [Apple Passwords](https://developer.chrome.com/blog/passkeys-on-icloud-keychain). Setup is once per computer: install it from the Chrome Web Store, sign in with the same Claude account as the app, and follow the [setup guide](https://support.claude.com/en/articles/12012173-get-started-with-claude-in-chrome). If no browser is connected, ask the person to check that Chrome is open with the extension signed in, and do not retry in a loop.

The extension sees only its own tab group. To follow a page the person is working on, open it in that group and have them carry on there.

## Either way

- Passwords, passkeys, and one-time codes are the person's to enter.
- Read a page through its text, accessibility tree, or a screenshot, never by calling the page's own scripts. On 2026-10-09 that replaced a code editor and its unsaved text.
- Computer use can see a browser window but not click or type in it, so it substitutes for neither.
- Never drive the person's browser through AppleScript or similar scripting (`DECISIONS.md`).

Agents other than Claude Code follow the same order with their host's tools: an isolated browser first, the person's own only when it fails.
