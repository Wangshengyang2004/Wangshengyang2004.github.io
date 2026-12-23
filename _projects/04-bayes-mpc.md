---
layout: project
order: 9
title: Bayesian Model Predictive Control
date: 2025-05-11
permalink: /bayes-mpc.html
tracks: [Engineering]
topics: [Optimal control, CasADi]
summary: A from-scratch implementation of Bayesian MPC that uses posterior sampling to explore uncertain dynamics.
image: mpc.svg
alt: Conceptual plot of candidate trajectories branching from an observed state
code: https://github.com/Wangshengyang2004/BayesMPC
---
## Planning under uncertainty

How should a controller choose its next action while it is still learning the system dynamics? This reproduction uses posterior sampling to select a plausible model and plan control actions under that model.

I implemented the model predictive controller in CasADi. As new observations arrive, the controller can revise its plan using the updated model distribution.
