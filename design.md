# Design rules

Text first, calm, one accent colour. The tokens are in `app/assets/css/base.css`.

## Type
Schibsted Grotesk for everything, one self-hosted variable file (`app/assets/fonts`).
Headings 700 with tight letter spacing, text 18px / 1.6. No all-caps labels.
Homepage sizes: headline 64px, projects and contact 40px, results 24px, text and section labels 18px, dates and technologies 16px. The first three shrink on phones.

## Colours
| | Light | Dark |
| --- | --- | --- |
| Page | #ffffff | #0c1729 |
| Text | #142542 | #eef3f9 |
| Secondary text | #52607a | #a5b3c8 |
| Accent | #0b7376 | #3fd0c9 |

The mode follows the system setting.
The accent is for links, results, the line and the appointments in the calendar.
The hero and the contact section are `#0b2f3f` with white text in both modes. Coral `#ff8a66` is only for buttons on it.

## Layout
Narrow left column for headings, dates and technologies, content next to it. Calm comes from space, not from boxes.
The result comes right after the project title, because many readers stop there.
The first two projects in Storyblok get the full story. The others are smaller and leave out the problem.
Only the booking project has a diagram, because the calendar explains something the text cannot.

One line connects the projects and jobs. Skills come from all projects, so they never sit on the line.

## Motion
CSS only. On load, a white bar reveals role and heading and the lines in the hero draw themselves. Scrolling draws the line, its tip at 70% of the screen height, and fills the calendar day by day.
All are off with `prefers-reduced-motion`. Browsers without scroll-driven animations show the finished line and calendar.

## Content rules
- Plain English, first person, no superlatives and no skill bars.
- No phone number, no internal project, customer, insurer or vendor names, no patient numbers.
- Nothing that suggests I am looking for a job.
- No cookies, tracking or requests to other servers.

`npm test` checks a part of these rules.
