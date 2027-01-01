# Workflows: data first

The maintainer's request of 2026-12-29: "The flow of creating and editing a workflow can be much
simpler. It's still confusing to create a workflow, connect your data." This is the review's list:
100 changes to creating a workflow, connecting data and editing, with where each stands. Roadmap A21
is the item; [workflows.md](workflows.md) is what the code does.

**The finding.** Workflows is tool first: the reader picks a calculation, sees a sample answer, then
has to work out how their own file gets in. The proposal is data first: bring the file, see what it was
read as, choose what to work out, and get the steps already connected.

*Today* is what the app did on 2026-12-29, before the first three groups below were built. Items marked † were
also in the review of the whole Workflows page earlier that day. **Items marked ‡ change a decision
already made, and need the maintainer's yes.**

## The ten to do first

| # | What | Items | Status |
|---|---|---|---|
| 1 | Keep uploaded triangles connected | 1, 2 | Built 2026-12-29 |
| 2 | Never give a number the data doesn’t support | 3, 4 | Built 2026-12-29 |
| 3 | Say what happened to the file | 5, 7, 8 | Built 2026-12-29 |
| 4 | Ask for the data first | 13, 18 | Built 2026-12-30 |
| 5 | Show what the file was read as | 41, 42, 43 | Built 2026-12-30, with 44 |
| 6 | Read triangles as people keep them | 30, 31, 32 | Built 2026-12-30 |
| 7 | Choose a goal and get every step | 14 | Built 2026-12-30 |
| 8 | Offer your file first, and keep data in one place | 51, 55 | Item 51 built 2026-12-30, 55 proposed |
| 9 | Swap the popup for a line that says what changed | 53, 77 | Proposed |
| 10 | Put the answer at the top | 87 | Proposed |

## All 100

### Wrong answers

| # | Change | Today | Proposed | Kind | Status |
|---|---|---|---|---|---|
| 1 | Keep an uploaded triangle connected | The step says “You changed the rows of Cumulative triangle, so it no longer follows clean.csv”, though nobody touched it. The file’s “300” is text and the step’s 300 is a number, and the two are compared as text. | Compare triangles cell by cell, as numbers. | Foundational, small | Built |
| 2 | Make a replaced file reach every step | I replaced q3.csv with q4.csv. The factors stayed at 2.14 and 1.91 beside the words “Uses q4.csv”. They should be 1.50 and 1.20. | Fix it with item 1, and test that a new file changes the answer. | Foundational, small | Built |
| 3 | Ask when a column’s name doesn’t match | A file with Accident Year, Age and Paid went into Chain Ladder with Age as Latest and Paid as CDF. It gave an ultimate of 88,800 and no warning. | Match by name only. Where no name matches, leave the input Missing and ask which column it is. | Foundational, medium | Built |
| 4 | Never show sample results beside your file | When a file isn’t recognised, the next step shows the tool’s own sample result (1.52 · 1.09 · 1.03) in its place. | Leave the result blank until the step uses your data, and say what it is waiting for. | Foundational, medium | Built |
| 5 | Leave out a Total row | A Total row is read as another accident year. The factors became 1.54 and 1.02, where 2.14 and 1.91 are right. | Skip rows named Total, All or Sum, and say so. | Foundational, small | Built |
| 6 | Use one table for one input | Case Adequacy Adjustment took the same triangle as reported claims, paid claims and open claim counts. | Fill the best match and leave the others Missing. | Foundational, small | Proposed |
| 7 | Refuse a file it can’t read | A real Excel file was added as “35 rows · 7 columns” of unreadable characters. | Check the file’s first bytes and say “This is an Excel file. Save the sheet as CSV”, until Excel is read (item 27). | Foundational, small | Built |
| 8 | Say when a step took nothing from your file † | Chain Ladder added after a triangle uses none of it and says nothing about that. | “Chain Ladder needs Latest and CDF. clean.csv has neither. Add the 2 steps that work them out.” | Foundational, small | Built |
| 9 | Stop marking “Latest years: All” as a default number | It counts as something still to do, so a finished step never looks finished. Decision W5 already says a choice has no mark. | Treat it as a choice. | Minor, small | Proposed |
| 10 | Warn when a column can’t be right | Development factors of 300 and 550 are accepted. | Say “A CDF is usually near 1. This column runs from 300 to 1,050.” | Minor, small | Proposed |
| 11 | Name the column behind a missing value | “Row 3 of Origins is missing CDF” doesn’t say that CDF was matched to the 24 mo column. | “CDF uses the 24 mo column, which is blank for 2023. Choose another column.” | Minor, small | Proposed |
| 12 | Test the builder with real files | The browser test checks step names and the popup. It passes while the triangle is disconnected. | Upload clean, untidy and replaced files in the test, and check the numbers. | Foundational, small | Built |

