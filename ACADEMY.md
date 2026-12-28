# Majandusakadeemia: plain Estonian companion

The default view is `#/academy`. Its first decision is financing a home. Nine chapters link a house-funding gap to additional net earnings, a 30-day business test, an Estonian company’s cash flow and lawful tax planning. Sixteen short foundation lessons remain available at `#/academy/teemad`. The original course routes, lesson text, access gate and course progress storage are preserved.

## Maintained files

- `academy-data.js`: original Estonian explanations, worked examples, misconceptions, questions and official source links.
- `academy-models.js`: pure numerical teaching models. Tax scope is **2026**, ordinary working-age Estonian resident, no cross-border/residency exceptions.
- `academy.js`, `academy.css`: accessible responsive UI, seven interactive examples, eight-question check, local notes and independent progress.
- The original `app.js` routes `#/academy` to this companion. `index.html` loads its files. `sw.js` versions and caches them.

The README's separate private lesson-authoring repository was not available. These companion files are maintained here; a future upstream site build must retain the companion loading/routing/cache additions.

## Home-building learning path

- `wealth-content.js` contains the routes, sources, 30-day checklist, checkpoints and ten independent exam cases. `wealth.js` and `wealth.css` render the learning path. `practice-art.js` and `practice-data.js` supply graphics, extra examples and pre-reading predictions.
- `wealth-models.js` computes annuities, separate valuation, income and personal-budget constraints, the staged financing example, business-account proceeds, VAT, payroll, dividend distributions, compounding and borrowing exposure. The country exercise contrasts one layer of corporate taxation in Estonia, Finland and the US.
- The Studio model has no forecast until the learner confirms successful automated clipping in that session. There is no connection to Studio or to personal banking. The base examples are hypothetical. Financial form values stay in memory. Only learning status is stored under `tms.academy.practice.et.2`, independently of foundation quizzes, notes and the original course. Embedded references were checked on 28 December 2026.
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
