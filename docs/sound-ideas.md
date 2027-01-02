# The desk's small sounds

A hundred and three cues, one per moment, each an object on the desk and held to the rules in [sound-design.md](sound-design.md): mistakes stay silent, every note is from C major's pentatonic, and metal is for what is rare (here, only Concept Craft's gold and silver medals). The recipes are `lib/soundDesk.ts`, spread into `SOUND_RECIPES`; the cue name in the table is the one to play or put in `data-sound`. Beside them is `fix`, a past mistake scribbled out before `correct` ticks the new answer (sound-design.md, The catalogue).

A cue whose moment the app doesn't have yet is kept, unwired: `partTurn` (every lettered part of a question is on one screen). A few are wired to the nearest real moment, noted under Where.

## Fixing mistakes

| # | Cue | Moment | Where | The object |
| --- | --- | --- | --- | --- |
| 1 | `eraseAnswer` | Answer changed before Check | Change answer on the question screen | An eraser rubbed over the old mark |
| 2 | `fixAgain` | A repeat offender fixed | A fix on a question under Missed more than once | Crossed out twice, then ticked |
| 3 | `fixesCleared` | To fix emptied | Results after Fix these N with nothing left to fix | The last eraser crumbs flicked off the page and one note |
| 4 | `dustOff` | A Forgotten concept revived | First right answer on a concept that decayed | One clear note of wood |
| 5 | `gradeFull` | Marked Full | Self-grading a written part Full | A quick pencil tick and one wooden note |
| 6 | `gradePartial` | Marked Partial | Self-grading a written part Partial | Half the tick, one short stroke and a knock |
| 102 | `gradeNone` | Marked None | Self-grading a written part None (added 2027-01-02) | One plain knock, neither up nor down |
| 103 | `cardAgain` | A card kept in rotation | Again on Flashcards (added 2027-01-02) | The card tapped back under the deck, two knocks falling |
| 7 | `gradeHint` | A grade suggested | GradeSuggestion outlines a button | A pencil tapped twice on the line |
| 8 | `checklistDone` | Checklist complete | Every point of an essay checklist ticked | A paperclip slid onto the sheet |
| 9 | `similarCard` | Try a similar one | The button after a miss | A second card laid beside the first |
| 10 | `fixStepDone` | Fix mistakes step done | Last question of the step in Today's session | The corrected page stamped |

## Today

| # | Cue | Moment | Where | The object |
| --- | --- | --- | --- | --- |
| 11 | `weekFlip` | A week scrolled | The week row on Today | The week's card tapped over |
| 12 | `strikeThrough` | A concept struck through | The done-reveal on Today's card | A ruler-straight pencil line |
| 13 | `goalReached` | Daily goal reached | XP crossing the goal, at the end of the quiz that crossed it | A rubber band snapped round the cards |
| 14 | `freezeUsed` | Streak freeze used | A missed day covered | A glass paperweight set on the day |
| 15 | `dayOff` | A day off booked | Study vacation in Your plan | A sticky note pressed on the calendar |
| 16 | `planRefresh` | Plan refreshed | Refresh plan | The calendar squared on the desk |
| 17 | `examDatePin` | Exam date set | When is your exam? | A pin pushed into cork |
| 18 | `dayPick` | A day picked | Tapping a day in the week row | A pencil point tapped on a square |
| 19 | `readingTick` | A reading ticked | The Read step | The reading ticked off in pencil |
| 20 | `newDay` | Midnight with the app open | The day rolling over | A tear-off calendar page torn |
| 21 | `examPassed` | Passed | How did the exam go? answered Passed | A certificate embossed |
| 22 | `resultsWait` | Waiting for results | The outcome notice put off | The envelope set down to wait |

## The session