### Starting

| # | Change | Today | Proposed | Kind | Status |
|---|---|---|---|---|---|
| 13 | Start with your data, then ask the question | The first screen asks “What do you want to work out?” and lists calculations. Your own file is the last thing on it. | Ask for the data first. Then offer what that data can answer. | Foundational, large | Built |
| 14 | Choose a goal and get every step it needs | An ultimate from a triangle takes three trips through Add a step, each closed by a popup. | “Ultimate claims” adds all three steps, linked to each other. | Foundational, large | Built |
| 15 | Offer only what the data can answer | Every calculation is offered, whatever is in the workflow. | Lead with the goals that are ready. Under them, the goals that need one more thing, and what it is. | Foundational, medium | Proposed |
| 16 | Name a start by its answer | “Start from a claims triangle” gives you Age-to-Age Factors. | “Ultimate claims”, “Annual trend”, “Bond price”. | Foundational, medium | Proposed |
| 17 | Ask for the triangle when a start says triangle | “Start from a claims triangle” never asks for one. It adds a step on sample numbers. | Open the file, paste and type choices straight away. | Foundational, small | Proposed |
| 18 | Put your data on the first screen of a phone | The box for your file sits under the search and three starts, partly past the fold. | Make it the first and largest thing on the page. | Foundational, small | Built |
| 19 | Remove the second Add a step † | An empty workflow has Add a step at the foot and the same search at the top. | Leave it out until there is a step. | Minor, small | Proposed |
| 20 | Make sample numbers a choice ‡ | Every tool arrives full of its own sample numbers, and you find out from small Default pills. | Offer “Try it with an example”. Mark the whole workflow once, with a “Use my data” button beside the mark. | Foundational, medium | Proposed |
| 21 | Name the workflow from its file and goal † | It stays “Untitled workflow” until you find the title menu. | “Ultimate claims, clean.csv”. | Minor, small | Proposed |
| 22 | Lead with starts for your exam | Everyone sees the same three. | The app knows the exam in focus. Show pricing, reserving or interest starts to match. | Minor, medium | Proposed |
| 23 | Show the shape a start takes | Nothing shows what a triangle file should look like. | A three-row picture beside each start. | Minor, small | Proposed |
| 24 | Remember your last starts † | The starts are the same on every visit. | Put your last two above the common ones. | Minor, small | Proposed |
| 25 | Run an old workflow on a new file | You duplicate it, find the file step, open it and replace the file. | “Use again with a new file” on the workflow’s card. | Foundational, medium | Proposed |
| 26 | Take a file on the library page | A file can only be added once a workflow is open. | Dropping or choosing a file in the library starts a workflow with it. | Minor, small | Proposed |

### Bringing data in

