---
layout: project
order: 4
title: QuadroLLM
date: 2026-05-01
permalink: /quadrollm.html
tracks: [Engineering]
topics: [Reinforcement learning, Isaac Lab]
summary: Using language models to refine rewards for quadrotor maneuvers, from hovering to double flips in simulation.
image: quadrollm.svg
alt: Schematic of a quadrotor completing two rotations
---
## Designing rewards for agile flight

At Duke Kunshan University's Edge Intelligence Lab, I worked on using language models to write and revise reward functions for reinforcement learning. The training loop evaluates each reward through the behavior of a quadrotor policy.

## Simulation and hardware

I built parallel training environments using Isaac Gym, Isaac Sim and Isaac Lab. On the simulated double-flip task, the project reported a 70% improvement over hand-designed reward baselines. For the hardware experiment, a hover policy flew on a physical quadrotor without further training.
