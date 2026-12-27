# Design rules

Text first, calm, one accent colour. The tokens are in `app/assets/css/base.css`.

## Type
Schibsted Grotesk for everything, one self-hosted variable file (`app/assets/fonts`).
Headings 700 with tight letter spacing, text 18px / 1.6. No all-caps labels.

## Colours
| | Light | Dark |
| --- | --- | --- |
| Page | #ffffff | #0c1729 |
| Text | #142542 | #eef3f9 |
| Secondary text | #52607a | #a5b3c8 |
| Accent | #0b7376 | #3fd0c9 |

The mode follows the system setting.
The accent is only for links and the career line.
The top of the homepage uses the blue artwork with white text. It is darkened so the text keeps a contrast of at least 4.7:1.

## Layout
Narrow left column for headings, dates and technologies, content next to it. Calm comes from space, not from boxes.
The result comes right after the project title, because many readers stop there.
Only the booking project has a diagram, because the calendar explains something the text cannot.

The career line connects jobs and nothing else. Skills come from all projects, so they never sit on the line.

## Motion
Two animations, CSS only: a white bar reveals role and heading on load, and scrolling draws the career line.
Both are off with `prefers-reduced-motion`. Browsers without scroll-driven animations show the finished line.

## Content rules
- Plain English, first person, no superlatives and no skill bars.
- No phone number, no internal project, customer, insurer or vendor names, no patient numbers.
- Nothing that suggests I am looking for a job.
- No cookies, tracking or requests to other servers.

`npm test` checks a part of these rules.