| # | Change | Today | Proposed | Kind | Status |
|---|---|---|---|---|---|
| 27 | Read Excel files † | Only .csv, .tsv and .txt are read. The app can write Excel but has no reader. | Read .xlsx, and ask which sheet when there is more than one. | Foundational, medium | Proposed |
| 28 | Give Paste a box to paste into | Paste asks to read the clipboard. When the browser refuses, it says to use your keyboard, which a phone doesn’t have. | Open a text box. Pasting into it always works. | Foundational, small | Proposed |
| 29 | Say “Choose a file” on a phone | The box says “Drop a CSV here” on a screen where nothing can be dropped. | Show the drop wording only with a mouse. | Foundational, small | Built |
| 30 | Read ages written as “12 mo” or “Dev 1” | A triangle is recognised only when each header is a bare number. | Read the number out of the header. Ask for the months when the headers count periods. | Foundational, small | Built |
| 31 | Read a triangle stored as a list | Accident Year, Age and Paid in three columns isn’t seen as a triangle. | Turn it into one, and show the result before it is used. | Foundational, medium | Built |
| 32 | Skip title rows | A title above the headers is taken as the headers, and nothing connects. | Find the first row that looks like headers. | Foundational, small | Built |
| 33 | Offer to build the triangle from a claim listing | A listing’s columns map correctly, but you have to know that Triangle from Claim Listing exists. | “This is a claim listing. Build a triangle from it.” | Foundational, medium | Proposed |
| 34 | Take several files at once | Files are chosen one at a time. | Let the chooser take several, and add each as its own table. | Minor, small | Proposed |
| 35 | Give typing a proper grid ‡ | Typing your own triangle starts in the sample’s cells, at the sample’s size. | Ask how many years and ages, then show a blank grid that takes a pasted block. | Minor, medium | Proposed |
| 36 | Take a dropped file anywhere on the page | A drop works only on the box. | Make the whole page the target while a file is over it. | Minor, small | Proposed |
| 37 | Say where the file goes † | Nothing says that an uploaded file is kept in your browser. | “Kept on this device” beside the file button. | Minor, small | Proposed |
| 38 | Offer a blank file to fill in | A reader without a file in the right shape has nowhere to begin. | “Download a blank triangle” beside Choose a file. | Minor, small | Proposed |
| 39 | Use part of a sheet | The whole file is one table, so a sheet with two tables can’t be used. | Let the reader mark the rows and columns to use. | Minor, medium | Proposed |
| 40 | List tables that are already here | Adding data always means a new file, even when another workflow has it. | Show files from your other workflows under Choose a file. | Minor, small | Proposed |

### Checking the data

| # | Change | Today | Proposed | Kind | Status |
|---|---|---|---|---|---|
| 41 | Say what the file was read as | A file’s row says “3 rows · 4 columns”. | “A claims triangle. 3 accident years, ages 12 to 36”, with a picture of it, before any step is added. | Foundational, medium | Built |
| 42 | Say what was left out | No rows are skipped today, so nothing is reported. | “Left out the title and the Total row”, with a way to put them back. | Foundational, small | Built |
| 43 | Ask whether claims are paid or reported | Nobody asks. Chain Ladder starts on Reported. | Ask once, beside the triangle. Carry the answer to every step that has the choice. | Foundational, small | Built |
| 44 | Check that the triangle is cumulative | A triangle of yearly amounts has the same headers and is read as cumulative. | When amounts fall along a row, ask, and offer to add them up. | Foundational, small | Built |
| 45 | Show values beside each column choice | Matching a column means picking a name from a menu, with no sight of what is in it. | Put the first three values under each choice. | Foundational, small | Proposed |
| 46 | Let the reader correct the reading | When the app doesn’t see a triangle, its Triangle box is switched off and there is no way on. | “Not right? Tell us what this is”: triangle, claim listing, list of amounts, something else. | Foundational, small | Proposed |
| 47 | Mark cells that couldn’t be read | A blank and “n/a” look the same in a step. | Outline the cell in the preview and say how it was read. | Minor, small | Proposed |
| 48 | Ask for the units once † | No figure says whether it is dollars or thousands. | Ask beside the preview, and print it next to the answer. | Minor, small | Proposed |
| 49 | Remember how a file was matched † | Next quarter’s file with the same headers is matched from nothing. | Reuse the last choices for the same headers, and say so. | Minor, medium | Proposed |
| 50 | Show a total to check against | Nothing helps you confirm that the file came in whole. | “Latest claims add up to 2,550”, to compare with your own sheet. | Minor, small | Proposed |

### Connecting