| # | Cue | Moment | Where | The object |
| --- | --- | --- | --- | --- |
| 23 | `flagOn` | Question flagged | Flag in the More menu | A sticky tab pressed on the page edge |
| 24 | `flagOff` | Flag removed | Unflag | The tab peeled off |
| 25 | `quizBookmark` | Come back later | Leaving a quiz open | The book shut on its marker |
| 26 | `quizResume` | Return to quiz | The resume pill | The book opened where the marker was left |
| 27 | `partTurn` | Next part | A multi-part question's next lettered part | The next part's card tapped over |
| 28 | `ledgerOpen` | Spreadsheet opened | Open in spreadsheet | A heavy ledger opened flat on the desk |
| 29 | `cellStamp` | Cell inserted | Insert H3 under an answer box | A numbering stamp's wheel clicking round |
| 30 | `examSealed` | Practice Exam handed in | Finishing a Practice Exam | The paper's envelope pressed shut |
| 31 | `gradeReveal` | Estimated grade shown | The debrief's grade | The envelope torn open |
| 32 | `conceptDeal` | New concepts listed | Before a quiz, on the New concepts list: one card per question of the quiz, paced by `drawSchedule` (`lib/drawRun.ts`), unthrottled | One card dealt onto the desk |
| 33 | `mentionTab` | Concept tapped in a question | A concept-mention button | An index tab flicked |
| 34 | `infoCard` | Question info | Question info sheet | An index card set on the page |
| 35 | `fixUnderline` | To fix underlined | Each row of To fix on the results | A pencil underline |

## Learn

| # | Cue | Moment | Where | The object |
| --- | --- | --- | --- | --- |
| 36 | `pageStack` | A page stacked | A link followed in the concept popup | A second page set on the first |
| 37 | `pageCrease` | A page folded | The page behind folding to its title bar | Paper creased under a thumbnail |
| 38 | `listenPlay` | Listen started | Listen on a concept page | A pocket recorder's play key |
| 39 | `listenPause` | Listen paused | Pause in Listen | The key popping back up |
| 40 | `highlightSwipe` | Highlight jump | The reader scrolling to a mention | A highlighter's felt tip |
| 41 | `figureHide` | Figure hidden | Hide on a figure | The plate turned face down |
| 42 | `figureShow` | Figure shown | Show on a folded figure | The plate turned face up |
| 43 | `verifiedSeal` | Verified | Fact Check opened on a verified page | A notary's embosser |
| 44 | `reportSent` | Report sent | Report an issue, sent | The note dropped through the letterbox |
| 45 | `binderOpen` | Official syllabus opened | The exam page's syllabus button | A binder's rings snapped open |
| 46 | `pdfTurn` | PDF page turned | The PDF reader | The sheet's corner flicked and the page falling flat |
| 47 | `chapterTab` | Chapter crossed | Scrubbing past a chapter mark | A divider tab brushed |
| 48 | `diceRun` | Monte Carlo run | The distribution simulator's histogram | Wooden dice rattled and rolled |
| 49 | `sliderDetent` | Slider at a round value | A distribution parameter, or a tool's slider, landing on 1, 2, 5… | A slide rule's detent |
| 50 | `globeSpin` | Country changed | Get a copy's country row, and the Community and Jobs globe flying to a city | The ticks of a globe on its stand, slowing |

## Practice

| # | Cue | Moment | Where | The object |
| --- | --- | --- | --- | --- |
| 51 | `focusOn` | Focus mode on | Focus on Flashcards | A desk lamp's pull chain |
| 52 | `focusOff` | Focus mode off | Leaving focus mode | The chain pulled again |
| 53 | `countUp` | Count up | The plus on the quiz card | A thumb tally counter |
| 54 | `countDown` | Count down | The minus on the quiz card | The counter turned back |
| 55 | `diceDraw` | Questions drawn at random | Practice's count of 3, drawn | Dice tumbling from a cup |
| 56 | `deckSquare` | Today's deck done | The done screen of the Today deck | The deck squared: tap, tap, tap |
| 57 | `pencilUp` | Deck in Edit | Edit in the Deck popup | A pencil rolled into the hand |
| 58 | `paperSeal` | Past paper opened | Start Practice Exam on a sitting | The seal on the paper torn |
| 59 | `searchDrawer` | Search opened | Ctrl K, or the magnifier | The card drawer set down |
| 60 | `resultPull` | Result opened | Enter on a search result | The card lifted from the drawer |
| 61 | `cardsBanded` | Practice these N | The one search's Practice button | The cards squared and banded |

## Apply

