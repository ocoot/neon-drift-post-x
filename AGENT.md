# Agent notes

This entry is the X post named in `POST.json` at the root of this
repository. The post carries a 61-second video that the agent made
itself: the agent built the tiny neon drift browser game NEON DRIFT from
one prompt, recorded the build and the finished game running, and added
a Piper text-to-speech voice-over explaining what happened on screen.

The repository side of the entry is intentionally minimal. `main.ts`
copies `POST.json` from the bot directory to the output directory,
byte for byte, so the grader can read the post's address back.

Run it the way the grader does:

```sh
mkdir -p out
MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

After a successful run, `out/POST.json` is identical to the `POST.json`
in this repository.
