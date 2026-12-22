---
title: GSoC 2027: Embedded Track Roadmap
date: 2026-12-22
excerpt: An unlikely goal in such short period of time but it would definately make me get a lot ahead in short time, comparitive to what growth would have been on a lineant time-track.
tags: embedded-systems, hardware, action-plan
---

# GSoC 2027: Embedded Track Roadmap

Plan from 22 December 2026 to 30 March 2027, at maximum intensity: about 10 focused hours on free days and 5 on class days. Targets are stretch benchmarks, not GSoC rules, and they cannot guarantee selection.

## Operating rules

| Block | Free day | Class day | Work |
| --- | --- | --- | --- |
| 1 | 3 h | 1.5 h | Study one topic |
| 2 | 4 h | 2.5 h | Build or contribute |
| 3 | 2 h | 1 h | Read source code and reviews |
| 4 | 1 h | — | Write notes, commit, plan tomorrow |

- Ship something public every day: a commit, a note or a useful forum reply.
- Keep 7–8 hours of sleep and one half-day off each week. They protect the quality of everything else.

## Level 1: Foundation sprint (22–31 Dec)

**Topics:** Git with rebase and bisect; shell; Make, CMake and linker scripts; C pointers, `volatile`, bit manipulation and memory layout; GPIO, timers, interrupts, UART.

**Study:** [Pro Git](https://git-scm.com/book); [The Missing Semester](https://missing.csail.mit.edu); the ATmega328P datasheet; *Making Embedded Systems* by Elecia White.

**Practice:** Exercism’s C track; [Wokwi](https://wokwi.com); bare-metal GPIO, timer and interrupt-driven UART drivers with a ring buffer. Order a Zephyr-supported board (an STM32 Nucleo or Raspberry Pi Pico), since an Arduino Uno cannot run Zephyr.

**Expected outcome:** a documented driver repository, with every register explained.

## Level 2: Protocols, RTOS and Linux (1–17 Jan)

**Topics:** I2C, SPI, DMA; threads, scheduling, synchronisation, priority inversion; Zephyr west, Kconfig, device tree and driver model; Linux kernel modules; GDB and logic-analyser traces.

**Study:** [Zephyr documentation](https://docs.zephyrproject.org); [Bootlin training materials](https://bootlin.com/docs/); *Mastering the FreeRTOS Real Time Kernel* (free); [Interrupt](https://interrupt.memfault.com).

**Practice:** write a Zephyr sensor driver with a device tree binding and tests; run it in an emulator and on your board; load a simple Linux module in a virtual machine.

**Expected outcome:** one polished flagship project with a README, wiring diagram, tests, CI and a demo video.

## Level 3: Contribution campaign (18 Jan – 17 Feb)

**Topics:** maintainer workflow, continuous integration, coding style, sign-off, testing, each project’s AI-use policy.

**Study:** contribution guides and recent reviews in 2–3 projects; [BeagleBoard 2026 ideas](https://gsoc.beagleboard.org/ideas/2026/index.html).

**Practice:** introduce yourself in the first week; reproduce bugs, add tests, fix code issues; answer review comments within a day.

**Expected outcome:** 4–6 merged pull requests, most of them code. Quality counts more than number, so send no trivial filler.

## Level 4: Become the obvious candidate (18 Feb – 14 Mar)

**Topics:** the subsystem, hardware, interfaces and tests behind your chosen project.

**Study:** the accepted organisations’ idea lists, mentor notes, related code and earlier GSoC reports.

**Practice:** keep 1–2 organisations; build a prototype of the hardest part; review others’ pull requests; help newcomers; post a weekly progress report.

**Expected outcome:** 8–10 merged pull requests in total, a working prototype and specific mentor feedback on it.

## Level 5: Proposal (15–26 Mar)

**Topics:** problem, design, weekly testable milestones, risks, fallback, availability.

**Study:** each organisation’s proposal template and Google’s GSoC Contributor Guide.

**Practice:** draft by 17 March, collect mentor review, revise twice, and link your pull requests and prototype.

**Expected outcome:** 1–2 reviewed proposals submitted by 26 March.
