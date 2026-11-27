# The one-page checklist

Run it at the end of every project.

**It works**

- [ ] Normal inputs give correct answers, checked with a calculator or calendar
- [ ] Edge cases tried: empty, zero, negative, text, decimals, huge, boundaries
- [ ] A clear message for every bad input, and no private details in error messages
- [ ] Tests, or your test table, re-run after the last change
- [ ] No errors in the browser console (F12), and it works on a phone-sized screen with clear labels

**It's safe**

- [ ] No passwords, keys or other secrets in the code, the chat or anything shared
- [ ] User text shown with `textContent`, never `innerHTML`
- [ ] Every function, method and package is real (run it, or check MDN or the package's official site), or there are no packages at all
- [ ] Server projects: database commands use `?` placeholders, and input is checked on the server
- [ ] An AI security review was done, and the high-rated problems are fixed
- [ ] No real personal data was pasted into a chat

**It's yours**

- [ ] Clear names, short comments, no leftover debugging lines
- [ ] Your saved file is the latest working version, with a backup copy somewhere else
- [ ] You can explain every part of it, even the parts the AI wrote
