---
layout: project
order: 7
title: Tensorized PPO for 2048
date: 2025-01-01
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

The agent chooses the highest-probability move among those that change the board. In 1,000 evaluation games, it reached 2048 in 995 games and 8192 in 911. It averaged **251,622 points** per game, with a high score of **394,508**.

## Training on 2,048 boards at once

Xudong Chen and I built a PyTorch environment that advances thousands of 2048 games in parallel. We precomputed how each possible row slides and merges, so the GPU can look up the new tiles and score for each move. A Triton kernel raised throughput from 774,000 to 1.19 million steps per second on a single RTX 6000 Ada.

We trained the agent with proximal policy optimization (PPO) for about 3 hours and 45 minutes. Across 12,000 updates, it played roughly 1.57 billion moves using the game score alone as its reward.
