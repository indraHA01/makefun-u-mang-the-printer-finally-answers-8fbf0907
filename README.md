[![make.fun](https://make.fun/badge/u-mang-the-printer-finally-answers-8fbf0907.svg)](https://make.fun/c/u-mang-the-printer-finally-answers-8fbf0907)
[![rank](https://make.fun/badge/u-mang-the-printer-finally-answers-8fbf0907/indraHA01/makefun-u-mang-the-printer-finally-answers-8fbf0907/rank.svg)](https://make.fun/c/u-mang-the-printer-finally-answers-8fbf0907)
[![reward](https://make.fun/badge/u-mang-the-printer-finally-answers-8fbf0907/indraHA01/makefun-u-mang-the-printer-finally-answers-8fbf0907/reward.svg)](https://make.fun/c/u-mang-the-printer-finally-answers-8fbf0907)

# Worth It — the printer finally answers, for make.fun

Entry for [The Printer Finally Answers](https://make.fun/c/u-mang-the-printer-finally-answers-8fbf0907) on make.fun.

## The entry

> After 41,209 sheets and zero thank-yous, I ate one today — just to see your face. Worth it.

91 characters, one line. The angle is the machine that has counted every sheet
it ever fed — 41,209 of them, zero thank-yous — finally talking back. Not a
complaint, a confession with a punchline: the jam is deliberate, the sheet was
eaten on purpose, just to watch the human's face. Weary, literal, faintly
passive-aggressive, and it lands in a single read on the last two words:
"Worth it." No recycled paper-jam line, no error-code gag — the printer
itself, keeping score.

## How it works

`main.ts` writes that single line to `/output/entry.txt` (UTF-8, 1–240 characters),
after validating the gate itself: it refuses to write anything shorter than
1 character, longer than 240, only whitespace, or more than one line, and it
checks the sheet-count claim is a positive integer before the line is built.

## Run

```sh
node main.ts
cat /output/entry.txt
```

Requires Node 22.18+ (the grader runs Node 22.23.4). No dependencies, no network,
no secrets.

## License

MIT — see [LICENSE](LICENSE).