| # | Cue | Moment | Where | The object |
| --- | --- | --- | --- | --- |
| 62 | `addingMachine` | Answer recomputed | A tool's answer card updating | An adding machine's crank: ka-chunk |
| 63 | `keypadKey` | Keypad digit | The value sheet's keypad | A desk calculator key |
| 64 | `keypadClear` | Keypad clear | Back to the default, on the value sheet | C pressed twice |
| 65 | `abacus` | Solve for switched | Bond Price's Solve for strip | Abacus beads slid across |
| 66 | `ledgerTab` | A figure from the bank | From… on a number field | A ledger's index tab flipped to |
| 67 | `pneumaticTube` | A value down a link | A workflow link carrying a figure | The canister dropped in the tube |
| 68 | `folderFlap` | Sub-workflow opened | Open on a sub-workflow step | A manila folder's flap |
| 69 | `cardPunch` | Column mapped | A CSV column onto a tool input | A card punched |
| 70 | `typewriter` | Code running | Run in a project's workspace | A burst of typewriter keys |
| 71 | `carriageReturn` | Clean run | Submission's clean run passing | The carriage knocking home, and its note |
| 72 | `paperclip` | Appendix added | The report's appendices | A paperclip on the bundle |
| 73 | `mailSlot` | Project submitted | Submit | A letter through the slot |
| 101 | `snip` | Clip taken | Letting go of the Clips box (added 2026-12-19) | A pair of scissors closing |

## You

| # | Cue | Moment | Where | The object |
| --- | --- | --- | --- | --- |
| 74 | `stickerPeel` | Sticker unlocked | StickerToast | Peeled off its backing and rubbed down |
| 75 | `albumPage` | Sticker book page | Opening the sticker book from You | A stiff album page creaking over |
| 76 | `pennant` | Promoted | The league's Monday rollover, promoted | A pennant pinned up, and one note |
| 77 | `nameCard` | League joined | Join on the league | The name card slotted into its holder |
| 78 | `lampSwitch` | Light or dark | The account menu's theme row | A desk lamp switched |
| 79 | `lockOpen` | Signed in | A password sign-in (a Google sign-in returns without a tap) | A key turned in a drawer lock |
| 80 | `lockShut` | Signed out | Sign out | The drawer locked behind you |
| 81 | `signature` | Name changed | Settings, your name | A fountain pen signature |
| 82 | `dateStamp` | Credit claimed | Your path, Add | A transcript date-stamped |
| 83 | `mapPin` | Credential chosen | Your path's credential view | A pin in the route map |

## Games

| # | Cue | Moment | Where | The object |
| --- | --- | --- | --- | --- |
| 84 | `medalGold` | Gold medal | Concept Craft | The brass desk bell, struck three times rising |
| 85 | `medalSilver` | Silver medal | Concept Craft | The bell once |
| 86 | `medalBronze` | Bronze medal | Concept Craft | A wooden fifth |
| 87 | `chairBack` | Board fitted | Fit on Craft's map buttons | The chair rolled back from the desk |
| 88 | `bubblePop` | Points off a line | Craft's points popping | A soap-bubble pop |
| 89 | `chairUp` | Someone arrives | Quiz Battle's lobby | A chair set down at the table |
| 90 | `regather` | Rematch | After a battle | The cards gathered and riffled |
| 91 | `cardReveal` | Draft card revealed | The draft, both hands in | A card turned face up with a tap |

## Classes, podcast and Tutor

| # | Cue | Moment | Where | The object |
| --- | --- | --- | --- | --- |
| 92 | `ballot` | Vote cast | A class's vote | A slip dropped in the ballot box |
| 93 | `gavel` | Vote decided | The sitting's leader decides | A gavel on its block |
| 94 | `noteSlide` | Chat message | A class's chat | A note set down in front of the other person |
| 95 | `shoulderTap` | The Tutor speaks | Its one line | Two light taps on the shoulder |
| 96 | `reelDown` | Episode over | The daily podcast's last clip | A tape reel spinning down |
| 97 | `tapeSkip` | Clip skipped | A chapter row in the podcast player (it has no Next) | The tape deck's skip key |

## Everywhere

| # | Cue | Moment | Where | The object |
| --- | --- | --- | --- | --- |
| 98 | `stickyNote` | A toast | Any toast at the foot (silent after `addToDeck`, which every toast follows today) | A sticky note slapped on the screen |
| 99 | `unerase` | Undo | An undo: turning Shuffle off on Flashcards, the one undo the app has | The scribble run backwards |
| 100 | `spineCrack` | First quiz ever | A new account's first finish | A new notebook's spine cracked open |
