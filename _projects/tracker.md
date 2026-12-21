---
layout: project
order: 3
title: StableTracker
date: 2025-09-17
journal_year: 2026
venue: IEEE Robotics and Automation Letters
short_venue: IEEE RA-L
doi: 10.1109/LRA.2026.3761672
permalink: /projects/stabletracker/
tracks: [Research]
topics: [Visual tracking, Flight control]
summary: An aerial camera that follows a moving target while keeping it centered in the frame and maintaining a chosen distance.
image: publication-tracking.jpg
alt: Overlaid trajectories of the quadrotor and its target in an indoor flight test
paper: "StableTracker: Learning to Stably Track Target via Differentiable Simulation"
authors: Fanxing Li, Shengyang Wang, Fangyu Sun, Shuyu Wu, Dexin Zuo, Yufei Yan, Wenxian Yu, Danping Zou
arxiv: "2509.14147"
version: 3
---
## Keeping a target in frame

A camera fixed to a quadrotor tilts with the aircraft. Even when the drone follows the correct path, a sudden turn can move the subject out of view.

StableTracker learns to control the drone with both framing and distance in mind. Training uses backpropagation through a differentiable simulator so that a command's effect on later camera views influences the policy.

## Evaluation

In simulation, the team varied target speeds, trajectories and following distances. Onboard flight tests then checked whether the controller could keep tracking on a physical quadrotor.