| # | Change | Today | Proposed | Kind | Status |
|---|---|---|---|---|---|
| 51 | Offer your own file first | With a file above it, a Default triangle offers one button: “Add Triangle from Claim Listing”. | “Use clean.csv” first. Adding a step comes second. | Foundational, small | Built |
| 52 | List every file, including ones that don’t fit | A file that wasn’t recognised isn’t offered or mentioned. | Show it with the reason and a fix: “notes.csv wasn’t read as a triangle. Check it.” | Foundational, medium | Proposed |
| 53 | Replace the popup with a line † | Each step that links itself opens a “filled in” popup you have to close. | Say it in the step: “Uses clean.csv”, with Undo, and carry on. | Foundational, medium | Proposed |
| 54 | Show each input as one row | An input’s value, source and buttons sit in different places, under the table. | One row each: its name, where it comes from, and a tap to change it. | Foundational, medium | Proposed |
| 55 | Keep the data in one place | A file is a step among the others, so replacing it means finding its row and opening it. | A data row at the top of the workflow, with its files and Replace. | Foundational, medium | Proposed |
| 56 | Say which inputs a tool can’t do without | Every input looks equally important. | Put the ones it needs first. Keep the rest under “More choices”. | Foundational, small | Proposed |
| 57 | Put a button on the file’s own page | An open file says “Add a calculation, then choose which columns fill it”, with nothing to press. | “Choose what to work out”, right there. | Foundational, small | Proposed |
| 58 | Explain a choice that is switched off | The Triangle box is greyed without a reason. | “Needs one row for each accident year and one column for each age.” | Minor, small | Proposed |
| 59 | Put the best match at the top of a menu | Columns are listed in the file’s order. | List columns whose names match first, and choose one only when it is the only match. | Minor, small | Proposed |
| 60 | Choose a column by tapping it | The table and the column menus are apart. | Tap a column’s header and choose “Use as paid claims”. | Minor, medium | Proposed |
| 61 | Undo a link | Undo appears after a removal or in the popup, and only until you do something else. | Every change of source can be undone. | Minor, small | Proposed |
| 62 | Swap a tool and keep its data | Changing Chain Ladder for another method means deleting and linking again. | “Use another method” keeps each input both tools share. | Minor, medium | Proposed |
| 63 | Say what a new file is missing before it is used | A replacement without the old columns breaks its links after the fact. | “q4.csv has no Paid column. Which column is it?” before the swap. | Minor, small | Proposed |
| 64 | Ask once when two files both fit | One is taken without a question. | “Use q3.csv or q4.csv?”, with the choice kept for later steps. | Minor, small | Proposed |

### Adding steps

| # | Change | Today | Proposed | Kind | Status |
|---|---|---|---|---|---|
| 65 | Add the missing steps in one tap † | Chain Ladder offers Age-to-Age Factors and Development to Ultimate from two separate buttons. | “Add the 2 steps Chain Ladder needs.” | Foundational, medium | Proposed |
| 66 | Lead with the usual next step † | After a triangle, Case Adequacy Adjustment is first and Age-to-Age Factors is fifth. | Order by what usually comes next, held in a short list for each kind of result. | Foundational, small | Proposed |
| 67 | Say “Takes your triangle” † | “Fills 3 inputs” counts something the reader hasn’t seen yet. | Name what it takes. | Foundational, small | Proposed |
| 68 | Show three suggestions, then the rest | Six suggestions sit above a full list of kinds. | Three, then “All calculations”. | Minor, small | Proposed |
| 69 | Find tools by the problem | “how much to set aside” gives “No tools match”. | Add everyday phrases to each tool’s search words. | Minor, small | Proposed |
| 70 | Answer a search for “csv”, “excel” or “upload” | All three give “No tools match”. | Show Choose a file as the result. | Minor, small | Proposed |
| 71 | Offer three kinds of step ‡ | Add a step lists Source, Data, Calculation, Task, Judgment, Concept and Workflow. | Data, Calculation and Note. The others go inside those three. | Foundational, medium | Proposed |
| 72 | Print tool names in full | On a phone the name is cut off to make room for “Fills 1 input”. | Put the second fact on its own line. | Minor, small | Proposed |
| 73 | Show the answer a step would give | You add a step to find out what it says. | Work it out in the list: “Chain Ladder, ultimate 5,113.64”. | Minor, medium | Proposed |
| 74 | Say where a new step will go | It goes after whichever step is open, and you learn that from a message afterwards. | “Add after Age-to-Age Factors”, with a way to change it. | Minor, small | Proposed |

### Editing

