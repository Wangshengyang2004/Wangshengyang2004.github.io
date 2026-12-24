---
layout: project
order: 9
title: Bayesian Model Predictive Control
date: 2025-05-11
permalink: /bayes-mpc.html
tracks: [Engineering]
topics: [Optimal control, Bayesian learning, CasADi]
summary: I built a controller that learns how a car and trailer respond to steering, then replans the next three seconds of motion ten times a second.
image: bayes-mpc.webp
video: bayes-mpc-demo.mp4
preview_video: bayes-mpc.mp4
alt: A simulated car tows a trailer before and after 100 training episodes. The dashed line shows the predicted path and the solid line shows the driven path.
code: https://github.com/Wangshengyang2004/BayesMPC
chapters:
  - [0, Before learning]
  - [11, Steering estimate]
  - [21, After 100 episodes]
  - [32, Paths]
  - [38, All 16 trials]
---
## How the car changes its plan

Watch the dashed line as the car turns. It shows the path the controller predicts for the next three seconds. The car follows only the first **0.1 seconds** of that plan. Then the controller reads the new state and solves again. The solid line traces where the car actually went in the simulation.

I implemented [Wabersich and Zeilinger’s Bayesian MPC method](https://arxiv.org/abs/2005.11744) in CasADi. At the start of each episode, the controller samples one model from its current belief about the steering, trailer dynamics and cost function. It keeps that model for all 30 planning steps, then uses the observed transitions and final cost to update its beliefs.

## Learning the steering response

The steering gain determines how quickly the front wheels turn for a given command. In this run, the simulator used a gain of **0.400**. After 100 episodes, the estimated mean reached **0.404**.

{% include project-plot.html
   image="bayes-steering.webp" width="1600" height="900"
   alt="The estimated steering gain approaches 0.400 as its 95% credible interval narrows over 100 episodes."
   caption="The shaded band shows the 95% credible interval. The posterior standard deviation fell from 0.175 to 0.016." %}

## Did the controller improve?

I tested two models from the same training run, one sampled before learning and one after 100 episodes. Each pair started from the same state and experienced the same disturbances. The video follows trial 11 at one-third speed. Its terminal cost fell from 6.14 to 5.42. This score accounts for the final position, alignment, speed and learned cost terms.

{% include project-plot.html
   image="bayes-trials.webp" width="1600" height="900"
   alt="Paired terminal costs for 16 disturbance sequences. The model sampled after training scored lower in seven trials and higher in nine."
   caption="Each line connects two runs with identical disturbances. Lower cost is better." %}

The mean cost fell from **3.56 to 2.97**, largely because of big improvements in trials 6 and 14. The later model scored better in only **7 of 16** pairs. The steering estimate became much more precise, but that alone did not make the controller consistently better.
