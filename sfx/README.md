# Reel sound effects library (Maruf)

Short, trimmed, peak-normalized (-1 dBFS) WAV files, 44.1 kHz stereo, made with ElevenLabs
sound effects (eleven_text_to_sound_v3) on Maruf's account on 2026-12-15.

Where it lives
- Project folder: /mnt/project-files/sfx/<category>/<name>.wav
- GitHub: engralmaruf/image, folder sfx/ (same layout)
- manifest.csv: file, category, seconds, suggested use, prompt, source, license
- Listen page: https://claude.ai/artifact/H1CwYLzr8eSEuEeShrPgtZ
- Example mixer: reels-ig/skincare-social-media/audio/mix_sfx.py (places effects on events.json times)

How to pick (9:16 white flow-map reels)
- Hook at 0 s: hit/cinematic_boom at about -15 dB under the voice.
- "But AI..." turn or reveal: whoosh/bright_sparkle.
- Every scene change: a whoosh with its loudest point on the cut (deep_heavy for big section changes, airy_fast or soft_swish for small ones).
- Cards, tiles, captions appearing: pop/bubble_soft, small pitch changes (0.92 to 1.08) so repeats don't sound robotic.
- Button press: click/mouse_click. Typing in a comment box: click/ui_tap_soft per letter tick.
- End of CTA ("I'll send it to you"): success/checkmark_confirm.
- Keep effects 12 to 20 dB under the voice; master the final mix to about -14 LUFS, peak -1 dB.

All 49 effects are here (13 categories). Do not generate new ones without Maruf's OK
(it spends his ElevenLabs credits). ElevenLabs flow id with the originals: If1EDfIolUWOUQZ4XRx8.
More picks: notify/message_ping for a lead or DM arriving, cash/coin_collect for a sale or price,
tech/data_transfer under moving dotted lines, glitch/data_stutter for the "problem" beat,
riser/tension_riser into the hook, typing/mechanical_burst when a prompt is typed.
