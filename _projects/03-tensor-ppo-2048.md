---
layout: project
order: 7
title: Tensorized PPO for 2048
date: 2025-01-01
permalink: /tensor-ppo-2048.html
tracks: [Engineering]
topics: [PyTorch, Triton, PPO]
summary: A vectorized training environment helped a reinforcement learning agent reach the 4096 tile in about a day.
image: tensor.svg
alt: Illustration of batched 2048 boards with a highlighted 4096 tile
code: https://github.com/Wangshengyang2004/Tensor_PPO_2048
---
## Playing many boards at once

I implemented the 2048 environment in PyTorch and Triton. Representing multiple boards as tensors lets the environment advance many games in parallel and collect experience for a single policy.

## Training result

The agent trained with proximal policy optimization (PPO) and reached the 4096 tile after roughly 24 hours of training.
