---
layout: project
order: 1
title: DiffDreamer
date: 2026-10-22
permalink: /projects/diffdreamer/
tracks: [Research]
topics: [World models, Differentiable simulation]
summary: A quadrotor learns to race through moving gates by predicting how the scene will change while a simulator models its own flight.
image: publication-diffdreamer.jpg
alt: Quadrotor hardware and its simulated counterpart
paper: "DiffDreamer: Coupling World Models with Differentiable Simulation for Agile Quadrotor Control"
authors: Fanxing Li, Yuxiang Huang, Shengyang Wang, Fangyu Sun, Shuyu Wu, Tianbao Zhang, Dexin Zuo, Yan Yufei, Danping Zou, Wenxian Yu
arxiv: "2610.31617"
version: 1
---
## Predicting two kinds of motion

A racing drone needs to anticipate where a moving gate will be when it arrives. It also needs to account for how quickly its own motors can change its flight path. DiffDreamer assigns those predictions to different models.

A learned world model predicts changes in the surroundings from recent observations. A differentiable simulator advances the quadrotor's physical state. During training, the policy gets feedback from both a critic for task rewards and the simulator for motion rewards.

## Evaluation

The team tested the policy on aggressive target tracking and racing through moving gates. It converged faster than the learning baselines in these experiments. The paper also reports initial flight tests on a physical quadrotor.
