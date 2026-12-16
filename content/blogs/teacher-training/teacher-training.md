---
title: "When Teacher Training Doesn't Work"
date: 2026-06-04
subtitle: A large, industry-delivered training program for vocational teachers in Indonesia crowded out existing training and produced no gains in teacher knowledge or school quality.
draft: false
summary: "A rigorous experiment in Indonesia finds that an ambitious teacher training program had no measurable effect, and reveals a hidden risk in scaling up professional development."
type: page
authors:
  - cesar
tags:
  - Education
  - Teacher Training
  - Indonesia
  - Development Economics
image:
  filename: "fig_smk.png"
  caption: ""
  filters:
    brightness: 0.5
  size: "cover"
  focal_point: "Smart"
  preview_only: false
featured: false

links:
  - name: Paper
    url: "https://cesarlgm.github.io/documents/papers/garroHilmy_smk.pdf"
---

<div class="df-lede not-prose">
<p class="df-kicker">Education · Indonesia · Randomized evaluation</p>
<p class="df-deck">Indonesia sent thousands of vocational teachers to train with the companies that hire their students. We ran an experiment to see whether it made them better teachers. It did not, and the reason is a risk that any large training program faces.</p>
</div>

Every year, governments spend millions trying to make their teachers more effective. The logic is intuitive: better-trained teachers deliver better lessons, and better lessons produce better students. In developing countries, where teachers often have limited subject expertise and schools are under-resourced, professional development programs are widespread (Popova et al., 2022).

Vocational schools are a natural place to test whether that logic holds, and the stakes there are especially high. Unlike general academic tracks, vocational schools are explicitly meant to prepare students for specific jobs. If teachers' knowledge lags behind what employers need, the mismatch shows up directly in whether graduates can find work in their field.

<div class="df-stats not-prose">
  <div class="df-stat"><span class="df-stat-num">48M</span><span class="df-stat-label">students in vocational high schools across low- and middle-income countries</span></div>
  <div class="df-stat"><span class="df-stat-num">5M+</span><span class="df-stat-label">in Indonesia alone, half of all secondary enrollment</span></div>
  <div class="df-stat"><span class="df-stat-num">45%</span><span class="df-stat-label">higher unemployment for young vocational graduates than for the average Indonesian under 30</span></div>
</div>

Indonesia is a good test case. Vocational graduates there often struggle in the labor market: they are more likely to be unemployed than graduates from academic tracks. Closing that gap has made upgrading teacher skills a top priority for the government.

## A promising design

