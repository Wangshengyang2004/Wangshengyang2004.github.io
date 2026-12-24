---
layout: project
order: 9
title: Bayesian Model Predictive Control
date: 2025-05-11
permalink: /bayes-mpc.html
tracks: [Engineering]
topics: [Optimal control, Bayesian learning, CasADi]
summary: How quickly can a controller learn to reverse a trailer? I tested Bayesian MPC against a controller that already knew the vehicle and the goal.
image: bayes-mpc.webp
video: bayes-mpc.mp4
alt: A purple car reverses a green trailer toward a marked reference point using an initial sample, the learned model and the known parameters.
code: /public/downloads/bayes-mpc.zip
chapters:
  - [0, Initial sample]
  - [8, Posterior mean]
  - [16, Known parameters]
---
## Reversing a trailer

When a car backs up, a small steering error can make the trailer swing away from its target. I revisited my [original course project](https://github.com/Wangshengyang2004/BayesMPC/tree/49052b193e8b33c801c70e44eafa9d095d53f01b) to reconstruct the reversing experiment in [Wabersich and Zeilinger’s Bayesian MPC paper](https://proceedings.mlr.press/v120/wabersich20a.html).

The video isolates one maneuver with process noise turned off. All three runs start in the same pose. Watch the green trailer’s axle as the car stops. The second run uses the mean of the model distribution after 250 episodes. The third uses the true parameters.

## What the controller learns

In the experiment, the controller samples a steering response, trailer length and goal offset at the start of each episode. Every 0.1 seconds it replans with less time left to finish. After the maneuver, the observed motion and a noisy terminal score update the distribution for the next episode.

{% include project-plot.html
   image="bayes-parameters.png" width="1760" height="672"
   alt="Mean absolute errors for steering gain, trailer length and two goal offsets fall over 250 episodes."
   caption="Average error in the posterior mean across 200 systems. Both vertical axes use a log scale." %}

## How close did it get?

I ran **200 systems for 250 episodes each**. In every pair, both controllers started in the same state and received the same disturbances. I subtracted the known-parameter controller’s terminal cost from the learning controller’s cost. The median gap fell from **0.800 in episode 1 to 0.036 in episode 15**.

{% include project-plot.html
   image="bayes-regret.png" width="1870" height="782"
   alt="The median terminal cost gap falls sharply in the first 15 episodes and fluctuates near zero later on."
   caption="The shaded band covers the middle half of the systems. Negative values mean the sampled controller scored better on that trial." %}

The early drop resembles Figure 1 in the paper. The numerical results depend on assumptions about the geometry, prior and solver. About 93% of episodes in each group exceeded at least one soft state limit, including small excursions. The plotted cost excludes those penalties. With penalties included, the comparison was inconclusive.

[Download the code, assumptions and paired results (ZIP)]({{ page.code | relative_url }})
