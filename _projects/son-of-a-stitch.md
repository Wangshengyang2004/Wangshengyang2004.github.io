---
layout: project
order: 4
title: Son of a Stitch
date: 2026-12-13
show_month: true
permalink: /projects/son-of-a-stitch/
tracks: [Engineering]
topics: [Computer vision, Camera calibration, UR7e]
summary: For our ME 450 embroidery robot, I used a ChArUco board for precise camera calibration and two AprilTags for quick realignment.
image: son-of-a-stitch.jpg
video: son-of-a-stitch-demo.mp4
preview_video: son-of-a-stitch.mp4
alt: A UR7e uses a punch needle to embroider a star, a labradoodle, a poppy and a hand-drawn cloud.
chapters:
  - [6, Calibration]
  - [25, Star]
  - [51, Labradoodle]
  - [77, Poppy]
  - [96, Cloud]
  - [123, Result]
---
## Calibrating the cameras

For our [Embedded Systems in Robotics](https://www.mccormick.northwestern.edu/mechanical/academics/courses/descriptions/450-embedded-systems-in-robotics.html) final project at Northwestern, we fitted a UR7e arm with a punch needle. The robot had to place each stitch where the camera saw a line on the fabric, even if someone moved the camera between runs.

For the initial calibration, I used the checkerboard corners and coded markers on a **ChArUco board** to get precise reference points across the camera view. To recalibrate quickly after the scene camera moved, I used **two AprilTags** mounted on opposite sides of the fabric frame. These gave the wrist and scene cameras a shared reference without putting the board back in place.

<div class="project-pair">
  {% include project-plot.html
     image="stitch-wrist.webp" width="480" height="270"
     alt="The wrist camera looks down past the needle toward two AprilTags on the fabric frame."
     caption="Wrist camera. Both tags need to stay in view around the tool." %}
  {% include project-plot.html
     image="stitch-scene.webp" width="480" height="270"
     alt="The fixed camera shows the full frame, with one AprilTag on either side of the fabric."
     caption="Scene camera. The same tags locate the frame in the wider view." %}
</div>

At the final demo, the wrist camera was initially too close to see both tags. We moved the arm up and back, then collected 30 frames. The new calibration put the scene camera 11.6 mm from its previously saved position, with a **mean calibration residual of 0.8 mm** and a maximum of 1.3 mm.

## Four designs, 928 stitches

We tested four ways of creating a pattern on one 160 mm square of fabric. The demo shows the robot outlining a five-point star in 81 stitches and filling a labradoodle silhouette from an image in 283 stitches.

<div class="project-pair">
  {% include project-plot.html
     image="stitch-paths.webp" width="1200" height="1200"
     alt="RViz paths for a star, a poppy, a labradoodle and a cloud, with arrows along the outlines and fill rows."
     caption="Planned paths in RViz. Each arrow shows the needle heading for one stitch." %}
  {% include project-plot.html
     image="stitch-fabric.webp" width="1080" height="1080"
     alt="The four embroidered designs on the same cloth, arranged to match the planned paths."
     caption="The finished fabric, shown from the same perspective as the plan." %}
</div>

We sketched the 495-stitch poppy with a mouse and drew the cloud directly on the fabric. When the camera picked up the existing stitches along with the cloud, we covered the other three designs with paper, traced the cloud again, then removed the paper for the final 69 stitches.

{% include project-plot.html
   image="stitch-setup.webp" width="1600" height="900"
   alt="A UR7e arm with a wrist camera and a punch needle above a purple fabric frame marked with two AprilTags."
   caption="Our embroidery setup at Northwestern, December 2026." %}
