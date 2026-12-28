---
title: Connecting an online playlist
date: '2023-12-09'
categories: [Guides]
tags: [Setup]
---

The jukebox appears on the desk when you set `music.api` in `craft.config.ts` to a JSON playlist endpoint. The demo leaves that setting empty.

The first click loads the playlist. Closing the panel keeps playback running. If the response uses different field names, map them with `music.fields`.