The program studied in [our paper](https://cesarlgm.github.io/documents/papers/garroHilmy_smk.pdf) had an appealing design. Rather than relying on the government itself to retrain teachers, the government contracted private-sector firms, the companies that actually hire vocational graduates, to deliver intensive, field-specific training to teachers. The intuition was compelling: who better to teach networking, programming or animation than the firms that use these skills every day?

The courses were also long. A typical teacher training program worldwide runs about two and a half weeks. This one ran close to seven.

<figure class="df-figure not-prose" data-reveal>
  <figcaption class="df-fig-head">
    <span class="df-fig-title">Almost three times the usual dose</span>
    <span class="df-fig-sub">Length of a teacher training course, in weeks</span>
  </figcaption>
  <svg class="df-chart" viewBox="0 0 680 150" role="img" aria-label="Typical program 2.5 weeks; this program 6.8 weeks on average">
    <g class="df-grid">
      <line x1="200" y1="20" x2="200" y2="120"/><line x1="255" y1="20" x2="255" y2="120"/><line x1="310" y1="20" x2="310" y2="120"/><line x1="365" y1="20" x2="365" y2="120"/><line x1="420" y1="20" x2="420" y2="120"/><line x1="475" y1="20" x2="475" y2="120"/><line x1="530" y1="20" x2="530" y2="120"/><line x1="585" y1="20" x2="585" y2="120"/><line x1="640" y1="20" x2="640" y2="120"/>
    </g>
    <g class="df-axis-text" text-anchor="middle">
      <text x="200" y="140">0</text><text x="310" y="140">2</text><text x="420" y="140">4</text><text x="530" y="140">6</text><text x="640" y="140">8 weeks</text>
    </g>
    <text class="df-row-label" x="190" y="50" text-anchor="end">Typical program worldwide</text>
    <rect class="df-bar df-ctrl" x="200" y="34" width="137.5" height="26" rx="4" data-tip="Typical program (median): 2.5 weeks"/>
    <text class="df-val" x="345" y="52">2.5</text>
    <text class="df-row-label" x="190" y="96" text-anchor="end">This program</text>
    <rect class="df-bar df-trt" x="200" y="80" width="374" height="26" rx="4" data-tip="This program: 6.8 weeks on average (about 270 hours)"/>
    <text class="df-val" x="582" y="98">6.8</text>
  </svg>
  <p class="df-source">Sources: Popova et al. (2022) for the worldwide median; teachers' reports in our survey for this program.</p>
</figure>

Each course had three parts. Teachers started online, moved to classroom sessions, and finished with an internship at the partner firm, where they saw the day-to-day work behind the skills they teach.

<figure class="df-figure not-prose" data-reveal>
  <figcaption class="df-fig-head">
    <span class="df-fig-title">From the screen to the shop floor</span>
    <span class="df-fig-sub">Share of each course spent in each phase</span>
  </figcaption>
  <div class="df-phases">
    <div class="df-phase df-phase-1" style="flex: 30"><span class="df-phase-pct">30%</span><span class="df-phase-name">Online</span><span class="df-phase-note">Zoom sessions and recorded videos</span></div>
    <div class="df-phase df-phase-2" style="flex: 45"><span class="df-phase-pct">45%</span><span class="df-phase-name">In the classroom</span><span class="df-phase-note">Traditional in-person lessons</span></div>
    <div class="df-phase df-phase-3" style="flex: 25"><span class="df-phase-pct">25%</span><span class="df-phase-name">At the firm</span><span class="df-phase-note">On-the-job training</span></div>
  </div>
  <p class="df-source">Approximate shares. Example: in "Network and Communications", teachers learned to configure and troubleshoot routers with a certified MikroTik training partner.</p>
</figure>

## How we tested it

More teachers applied than there were seats. Working with the Ministry of Education, we used that excess demand to run a lottery for six oversubscribed courses: some applicants were invited, others were not, similar to a clinical trial for a new medicine. Because chance alone decided who got a seat, comparing the two groups a year later shows what the program did.

<figure class="df-figure not-prose">
  <div class="df-flow" role="img" aria-label="844 applicants entered a lottery; invited and not invited teachers were surveyed one year later, 400 responded">
    <div class="df-flow-step"><span class="df-flow-num">844</span><span>teachers from 634 schools apply to six information and communication technology (ICT) courses</span></div>
    <div class="df-flow-arrow" aria-hidden="true"></div>
    <div class="df-flow-step df-flow-lottery"><span class="df-flow-num">Lottery</span><span>decides who is invited</span></div>
    <div class="df-flow-arrow" aria-hidden="true"></div>
    <div class="df-flow-split">
      <div class="df-flow-step df-flow-trt"><span class="df-flow-tag">Invited</span><span>offered a seat in the course</span></div>
      <div class="df-flow-step df-flow-ctrl"><span class="df-flow-tag">Not invited</span><span>free to train elsewhere</span></div>
    </div>
    <div class="df-flow-arrow" aria-hidden="true"></div>
    <div class="df-flow-step"><span class="df-flow-num">400</span><span>teachers answer our phone survey one year later: training, knowledge test, classroom practice</span></div>
  </div>
</figure>

## The results were discouraging

The lottery worked: invited teachers were far more likely to attend the program and to be trained by a private firm. But look at the bottom row. The share of teachers who received *any* training barely moved.

<figure class="df-figure df-wide not-prose" data-reveal>
  <figcaption class="df-fig-head">
    <span class="df-fig-title">Teachers swapped one training for another</span>
    <span class="df-fig-sub">Share of teachers, by lottery result</span>
  </figcaption>
  <div class="df-legend"><span><i class="df-key df-ctrl"></i>Not invited</span><span><i class="df-key df-trt"></i>Invited</span></div>
  <svg class="df-chart" viewBox="0 0 680 230" role="img" aria-label="Attended the program: 25% not invited, 46% invited. Trained by a private firm: 46% vs 63%. Had any training last year: 73% vs 74%.">
    <g class="df-grid">
      <line x1="220" y1="20" x2="220" y2="200"/><line x1="325" y1="20" x2="325" y2="200"/><line x1="430" y1="20" x2="430" y2="200"/><line x1="535" y1="20" x2="535" y2="200"/><line x1="640" y1="20" x2="640" y2="200"/>
    </g>
    <g class="df-axis-text" text-anchor="middle">
      <text x="220" y="220">0%</text><text x="325" y="220">25%</text><text x="430" y="220">50%</text><text x="535" y="220">75%</text><text x="640" y="220">100%</text>
    </g>
    <text class="df-row-label" x="205" y="59" text-anchor="end">Attended the program</text>
    <line class="df-link" x1="325" y1="55" x2="413.6" y2="55"/>
    <circle class="df-dot df-ctrl" cx="325" cy="55" r="8" data-tip="Not invited: 25% attended the program"/>
    <circle class="df-dot df-trt" cx="413.6" cy="55" r="8" data-tip="Invited: 46% attended (+21 points)"/>
    <text class="df-val" x="325" y="38" text-anchor="middle">25%</text>
    <text class="df-val df-val-strong" x="413.6" y="38" text-anchor="middle">46%</text>
    <text class="df-row-label" x="205" y="114" text-anchor="end">Trained by a private firm</text>
    <line class="df-link" x1="414.9" y1="110" x2="485.9" y2="110"/>
    <circle class="df-dot df-ctrl" cx="414.9" cy="110" r="8" data-tip="Not invited: 46% trained by a private firm"/>
    <circle class="df-dot df-trt" cx="485.9" cy="110" r="8" data-tip="Invited: 63% trained by a private firm (+17 points)"/>
    <text class="df-val" x="414.9" y="93" text-anchor="middle">46%</text>
    <text class="df-val df-val-strong" x="485.9" y="93" text-anchor="middle">63%</text>
    <rect class="df-highlight" x="12" y="138" width="660" height="54" rx="6"/>
    <text class="df-row-label df-row-strong" x="205" y="169" text-anchor="end">Had any training last year</text>
    <circle class="df-dot df-ctrl" cx="527" cy="165" r="8" data-tip="Not invited: 73% had some training"/>
    <circle class="df-dot df-trt" cx="531.2" cy="165" r="8" data-tip="Invited: 74% had some training (+1 point, not significant)"/>
    <text class="df-val" x="514" y="169" text-anchor="end">73%</text>
    <text class="df-val df-val-strong" x="544" y="169">74%</text>
    <text class="df-annot" x="575" y="169">no change</text>
  </svg>
  <details class="df-table"><summary>Show the numbers</summary>
    <table><thead><tr><th></th><th>Not invited</th><th>Invited</th><th>Difference</th></tr></thead>
    <tbody><tr><td>Attended the program</td><td>25%</td><td>46%</td><td>+21 points</td></tr><tr><td>Trained by a private firm</td><td>46%</td><td>63%</td><td>+17 points</td></tr><tr><td>Had any training last year</td><td>73%</td><td>74%</td><td>+1 point (not significant)</td></tr></tbody></table>
  </details>
  <p class="df-source">"Invited" shows the not-invited share plus the estimated effect of the invitation (intention to treat). Source: Garro-Marín and Hilmy, Table 4.</p>
</figure>

The new program simply replaced professional development teachers were already doing elsewhere. Economists call this *crowding out*: a new intervention displaces existing activity rather than adding to it. Teachers who lost the lottery did not go without training; they found it somewhere else, often also tied to their vocational field.

That changes what the experiment can tell us. Our results measure whether this program beat the training teachers would have taken anyway. On that test, it did not.

<figure class="df-figure df-wide not-prose" data-reveal>
  <figcaption class="df-fig-head">
    <span class="df-fig-title">No gain in what teachers know</span>
    <span class="df-fig-sub">Effect of the invitation on teachers' scores in a test of the course content, in standard deviations</span>
  </figcaption>
  <svg class="df-chart" viewBox="0 0 680 190" role="img" aria-label="Estimated effect on knowledge: minus 0.03 standard deviations, with a 90% confidence interval from minus 0.22 to 0.15. Typical intensive training programs: 0.2 to 0.4.">
    <rect class="df-band" x="445" y="24" width="130" height="116" rx="4" data-tip="Typical effect of intensive teacher training programs: 0.2 to 0.4 SD (Fryer, 2017)"/>
    <text class="df-band-label" x="510" y="44" text-anchor="middle">Typical intensive</text>
    <text class="df-band-label" x="510" y="60" text-anchor="middle">training programs</text>
    <g class="df-grid">
      <line x1="120" y1="24" x2="120" y2="140"/><line x1="185" y1="24" x2="185" y2="140"/><line x1="250" y1="24" x2="250" y2="140"/><line x1="380" y1="24" x2="380" y2="140"/><line x1="445" y1="24" x2="445" y2="140"/><line x1="510" y1="24" x2="510" y2="140"/><line x1="575" y1="24" x2="575" y2="140"/><line x1="640" y1="24" x2="640" y2="140"/>
    </g>
    <line class="df-zero" x1="315" y1="18" x2="315" y2="146"/>
    <g class="df-axis-text" text-anchor="middle">
      <text x="120" y="164">−0.3</text><text x="185" y="164">−0.2</text><text x="250" y="164">−0.1</text><text x="315" y="164">0</text><text x="380" y="164">0.1</text><text x="445" y="164">0.2</text><text x="510" y="164">0.3</text><text x="575" y="164">0.4</text><text x="640" y="164">0.5</text>
    </g>
    <text class="df-axis-text" x="315" y="184" text-anchor="middle">no effect</text>
    <line class="df-ci" x1="174" y1="100" x2="411.2" y2="100"/>
    <line class="df-ci" x1="174" y1="92" x2="174" y2="108"/><line class="df-ci" x1="411.2" y1="92" x2="411.2" y2="108"/>
    <circle class="df-dot df-trt" cx="292.3" cy="100" r="9" data-tip="Estimated effect: −0.03 SD. 90% confidence interval: −0.22 to 0.15 SD"/>
    <text class="df-val df-val-strong" x="280" y="84" text-anchor="end">This program: −0.03</text>
    <text class="df-annot" x="411.2" y="126" text-anchor="middle">rules out more than 0.15</text>
  </svg>
  <p class="df-source">Dot: estimated effect. Line: 90% confidence interval. Benchmark range from Fryer (2017). Source: Garro-Marín and Hilmy, Table 5.</p>
</figure>

Despite intensive delivery by industry professionals, teachers' content knowledge in their vocational fields did not improve. Our estimates rule out effects larger than 0.15 standard deviations, well below the 0.2 to 0.4 standard deviation gains typical of intensive teacher training programs in other contexts (Fryer, 2017).

Broader measures of school performance, including the government's school accreditation scores, showed no meaningful change either. The program changed *what type* of training teachers received, not how much they learned or taught.

## Why didn't it work?

Three patterns from our survey help explain the null results.

<div class="df-why not-prose">
  <div class="df-why-card">
    <span class="df-why-num">80%</span>
    <div class="df-meter"><i style="width: 80%"></i></div>
    <p><strong>Not matched to skill gaps.</strong> Most attendees had already taught the material to their students before the course.</p>
  </div>
  <div class="df-why-card">
    <span class="df-why-num">74%</span>
    <div class="df-meter"><i style="width: 74%"></i></div>
    <p><strong>No follow-up.</strong> Most teachers had no follow-up session after the course ended, and 55% said they needed more support to use what they learned.</p>
  </div>
  <div class="df-why-card">
    <span class="df-why-num">73%</span>
    <div class="df-meter"><i style="width: 73%"></i></div>
    <p><strong>Training was not scarce.</strong> Teachers who lost the lottery still trained elsewhere, so the program was a substitute, not an addition.</p>
  </div>
</div>

### One exception: more ICT use

There was one bright spot. Teachers in program schools showed some evidence of using more Information and Communication Technologies in class: the share using them for class discussion rose from 36% to about 42%, although this estimate is imprecise. The ICT-focused elements of the training appear to have stuck where the vocational content did not, perhaps because ICT skills were genuinely new for most teachers, leaving less room for crowding out.

Invited teachers also became more optimistic about their students: they were 6 percentage points more likely to rate them as ready for industry jobs. Their expectations about students' employment and wages, however, did not change.

## What this means

The findings carry lessons well beyond Indonesia:

- **Crowding out is a hidden risk.** When a new program replaces existing training rather than supplementing it, even a well-designed intervention can have no net effect. Policymakers should measure *total* training participation, not just take-up of the new program, before declaring success.
- **Target skill gaps, don't assume them.** The fact that 80% of attendees had already taught the training materials suggests the program was not matched to what teachers actually needed. Future programs should begin with careful needs assessments.
- **Industry delivery is not a magic ingredient.** Firms are good at doing their own jobs. That doesn't automatically make them good at teaching. The mechanism linking industry involvement to teacher improvement needs to be understood and tested, not assumed.
- **Follow-through matters as much as training.** Without sustained support after the course ends, even good training rarely translates into lasting changes in classroom practice.

## References

- EdStats. 2022. "Education Statistics." World Bank. https://datatopics.worldbank.org/education.
- Fryer, R G. 2017. "The production of human capital in developed countries: Evidence from 196 randomized field experiments." In *Handbook of Economic Field Experiments*, Vol. 2, 95–322. Elsevier.
- Popova, A, D K Evans, M E Breeding, and V Arancibia. 2022. "Teacher Professional Development around the World: The Gap between Evidence and Practice." *The World Bank Research Observer*, 37(1): 107–136.


<div class="article-footer">
<hr>
<p><strong>Co-authored with:</strong> <a href="https://sites.google.com/view/masyhurhilmy/home?authuser=0">Masyhur Hilmy</a> (University of New South Wales)</p>
<p><strong>Status:</strong> Submitted</p>
<p><strong>Learn more:</strong> <a href="https://cesarlgm.github.io/documents/papers/garroHilmy_smk.pdf">Full Paper</a></p>
<hr>
</div>

<div class="df-tip" id="df-tip" role="tooltip" hidden></div>
<script>
(function () {
  var tip = document.getElementById("df-tip");
  document.querySelectorAll("[data-tip]").forEach(function (el) {
    el.addEventListener("pointerenter", function () { tip.textContent = el.getAttribute("data-tip"); tip.hidden = false; el.classList.add("is-hover"); });
    el.addEventListener("pointermove", function (e) { tip.style.left = (e.clientX + 14) + "px"; tip.style.top = (e.clientY + 14) + "px"; });
    el.addEventListener("pointerleave", function () { tip.hidden = true; el.classList.remove("is-hover"); });
  });
  var figs = document.querySelectorAll("[data-reveal]");
  if (!("IntersectionObserver" in window)) { figs.forEach(function (f) { f.classList.add("is-in"); }); return; }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); } });
  }, { threshold: 0.35 });
  figs.forEach(function (f) { io.observe(f); });
})();
</script>
