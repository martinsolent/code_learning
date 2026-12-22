# Learn a New Language

Five activities and a quiz that help students teach themselves a new programming language, starting from the Python, HTML, CSS and JavaScript they already know. The new language is Ruby, PHP, Java or Go, chosen once on the start page.

The idea is that most languages share the same few ideas, and the skill to build is spotting them and finding the spelling. The activities move from reading code, to predicting it, to translating it, to building a small program from an empty file.

## The path

| Page | File | What students do |
| --- | --- | --- |
| Start | `index.html` | Read the introduction, choose a language, watch the overview video |
| Guide | `guide.html` | Read how to learn a language: six questions, what carries over, documentation, using an AI tutor sensibly |
| 1. Rosetta Grid | `rosetta.html` | Write twelve basic ideas in Python, JavaScript and the new language. Four starter rows are marked |
| 2. Read It Cold | `cold.html` | Work out what a whole program is for, line by line, before running it |
| 3. Predict, Run, Explain | `predict.html` | Predict the output of short snippets where Python or JavaScript habits mislead |
| 4. Port It | `port.html` | Rewrite three working programs in the new language |
| 5. Same Tiny Project | `project.html` | Build a small program in stages, with an optional sixth stage that wraps the logic in a function |
| 6. Name That Language | `quiz.html` | Timed quiz on recognising a hundred languages by their syntax. `quiz-about.html` explains how to play |
| My notebook | `notebook.html` | All answers gathered into one Markdown document to copy or download |
| For lecturers | `lecturers.html` | Notes on how the parts build and how to use them in a module |

Each activity page has a short narrated set-up video with captions, and ends with a checkpoint listing what the student can now do.

## Running it

It is a static site with no build step and nothing to install. Open `index.html` in a browser to try it locally.

To put it on GitHub Pages:

1. Create a repository and upload everything in this folder, keeping the folders as they are.
2. In the repository, open Settings, then Pages.
3. Under Build and deployment, choose Deploy from a branch, select the `main` branch and the `/ (root)` folder, and save.
4. After a minute or so the site is at `https://<your-username>.github.io/<repository-name>/`.

## How it works

- Pages share `css/site.css` and `js/site.js`, which add the site bar, the set-up video, the checkpoint and the previous and next links.
- The chosen language is stored in the browser as `nl-lang` and read by every activity.
- Each activity saves its own work in `localStorage`, and also stores a Markdown copy that the notebook page gathers. Nothing is sent to a server, so there is nothing for a lecturer to collect or mark online. Students export their notebook to hand work in.
- The reference programs on each page were run with the real interpreters (Ruby, PHP, Java, Go, Node and Python) before inclusion.
- `videos/` holds an `.mp4`, a `.vtt` caption file and a `.jpg` poster for each page. Narration is a synthetic voice, so check names and technical terms.

## Adding a language

Each activity keeps its reference code in the page itself, so a new language means adding code for it to all five activity pages and its name to `js/site.js`. Run each reference program first so students are never shown code that does not work.

## Licence

No licence has been chosen yet. Add a `LICENSE` file before the repository is made public.
