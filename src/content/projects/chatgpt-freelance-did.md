---
title: 'Did ChatGPT hurt freelance writers? A difference-in-differences demo'
description: A difference-in-differences learning project on ChatGPT's November 2022 release and simulated freelance earnings.
publishDate: 'Apr 10 2026'
isFeatured: false
---

![Line charts from simulated data: quarterly earnings and job postings for high and low AI-exposure occupations move together until ChatGPT's launch, then the high-exposure group falls](../../assets/images/did-parallel-trends.png)

**Problem.** Did the release of ChatGPT in November 2022 reduce earnings for freelancers in occupations most exposed to AI, such as writers, editors and translators?

**Method.** A difference-in-differences design. High AI-exposure occupations are the treatment group and low-exposure occupations such as plumbers and electricians are the control. Exposure scores come from Felten, Raj and Seamans (2023). I used two-way fixed effects with standard errors clustered by occupation, then checked parallel trends, ran a placebo test with a fake treatment date, and plotted an event study.

**Result.** On the simulated earnings panel, the estimate shows a decline of about $1,631 for high-exposure workers after the release. This is a learning demo on simulated data, so the number shows how the method works and is not evidence about the real labour market. The next step would be real platform data and a synthetic control as a robustness check.

[Read the full report](https://adarsht27.github.io/chatgpt-freelance-did/chatgpt_freelance_did.html) · [View the code on GitHub](https://github.com/adarsht27/chatgpt-freelance-did)

**Tools:** R, tidyverse, estimatr, ggplot2.
