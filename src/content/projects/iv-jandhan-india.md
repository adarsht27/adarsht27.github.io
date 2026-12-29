---
title: 'Did Jan Dhan reduce poverty? An instrumental variables study'
description: A causal inference project on whether India's PMJDY bank-account expansion reduced poverty, using simulated district data.
publishDate: 'Apr 11 2026'
isFeatured: true
order: 3
---

![Scatter plot from simulated data: districts with more Jan Dhan accounts per person show higher digital finance adoption](../../assets/images/jandhan-first-stage.png)

**Problem.** India's Pradhan Mantri Jan Dhan Yojana (2014) opened over 200 million bank accounts across 640 districts in under two years. Did that expansion cause poverty to fall, or do richer districts simply adopt digital finance faster? A plain regression cannot tell, because district prosperity drives both.

**Method.** Instrumental variables (two-stage least squares) with two instruments: rollout intensity set by administrative targets, and pre-programme distance to the nearest bank branch. With two instruments and one endogenous variable, the model is over-identified, so I could run a Sargan-Hansen J-test of the exclusion restriction. The analysis uses a simulated panel of 600 districts over 7 years, since the point is to demonstrate the method.

**Result.** A fully reproducible R Markdown report with the OLS baseline, first stage, 2SLS estimates and diagnostic tests. Because the data are simulated, the estimates illustrate the method and are not findings about India.

[Read the full report](https://adarsht27.github.io/iv-jandhan-india/) · [View the code on GitHub](https://github.com/adarsht27/iv-jandhan-india)

**Tools:** R, R Markdown, instrumental variables / 2SLS.
