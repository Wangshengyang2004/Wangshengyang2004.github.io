---
layout: project
order: 0
title: DANCER
date: 2026-12-19
permalink: /projects/dancer/
tracks: [Research]
topics: [Obstacle avoidance, Differentiable simulation]
summary: A vision-based quadrotor policy that remembers recent observations to back out of dead ends, and reached 9.4 m/s through real clutter.
image: publication-dancer.jpg
alt: Composite photo of a quadrotor backing out of a dead end and flying around the obstacles indoors
paper: "DANCER: Learning Agile Visual Flight through Clutter"
authors: Xin Guan, Yuanli Feng, Shengyang Wang, Xian Wang, Fanxing Li, Chengcheng Zhao, Jiming Chen, Shuo Li
arxiv: "2612.32090"
version: 1
---
[Watch the flight experiments on YouTube ↗](https://youtu.be/JRxS7zc3HPY)

## Remembering what left the frame

A forward-facing depth camera sees only part of a cluttered scene. A drone that reacts to the current image alone can get stuck behind a wide or concave obstacle. DANCER estimates velocity and context from a history of states and depth images, which helps the policy retreat and find a way around.

## Fast, within the aircraft's limits

The policy trains in a differentiable simulator with a simple point-mass model. A penalty derived from quadrotor dynamics discourages commands that exceed thrust and body-rate limits. A second loss looks ahead along the intended direction, so the drone starts moving sideways earlier instead of braking in front of an obstacle.

## Evaluation

In simulated environments unseen during training, DANCER completed 273 of 300 trials (91%). The strongest of the four baselines, YOPOv2, completed 186 (62%).

I worked on this baseline benchmark, which compared DANCER with EGO-v2, Agile, Newton and YOPOv2 across three obstacle densities and four reference speeds.

The policy then flew on a physical quadrotor without additional training, running onboard with depth images from a RealSense camera. Motion capture supplied the aircraft's position and velocity. In these tests it escaped a local dead end and reached a peak speed of 9.4 m/s.
