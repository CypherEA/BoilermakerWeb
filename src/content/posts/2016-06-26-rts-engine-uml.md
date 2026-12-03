---
title: "RTS Engine UML"
date: 2016-06-26
author: Mark "Cypher" Kotlyar
tags: KRONOS RTT, AI Psychology Archive, Game Design, RTS
summary: "Compiling OpenRA and Spring RTS UML hierarchies for a clean Unity RTS architecture."
---

This is more of a technical post. A request of sorts.

I'm building my RTS from the ground up, in Unity. This means building the RTS engine itself. I've tried and followed several tutorials and full guides to get some really nice results - and in the processes finally understood how Unity works and how to properly arrange the source codes and assets.

However, before I get down to properly implementing the engine, I'm doing some more research into various approaches on how different RTS engines are built.

Currently I'm compiling UMLs from such engines as:

- [OpenRA](http://www.openra.net/)
- [Spring](https://springrts.com/)

Since I'm using Unity as the underlying engine, the UML I'm compiling is more of a logical nature, dealing with the Hierarchy of in game objects - Units, Buildings, Players, Goals - and the Global Managers - AI, Resources and other relevant game states. Everything else is handled by the Unity engine itself.

I'd love to get some advice and pointers on what and where to look for more info on Real Time Strategy frameworks and object Hierarchies.

In one of my Navy roles, as an ILS officer, we printed out a giant, 2 meter long poster, describing the Cradle to the Grave Logistic Support method. Worked well in guiding many projects,

Ideally, I'd be able to compile and print out a nice wall scroll of a suitable UML, to admire while I code. Also, doodle all over it with changes and improvements.
