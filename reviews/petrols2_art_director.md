# Petrol versions and week planner (art director)

## 1. Ranking
1. **petrol-deep (#1B4651 + warm neutrals).** It drops saturation from about 66% to about 50%. That saturation, not the hue, is what made petrol read "teal/techy", so this version reads as slate-petrol and finally sits calmly next to sand and brass.
2. **petrol-warm.** The warm text and charcoal band help, but the main is still the saturated teal, so the dark bands still buzz.
3. **petrol (original).** It is cool everywhere: teal bands, blue-black ink, blue-grey text.

## 2. Fixes for petrol-deep
- Dark-band surfaces still mix in pure white, which re-cools them. Mix in cream instead:
  - `--surface: color-mix(in srgb, #F7F3EC 7%, var(--main))`
  - `--card: color-mix(in srgb, #F7F3EC 12%, var(--main))`
- Mist: `color-mix(in srgb, var(--main) 8%, #F7F3EC)`. At 10% it still greys the section.
- Hairline between closing (petrol) and footer: `border-top:1px solid color-mix(in srgb,#F7F3EC 12%,transparent)`.

## 3. Planner: 7/10
It's a good idea: it makes "flexible homework" concrete, and it fits one screen on both phone and desktop. Fixes:
- **Feedback day:** the outlined "Lun" looks like a focus ring. Style it as a petrol tint (`color-mix(main 14%, card)`) with a small "feedback" label under the day name. Add a 3-item legend (Live / Tema / Feedback).
- **Edge cases:** picking Mar/Mie puts the feedback after the next Thursday session. Either disable Mie/Joi as homework days, or show "Feedback-ul vine după sesiunea următoare".
- **Desktop copy:** "Atinge ziua" → "Alege ziua" (a neutral verb).
- **Motion:** move the feedback marker with a 320ms `--ease-standard` slide or crossfade, so the "2 days later" relationship is seen, not just read.
- **Phone:** step descriptions wrap at about 270px despite room ("90 de minute de exemple pe / ecran"). Remove the `max-width` on `.step p` under 600px.

## 4. Broken
- **Pricing band:** a 3–4px brass outline frames the whole `#pret` section (above and below the band in desk_price). This is the `:focus-visible` ring on `tabindex="-1"` after the anchor jump. Fix: `section[tabindex="-1"]:focus{outline:none}`.
- **Pricing band:** with the guarantee box gone, the left column is about 450px of empty dark. Add one large line (Newsreader 24px, brass shield) under the subtitle, or vertically centre the left column.
