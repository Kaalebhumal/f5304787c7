# Majandusakadeemia: plain Estonian companion

The default route `#/academy` introduces economics and marketing with an interactive café. No savings reports or personal financial inputs are required. The former home exercise is optional in `#/academy/katsed` and remains available by its original URL. The English course routes, lesson text, access prompt, cached lecture videos and previous learning records are preserved.

## Integrated curriculum

- `#/academy/oppekava` contains 15 subjects in five modules. `#/academy/turundusrada` groups the four marketing subjects. The same lessons are part of the full curriculum.
- The four subject files `study-micro.js`, `study-methods.js`, `study-macro.js` and `study-marketing.js` register the readings and 60 Estonian lessons into the array in `study-init.js`. Each lesson includes a solved example, numerical task, conceptual check and open-ended transfer exercise with a sample answer. `study.js` defines sequence, cross-links, feedback and search. `study-market.js` draws a supply and demand experiment. `study.css` is scoped to the academy.
- `study-exams.js` contains 28 different questions for five module assessments and a cumulative exam. The local key `ma.study.v1` stores completion, personal lesson notes, best assessment scores and project drafts in this browser. Device linking is optional. The project includes an editable teaching dataset, a separate Statistics Estonia investigation and a downloadable text report.
- No university credential is offered. The reading guide at `#/academy/allikad` identifies university curriculum references and external textbooks. The empirical assignment points to public data, which the learner retrieves independently.
- Run `node --test tests/*.test.cjs` to validate the models, curriculum, references between assessments and lessons, and offline asset list. The publishing source must retain the new files, CSS, script order, academy route and service worker cache manifest.

## Econometrics and the first module

The first twelve lessons now work through a photo studio, a stationery shop run by the same photographer and a station café. All 48 chapters in modules II–V now have full worked narratives, data tables, exercises and sources in each lesson’s real field. The searchable case library at `#/academy/juhtumid` uses those same records. Interactive comparisons accompany the Tartu bike-share passes, the minimum wage study, the Estonian government bond and the SEK/EUR example. The fifth chapter at `#/academy/andmed-1` has an interactive exercise on changing weights.

After the third module, `#/academy/okonomeetria` links eight chapters on statistical modelling and causal inference. `#/academy/econ-praktika` includes a separate replication exercise using a fictional dataset. Both data downloads and the calculation script are generated locally. Lesson numbers in the storage format remain stable. Eight new chapters follow the 60 original lessons and 20 seminars in storage, while their reading order is between modules III and IV.

## Applied seminars and assessment

Each of the five modules has twelve foundation lessons, four extended seminars, a short test and a written deliverable. See `#/academy/opijuhis` and `#/academy/seminarid`. The 20 seminars include 40 checked calculations and individual reasoning rubrics. `#/academy/seminar-12` includes the sensitivity exercise and CSV export. `#/academy/kirjalik` is a five-part written assessment. Its drafts stay local and can be downloaded separately. Results indicate exercise completion, with no university credit or independent certification.

## Cross-device study progress

Open the academy over HTTPS and use **Seo seadmed**. The first device needs a dedicated Supabase project and a private pairing code. Use `sync/index.html` to generate the code locally, keep it in a password manager and apply the generated setup once in that new project's SQL editor. Never publish the code or insert it in a URL. Enter the same code in the academy on each trusted device. This is separate from the public site's entry screen. Anyone with the pairing code can read and modify this profile, including written portfolio answers. As with all web storage, scripts sharing the same origin can access credentials stored in this browser. Disconnecting a device removes its saved code only. It does not revoke a copied code.

The original `academy_sync` endpoint accepts only the 176 completion flags, the best scores for the six assessments and a timestamped identifier of the last answered lesson. Merge is additive. The home link continues from that lesson or advances and wraps to the next unfinished one. The app checks at startup, on return, when going online, on new answers, and every 30 seconds in the visible academy. Reopen an offline device online to let it send pending results. Separate lesson notes, calculator inputs, research project drafts and legacy courses stay local. Offline transfer supports OP1 (core lessons), OP2 (including seminars), and OP3 (including econometrics), or a JSON progress backup.

Use a dedicated project and leave `academy_private` unexposed. The browser only accepts a publishable API key. The RPC runs with invoker rights. RLS checks the separate, function-scoped pairing key before the one row is locked. The anonymous role can only use the progress columns with a valid key. It cannot retrieve or replace the stored verifier. A rerun with a different secret fails rather than overwriting progress. Never add personalized SQL, actual device codes or credentials to this repository.

## Maintained files

- `academy-data.js`: original Estonian explanations, worked examples, misconceptions, questions and official source links.
- `academy-models.js`: pure numerical teaching models. Tax scope is **2026**, ordinary working-age Estonian resident, no cross-border/residency exceptions.
- `academy.js`, `academy.css`: accessible responsive UI, seven interactive examples, eight-question check, local notes and independent progress.
- The original `app.js` routes `#/academy` to this companion. `index.html` loads its files. `sw.js` versions and caches them.

The README's separate private lesson-authoring repository was not available. These companion files are maintained here; a future upstream site build must retain the companion loading/routing/cache additions.

