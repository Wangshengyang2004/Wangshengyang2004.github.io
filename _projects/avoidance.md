---
layout: project
order: 2
title: Simple but Stable, Fast and Safe
date: 2026-04-12
permalink: /projects/avoidance/
tracks: [Research]
topics: [Obstacle avoidance, Sim-to-real]
summary: A controller trained on simulated depth images flew through unfamiliar outdoor environments at speeds up to 7.5 m/s.
image: publication-avoidance.jpg
alt: A curved flight path between trees during an outdoor test
paper: "Simple but Stable, Fast and Safe: Achieve End-to-end Control by High-Fidelity Differentiable Simulation"
authors: Fanxing Li, Shengyang Wang, Yuxiang Huang, Fangyu Sun, Shuyu Wu, Yufei Yan, Danping Zou, Wenxian Yu
arxiv: "2604.10548"
version: 2
code: https://github.com/Fanxing-LI/avoidance
---
## From depth to flight commands

At speed, a path through the trees can be geometrically clear yet impossible for the aircraft to follow. This project trains a policy to map depth images directly to body-rate commands, accounting for the aircraft's dynamics during training.

## Outdoor tests

The team identified the aircraft's physical parameters and used them in a differentiable simulator. The resulting policy transferred to new outdoor scenes without additional training. Flight tests included dense forest and speeds up to 7.5 m/s.

At Shanghai Jiao Tong University’s ViSYS Lab, I trained navigation policies in VisFly, tuned their rewards and worked on the ROS interface that sent thrust and body-rate commands to the aircraft.
