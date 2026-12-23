---
title: All XNA Games converted to XNA 2.0 from Rocket Commander to the Racing Game.
author: Benjamin Nitschke
authorURL: https://strict-lang.org/blog/
tags: [Game Development, Reviews]
---

Even when I did not post much last week I was very busy converting all the old XNA 1.0 games to XNA 2.0. I did not only convert all projects (8 games in total, see below), but I also tested them extensively on Windows XP, Vista (32 and 64 bit) and the Xbox 360. Additionally a lot of usability improvements have been implemented in the games, for example the XNA Shooter is now much easier (was almost impossible to even reach 50% of the level) and a lot more fun due better balancing. The XNA Racing Game has now a better physic engine and will not longer let the car fly out of the track or leave ground in loopings. Due the better input control and fixed physics the cars drive now much faster and it is more challenging to complete the tracks in shorter time frames.

Games in this article:

- [Chapter1Game](#Chapter1Game)

- [Xna Pong](#XnaPong)

- [Xna Breakout](#XnaBreakout)

- [Xna Tetris](#XnaTetris)

- [Rocket Commander Xna](#RocketCommanderXna)

- [Xna Shooter](#XnaShooter)

- [Xna Racing Game](#XnaRacingGame)

- [Dungeon Quest GDC](#DungeonQuestGDC)

Please read my previous post about [Converting XNA 1.0 games to XNA 2.0 for all technical tips](http://exdream.no-ip.info/blog/2008/02/01/ConvertingXNA10ProjectsToXNA20.aspx). All the games can also be found on [http://XnaProjects.net](http://XnaProjects.net), but I will also make them easier accessible on this blog soon, which has an update overdue (need to clean up the left and right sides) ^^

Thanks to the great VS2005 support of XNA 2.0 all games have now just one single solution file, which works on Windows and the Xbox 360. The projects can be opened in XNA Game Studio 2.0 and Visual Studio 2005 without having to [convert the files over and over again like in the past](http://exdream.no-ip.info/blog/2007/07/19/XnaProjectChangerToolWithVS2008Support.aspx). The Icons for all games were also improved. Lets take a look at the Icons (.ico files) on Windows:

![](http://exdream.no-ip.info/blog/content/binary/XnaIconsWindows.jpg)

For the Xbox 360 game icons the .png files (usually named GameThumbnail.png) are used:

![](http://exdream.no-ip.info/blog/content/binary/XnaIconsXbox360.jpg)

Ok, let's take a look at the games and what has changed for them. Most games are pretty much the same as for XNA 1.0, but a lot of smaller bugs were fixed and they have been tested more.

- **Chapter1Game**: This application is not really a game, but a test project to check out if XNA 2.0 is properly working on both Windows and the Xbox 360. It is from the first chapter of my book ["Professional XNA Game Programming"](http://www.wrox.com/WileyCDA/WroxTitle/productCd-0470126779.html). BTW: The second edition of the book is coming out soon, there are 3 more chapters about Multiplayer game programming and a cool new role playing game.

	Game Installer: Chapter1GameSetup.exe (210 KB)

- Source Code and Game Content: Chapter1GameSourceCode.zip (57 KB)

- Screenshot:

	[![](http://arenawars.net/XnaProjects/Photo.aspx?Width=320&Height=200&Link=Chapter1GameScreenshot1.jpg)](http://arenawars.net/XnaProjects/Chapter1GameScreenshot1.jpg)

- **Xna Pong**: Xna Pong is a simple clone of the favorite pong game from 1978. It is just a few hunderd lines of code and should be very easy to understand.

This game is from the book "Professional XNA Game Programming" by Benjamin Nitschke. For more information read chapter 2. (2008-02-10: Now updated to XNA 2.0)

	Game Installer: XnaPongSetup.exe (309 KB)

- Source Code and Game Content: XnaPongSourceCode.zip (258 KB)

- Screenshot:

	[![](http://arenawars.net/XnaProjects/Photo.aspx?Width=320&Height=200&Link=XNAPongScreenshot.jpg)](http://arenawars.net/XnaProjects/XNAPongScreenshot.jpg)

- **Xna Breakout**: XNA Breakout is a simple Breakout/Arcanoid game based on the XNA Pong game from the previous chapter.

It is fully described and covered in Chapter 3 of my book "Professional XNA Game Programming". The code is quite short and should be easy to understand. (2008-02-10: Now updated to XNA 2.0)

	Game Installer: XnaBreakoutSetup.exe (383 KB)

- Source Code and Game Content: XnaBreakoutSourceCode.zip (316 KB)

- Screenshot:

	[![](http://arenawars.net/XnaProjects/Photo.aspx?Width=320&Height=200&Link=XNABreakoutScreenshot.jpg)](http://arenawars.net/XnaProjects/XNABreakoutScreenshot.jpg)

- **Xna Tetris**: This is a simple, but highly addictive Tetris game. You can control the blocks with your cursor keys, aswd or a game pad and the game works both on Windows and the Xbox 360. Reaching levels above 5 is really hard. My highest level was 9, try to reach more :) (2008-02-10: Now updated to XNA 2.0)

This game introduces the helper classes (chapter 4 of my book) and makes more use of unit testing and game components in XNA.

	Game Installer: XnaTetrisSetup.exe (310 KB)

- Source Code and Game Content: XnaTetrisSourceCode.zip (277 KB)

- Screenshot:

	[![](http://arenawars.net/XnaProjects/Photo.aspx?Width=320&Height=200&Link=XNATetrisScreenshot1.jpg)](http://arenawars.net/XnaProjects/XNATetrisScreenshot1.jpg)

- **Rocket Commander Xna**: XNA port of the famous Rocket Commander game. The game principle stayed the same, but the controls were a little bit simplified to make it more fun on the Xbox 360.

If you want to learn more about the Rocket Commander game, check out its official website [www.RocketCommander.com](http://www.RocketCommander.com) and check out the Video Tutorials on Coding4Fun by MSDN. (2008-02-10: Now updated to XNA 2.0, also supports very big resolutions now and runs faster on the Xbox 360)

	Game Installer: RocketCommanderXnaSetup.exe (16.5 MB)

- Source Code and Game Content: RocketCommanderXnaSourceCode.zip (52.8 MB)

- Screenshot:

	[![](http://arenawars.net/XnaProjects/Photo.aspx?Width=320&Height=200&Link=RocketCommanderXnaScreenshot1.jpg)](http://arenawars.net/XnaProjects/RocketCommanderXnaScreenshot1.jpg)

- **Xna Shooter**: Shoot'n'up game specifically created for my book "Professional XNA Game Programming". It features full HDTV support, runs on Windows and the Xbox 360, 5 weapon types, 5 enemy types, a powerful ship and some power ups. It is quite fun to play and it gets harder and harder the longer you play. Based partly on the Rocket Commander XNA engine, but also features lots of new effects and shaders. (2008-02-10: Now updated to XNA 2.0, also much easier and balanced)

This game and the racing game are the most improved. The game works now much better in high resolutions and on the Xbox 360. But most importantly the game is now much easier, balanced and more fun. Additionally a level percentage is now visible on the bottom and more EMP bombs can be picked up to make it easier at the end of the level.

	Game Installer: XnaShooterSetup.exe (14.9 MB)

- Source Code and Game Content: XnaShooterSourceCode.zip (32.2 MB)

- Screenshot:

	[![](http://arenawars.net/XnaProjects/Photo.aspx?Width=320&Height=200&Link=XnaShooterScreenshot0014.jpg)](http://arenawars.net/XnaProjects/XnaShooterScreenshot0014.jpg)

- **Xna Racing Game**: XNA Racing Game Starter Kit I wrote for [http://creators.xna.com](http://creators.xna.com). More information and more downloads can be found on [http://XnaRacingGame.com](http://XnaRacingGame.com). It runs best on the Xbox 360 in HDTV (1920x1200), but it also runs fine on the PC. (2008-02-10: Now updated to XNA 2.0, driving also improved a lot, better tested on Xbox 360 and fixed some issues).

Following things were improved: Shadow mapping on very big resolutions works now (crashed before), more options for lower quality settings, fixed physics, car now always stays on the road, fixed loopings, cars are much faster now, winning conditions work better now, and fixed several other bugs.

	Game Installer: XnaRacingGameSetup.exe (40.2 MB)

- Source Code and Game Content: XnaRacingGameSourceCode.zip (95.4 MB)

- Screenshot:

	[![](http://arenawars.net/XnaProjects/Photo.aspx?Width=320&Height=200&Link=RacingGameScreenshotBig03.jpg)](http://arenawars.net/XnaProjects/RacingGameScreenshotBig03.jpg)

- **Dungeon Quest GDC**: And finally the Dungeon Quest XNA Game, which was developed in just 4 days on the GDC 2007 at the XNA Contest. Dungeon Quest GDC is a relatively complex 3D role playing game (at least for just 4 days of work). An early version even supported coop multiplayer on the Xbox 360 via splitscreen. The game was developed by Benjamin Nitschke (abi.exDream.com) and Christoph Rienaecker (WAII). (2008-02-10: Now updated to XNA 2.0). This is NOT the full Dungeon Quest game (see www.DungeonQuestGame.com for that), this is just the GDC version.

Please note that the level was reduced to allow loading on the Xbox 360 (which otherwise crashes with an OutOfMemoryException), the game is not fully playable, only the first part is implemented. You can also press F2 to toggle the Options menu and some minor bugs were fixed. But this game is no longer supported, I will not improve it anymore! Please check out the new Dungeon Quest game from www.DungeonQuestGame.com, which is coming in a month or so.

	Game Installer: DungeonQuestGDCSetup.exe (25.6 MB)

- Source Code and Game Content: DungeonQuestGDCSourceCode.zip (67.2 MB)

- Screenshot:

	[![](http://arenawars.net/XnaProjects/Photo.aspx?Width=320&Height=200&Link=DungeonQuest_Day4_01.jpg)](http://arenawars.net/XnaProjects/DungeonQuest_Day4_01.jpg)

Have fun with all the games :)