| # | Change | Today | Proposed | Kind | Status |
|---|---|---|---|---|---|
| 75 | Show only what can change † | The Reserve review with one step open is 1,596 px tall with 28 controls. | Inputs, choices and result. Everything else under More. | Foundational, medium | Proposed |
| 76 | Undo and redo every change † | Only a removal can be undone, for 8 seconds. | Undo and Redo in the header, for everything. | Foundational, medium | Proposed |
| 77 | Show what a change did † | A new number changes results below without a sign. | “IBNR 2,563.64 → 1,100.00”, where you made the change. | Foundational, small | Proposed |
| 78 | Put Note, Move and Delete under More † | All four controls show on every open step. | One More button in the step’s header. | Foundational, small | Proposed |
| 79 | Hide Move on a single step | Move up and Move down are both there and both switched off. | Show them once there is somewhere to move. | Minor, small | Proposed |
| 80 | Move the message off the buttons | “Added Age-to-Age Factors after…” covers Delete and Note on a phone. | Show it at the new step. | Minor, small | Proposed |
| 81 | Change a choice from the list | Latest years and the tail can be changed only inside an open step. | Print the choice on the step’s row and let a tap change it. | Foundational, medium | Proposed |
| 82 | Rename by tapping the title † | A tap opens a menu that holds the name box, Strict run, Duplicate and two ways to delete. | The title edits in place. The menu moves to a ⋯ button. | Minor, small | Proposed |
| 83 | Keep last quarter’s answer to compare | Replacing a file loses the old result. | “Was 2,563.64 with q3.csv” under the answer. | Minor, medium | Proposed |
| 84 | Duplicate a step | Trying two averages means building the step twice. | Duplicate in the step’s More, with its links. | Minor, small | Proposed |
| 85 | Explain Strict run in the reader’s words † | The name doesn’t say what it does. | “Hide results that use default numbers.” | Minor, small | Proposed |
| 86 | Move through cells like a spreadsheet † | Tab visits every control on the page. | Arrow keys and Enter move between cells. | Minor, medium | Proposed |

### Reading the answer

| # | Change | Today | Proposed | Kind | Status |
|---|---|---|---|---|---|
| 87 | Put the answer at the top † | The answer is in the last row, the same size as every other row. | The goal’s result, large, above the steps. | Foundational, medium | Proposed |
| 88 | Mark a result that rests on sample numbers † | On an untouched workflow, 2.14 and 1.91 are bold white. They come from step 1’s sample, and only step 1 is marked. | “From example data” under the figure, in every step that uses it. | Foundational, small | Proposed |
| 89 | Say when it’s finished † | “Still to do” goes away and nothing takes its place. | “Every number is yours.” | Foundational, small | Proposed |
| 90 | Turn each to-do into a button † | “Age-to-Age Factors: Latest years” names a place. | “Choose the triangle”. | Minor, small | Proposed |
| 91 | Show how the answer adds up | Ultimate and IBNR are printed without the latest claims. | “2,550 so far + 2,563.64 still to come = 5,113.64”. | Minor, small | Proposed |
| 92 | Print the file and date by the answer | The answer doesn’t say which data it used. | “From q4.csv, added 29 Dec”. | Minor, small | Proposed |
| 93 | Show one result on each row † | Some rows print two or three figures and wrap. | One headline. The rest is in the open step. | Minor, small | Proposed |
| 94 | Print claim amounts without decimals † ‡ | Claims read 5,113.64. | 5,114. Factors and rates keep their decimals. | Minor, small | Proposed |

### Words and phone layout

| # | Change | Today | Proposed | Kind | Status |
|---|---|---|---|---|---|
| 95 | Remove “0 steps” | An empty workflow counts its steps under the title. | Show the line once there is something to count. | Minor, small | Proposed |
| 96 | Fit the claim listing to a phone | Dates are cut to “2021-02” and headers break as “Clai/m”. | Set a width for each kind of column and let the table scroll sideways. | Minor, small | Proposed |
| 97 | Label the clipboard button † | On a phone, Run in Claude is an unlabelled clipboard that looks like Paste. | Give it a label, or move it into the ⋯ menu. | Minor, small | Proposed |
| 98 | Give step names the full width | A result can take 48% of the row, so “Triangle from Claim Listing” wraps to three lines. | Put the result under the name on a phone. | Minor, small | Proposed |
| 99 | Say “file”, then the kinds it can be | The buttons and messages say CSV. | “Choose a file”, with “Excel or CSV” under it. | Minor, small | Proposed |
| 100 | Keep one main button in reach | On a phone the next thing to do can be anywhere on a long page. | One button at the foot of the screen, named for the next thing. | Minor, small | Proposed |
