---
layout: project
order: 5
title: Vision-Based Quadrotor Navigation
date: 2026-05-01
permalink: /quadrotor-navigation.html
tracks: [Engineering]
topics: [ROS, VisFly, Sim-to-real]
summary: Taking a vision policy from a flight simulator to a physical drone, from reward tuning to the ROS control interface.
image: navigation.svg
alt: Illustration of a flight path between obstacles
---
## Training in VisFly

At the ViSYS Lab at Shanghai Jiao Tong University, I trained quadrotors to navigate cluttered environments. The simulator models the vehicle's full dynamics, including how it rotates as it accelerates.

## Deploying with ROS

The policy takes visual observations and produces collective thrust and body-rate commands. I worked on reward tuning and the ROS integration that carries those commands to a physical UAV.
