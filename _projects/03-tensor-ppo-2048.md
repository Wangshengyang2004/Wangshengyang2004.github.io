---
layout: project
order: 8
title: Tensorized PPO for 2048
date: 2025-05-11
permalink: /tensor-ppo-2048.html
tracks: [Engineering]
topics: [PyTorch, Triton, PPO]
summary: Our PPO agent reached the 16384 tile in 590 of 1,000 games without searching ahead.
image: tensor-ppo-2048.jpg
video: tensor-ppo-2048.mp4
alt: The PPO agent merges two 8192 tiles into 16384. The replay shows its moves and running score.
code: https://github.com/Wangshengyang2004/Tensor_PPO_2048
---
## From 8192 to 16384

Watch the left column in the replay. The agent keeps its largest tile in the bottom-left corner while it builds a second 8192 above it. On move 7,458, a downward swipe combines the two and brings the score to 210,040.

## Training on 2,048 boards at once

Xudong Chen and I built a PyTorch environment that advances thousands of 2048 games in parallel. We precomputed how each possible row slides and merges, so the GPU can look up the new tiles and score for each move. A Triton kernel raised throughput from 774,000 to 1.19 million steps per second on a single RTX 6000 Ada.

We trained the agent with proximal policy optimization (PPO) for about 3 hours and 45 minutes. Across 12,000 updates, it played roughly 1.57 billion moves using the game score alone as its reward.

During training, the agent sampled moves from its policy. We tracked the average score of completed games and how often the agent reached the two largest tiles shown in the replay.

{% include project-plot.html
   image="tensor-ppo-score.png" width="918" height="645"
   alt="Mean score rises over 12,000 PPO updates, with brief drops near updates 2,500, 4,500 and 7,000."
   caption="The average score passed 200,000 around update 10,000 and finished near 230,000." %}

{% include project-plot.html
   image="tensor-ppo-reach.png" width="882" height="645"
   alt="Training curves show the share of completed games reaching at least 8192 in blue and at least 16384 in orange."
   caption="By the end of training, the agent reached 8192 in about 90% of games and 16384 in about half." %}

## Evaluation over 1,000 games

For evaluation, the agent always chose the highest-probability move that changed the board. It averaged **251,622 points** per game, with a high score of **394,508**.

{% include project-plot.html
   image="tensor-ppo-tiles.png" width="1200" height="675"
   alt="Final maximum tile by game count. 512 in 1 game, 1024 in 4, 2048 in 9, 4096 in 75, 8192 in 321 and 16384 in 590."
   caption="Of the 911 games that reached 8192, 590 went on to reach 16384." %}
