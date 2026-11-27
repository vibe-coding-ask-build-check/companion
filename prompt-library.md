# Vibe Coding: Ask, Build, Check: prompt library

Every prompt from this book, sorted by the job you're doing. Copy one, fill in the brackets, send. The same prompts are in Part V of the book.

### Build a page

**The payday prompt** (Chapter 2). Your first build. Notice it says what the page is, how it looks and what happens when you click, then asks for one HTML file.

> Build me a one-page website that counts down the days until my next payday. I get paid on the 15th of every month. Use a dark background with bright green numbers, a title with money emojis, the number of days in huge bold text in the middle, and the date of my next payday underneath. Add a button labelled "Hold the line" that turns the background green and shows an encouraging message when I click it. Put everything in one HTML file so I can save it and open it in my browser.

**The Recipe Card example** (Chapter 3). Dish, Diner, Ingredients, Presentation, Kitchen rules, all in one message.

> Build a to-do list web page I'll use on my phone before work. It needs a text box to type a task, an Add button, and a list of tasks underneath. Each task has a round tick box: when I tap it, the task fades and gets a line through it. Add a "Clear finished" button at the bottom. Keep it clean and calm: soft green and white, big text that's easy to tap. Put everything in one HTML file and add short comments in the code explaining each part.

**The Build template** (Chapter 8)

> I'm [your level]. Build [what it is] for [who it's for]. It should [list of behaviours]. Look and feel: [style]. Rules: [one HTML file / no libraries / add comments]. Before coding, list any questions you have about what I want.

**The Plan template** (Chapter 8), for anything bigger than one page

> I want to build [project]. Don't write code yet. Break it into 5 to 8 small steps I can build and test one at a time, in order. For each step, tell me what I should be able to see working when it's done.

### Fix something broken

**The Paste-Explain-Fix routine** (Chapter 9). Copy the evidence, ask why, predict the fix, change one thing, test, note it in your bug journal. The prompt for step 2:

> I'm learning JavaScript. Here's my code: [paste]. When I run it, I get this error: [paste exact error]. I expected [what you expected]. Explain in plain English what the error means and what's causing it. Don't give me the fixed code yet.

Then, for step 4:

> Show me only the line that needs to change.

**Three strikes.** If a fix fails three times, start a new chat with your last working version and ask:

> What are three different possible causes of this, and how would I test each one?

### Ask for a change

**The one-change rule** (Chapter 2). Ask for one change at a time, and check the result after each. If you ask for five things at once and something breaks, you won't know which change caused it.

**The Change template** (Chapter 8)

> Here is my code: [paste]. I want to change it so that [new behaviour]. Only change [function or section]; keep everything else and my variable names the same. Show the complete updated [function / file]. Then tell me exactly what you changed and why.

### Check the AI's work

**The Explain template** (Chapter 8)

> Explain this code to someone who knows [what you know]. Go line by line for [the tricky part], and summarise the rest. Then ask me two questions to check I understood.

**The Review template** (Chapter 8)

> Review this code like a patient senior developer: [paste]. List up to 3 problems, most important first. For each, explain why it matters before suggesting a fix. Don't rewrite the whole thing.

**The edge-case prompt** (Chapter 10)

> Here's my function: [paste]. List 8 edge cases worth testing, then write them as calls to my check(label, actual, expected) function. Include what each should return and why.

**The security review** (Chapter 13)

> **Context:** I'm learning to code. This is my [what it is]: [paste]
>
> **Code:** Don't rewrite it yet.
>
> **Explanation:** Review it for security problems like a careful security engineer would. For each problem: name it, explain in plain English how someone could abuse it, and rate it high, medium or low. Then tell me which one to fix first.

### Ten prompts for any project

Short lines that work on anything you build. Most of them have already appeared in the chapters.

1. "Break this into smaller steps."
2. "Explain your plan before you write any code."
3. "Before you start, ask me up to 3 questions about anything unclear."
4. "Only change [X]. Keep everything else and my names the same."
5. "Show me only the lines that need to change."
6. "Explain this line by line for someone who knows [what you know]."
7. "What could be wrong with this?"
8. "Give me 5 edge cases to test, and what should happen for each."
9. "What are three different possible causes of this, and how would I test each one?"
10. "Sum up where we are: what works, what's left, and the code I should keep, so I can start a new chat."

> **The whole book in one line:** "Break this into smaller steps." Small asks, small changes, small checks. Every chapter comes back to it.