## Optional business, tax and home-building exercises

- `wealth-content.js` contains the routes, sources, 30-day checklist, checkpoints and ten independent exam cases. `wealth.js` and `wealth.css` render the learning path. `practice-art.js` and `practice-data.js` supply graphics, extra examples and pre-reading predictions.
- `wealth-models.js` computes annuities, separate valuation, income and personal-budget constraints, the staged financing example, business-account proceeds, VAT, payroll, dividend distributions, compounding and borrowing exposure. The country exercise contrasts one layer of corporate taxation in Estonia, Finland and the US.
- The Studio model has no forecast until the learner confirms successful automated clipping in that session. There is no connection to Studio or to personal banking. The base examples are hypothetical. Financial form values stay in memory. Practice status is stored under `tms.academy.practice.et.2`, independently of foundation quizzes, notes and the original course. Embedded references were checked on 28 December 2026.
- The local, single-file preview is built from the new Estonian modules only. It embeds no private original lectures, videos, passwords or credentials. Links to the original courses use their existing access control.

## Verification

Run `node --test tests/*.test.cjs` for salary, donation eligibility/shared caps/tax capacity, settlement, break-even and inflation checks. Browser QA used an isolated disposable test entry with no user profile, tested all sixteen routes, original lesson navigation, mobile width, search, notes and the final check. The production gate is unchanged; the disposable test entry is not deployed.

Tax sources were read on **28 December 2026**:

- https://www.emta.ee/eraklient/maksud-ja-tasumine/tulu-deklareerimine/maksumaarad
- https://www.emta.ee/eraklient/maksud-ja-tasumine/maksusoodustused
- https://www.emta.ee/eraklient/maksud-ja-tasumine/maksusoodustused/maksuvaba-tulu-arvestamine
- https://www.emta.ee/eraklient/maksud-ja-tasumine/maksusoodustused/kingitused-ja-annetused
- https://www.emta.ee/eraklient/maksud-ja-tasumine/maksusoodustused/koolituskulu
- https://www.emta.ee/eraklient/maksud-ja-tasumine/maksusoodustused/taiendava-kogumispensioni-sissemaksed
- https://www.emta.ee/eraklient/maksud-ja-tasumine/tulu-deklareerimine/tulumaksu-tagastamine-ja-juurdemaksmine

The donation calculator estimates the **incremental reduction in annual income-tax liability**, not guaranteed cash back. It respects recipient eligibility, the combined donation/training cap, the income-percentage cap and remaining taxable income after the general allowance. It omits other deductions and foreign-tax credits. Actual refund/additional payment also depends on prepaid tax and other obligations.

## Applied courses and self-assessment

Open `#/academy/kursused` to see nine learning sequences. The course references at `#/academy/tu-vordlus` reflect public University of Tartu curriculum 2442 and course descriptions for the 2026 intake. This independent learning resource awards no credits. The academic descriptions are linked for comparison. No Moodle content or official exam solutions are included.

The 29 practicums include 123 numerical checks, 100 self-review criteria and data downloads. A practicum counts as complete after the calculations, a written decision and the learner's review. Each course has three variants of a formative assessment. The score covers only calculations. For review, compare the written decision with the sample and solicit external feedback.

`university-data.js` contains course plans, references and exercises. `university.js` renders the courses, assessment, simulations and portfolio. The existing 176 synchronised steps are unchanged. On the hosted site the same MA1 pairing automatically synchronises practicals and exam attempts. The app usually sends an edit after 650 ms without typing and checks visible course pages every ten seconds. An open page also checks on focus, return and reconnection. Wait for **Sünkroonis** before closing the last open tab. If offline, reopen that browser when online. The standalone HTML copy has no cloud connection. Export JSON from `#/academy/opimapp` for offline copies and before clearing browser storage. Import preserves existing answers unless the learner specifically selects replacements. Starting a new variant keeps the best score and replaces the last response for that course. Export the solution first to preserve it.

Run `node --test tests/*.test.cjs` before deployment. Both scripts must also be present in the entry page and service worker asset list.

### Portfolio transport

For an existing installation with the original progress RPC, apply `sync/portfolio.sql` once. For a fresh project `sync/setup.sql` already contains it. The separate `academy_portfolio` RPC uses the existing key and RLS policies and can only replace the encrypted box at the expected revision. The client remembers the last confirmed state, merges independent changes and keeps alternate submissions for review in the portfolio. There is no clock-based last-writer rule. Conflicting copies are also included in the separate portfolio backup. The OP3 progress backup excludes them.

The browser uses Web Crypto HKDF and AES-GCM with a fresh random IV, binding the revision and project to each upload. The database stores a ciphertext and a version. The service still receives the authentication secret on each HTTPS request. This protects stored content but does not hide it from the service operator. Protect the MA1 code, the local profile and exported files. The browser stores readable work in `ma.portfolio.v1`, alternates in `ma.portfolio.copies.v1` and the last confirmed snapshot in `ma.portfolio.ack.v1`. Unlinking preserves local work. No pairing or article credentials belong in the repository.
