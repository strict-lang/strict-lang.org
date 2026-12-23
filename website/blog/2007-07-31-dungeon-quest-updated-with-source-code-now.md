---
title: Dungeon Quest Updated with Source Code now
author: Benjamin Nitschke
authorURL: https://strict-lang.org/blog/
tags: [Game Development]
---

Hey! Finally some News about Game Development again. All this Silverlight and VS2008 stuff is nice, but XNA has become pretty popular recently (lots of posts in blogs, more articles everywhere and a lot more news).

Anyway, I wanted to release the Dungeon Quest Source Code for several months now, but I never found the time to package everything up, do some cleanup and release it. Recently some people have requested the source code and emails keep coming in. To finally make everyone happy, here is the new Dungeon Quest version with some nice additions, much cleaner code with quite a lot of refactoring and some nice unit tests (see below). This version also does not require PS3.0 anymore, you can now run Dungeon Quest on a PS2.0 graphic card!

First of all: The downloads, all of them can be found on [XnaProjects.net](http://XnaProjects.net) too:

- DungeonQuestSetup.exe (40 MB): Game installer for Windows with everything you need to play.

- DungeonQuestSourceCodeAndContent.zip (103 MB): Full Dungeon Quest source code with all content files.
Please note that the collada files (xml text format) and the sound/music are very big (extracted ~200 MB).
This download also contains the full game in the bin/debug/ directory, you only need to download this file
for development and testing.
 Contains solution and project files for VS2005, VC# Express (XNA Express) and Xbox 360!

- [DungeonQuest.wmv (21 MB)](http://ArenaWars.net/XnaProjects/DungeonQuest.wmv): Higher quality version of the YouTube video below

Here is the good old YouTube video from the game to give you a first view if you don't know about Dungeon Quest yet.

<iframe width="560" height="315" src="https://www.youtube.com/embed/FO1PNgIwjB4" frameborder="0" allowfullscreen></iframe>

If you want to drive into the source code I highly recommend starting all the unit tests in Program.cs after checking out the directory structure of the project:

- **UIManager.TestUI();**
Show the graphical user interface of the game (boxes for health, player values, rpg levels, etc.)

- **ShaderTests.TestNormalMappingShader();**
Test the normal mapping shader, for more shader tests check out the XNA Rocket Commander and XNA Racing Game projects.

- **ColladaModel.TestCaveColladaModelScene();**
This tests the big cave collada file (80 MB) and renders it with the cave shader. Looks very nice.

- **ColladaModel.TestLoadStaticModel();**
This is straight from the SkiningColladaModelsWithXNA project from February. This test show shows a static collada model.

- **AnimatedColladaModel.TestPlayerColladaModelScene();**
Also from the SkinningColladaModelsWithXNA project. This shows the player or the goblins running, dying, staying, etc.
This is a useful unit test to test animations for skinned collada models.

- **PostScreenGlow.TestPostScreenGlow();**
Test post screen glow, more details can be found in the Rocket Commander tutorials and most of my XNA projects.

- **PlaneRenderer.TestRenderingPlaneXY();**
Test to render a plane on the ground, which is also used in some other tests. Also good for testing shaders.

- **ShadowMapShader.TestShadowMapping();**
Test Shadow Mapping unit test, pretty complex stuff, but kinda nice for this game. More details can be found in my book, this is a complex topic and involves a lot of finetuning to get it right.

- **EffectManager.TestEffects();**
Since DungeonQuest uses some effects for fire, smoke, blood, etc. it has a simple effect system build in. Use this test to see whats possible and to extend the effect system.

- **StringHelper.TestConvertStringToFloatArray();**
An example of a dynamic unit test, which can also be started from NUnit or TestDriven.Net (right click if you have the addin installed).

- **Sound.TestPlaySounds();**
And another test to play the sound effects used in the game, just press A, B, 1, 2, 3, etc. to play sounds.

- **ColladaModel.TestCaveColladaModelSceneSplitScreen();**
This test shows how the engine supports split screen support, but it was never fully implemented into the game itself yet.
To finish this the game logic + handling input from 2nd player has to be implemented.

Some Screenshots from the [last post on my blog about Dungeon Quest](http://exdream.no-ip.info/blog/2007/03/16/TheDungeonQuestGame.aspx):

[![](http://exdream.no-ip.info/blog/content/binary/DungeonQuestScreenshot0001small.jpg)](http://exdream.no-ip.info/blog/ct.ashx?id=ff31f4b8-bea4-456b-8e87-68ba7cb2b07b&url=http%3a%2f%2fexdream.no-ip.info%2fblog%2fcontent%2fbinary%2fDungeonQuestScreenshot0001.jpg)

Ok, let's get started. What is this guy doing there. He doesn't look very friendly, maybe it is better to hit him in the head!

[![](http://exdream.no-ip.info/blog/content/binary/DungeonQuestScreenshot0004small.jpg)](http://exdream.no-ip.info/blog/ct.ashx?id=ff31f4b8-bea4-456b-8e87-68ba7cb2b07b&url=http%3a%2f%2fexdream.no-ip.info%2fblog%2fcontent%2fbinary%2fDungeonQuestScreenshot0004.jpg)

First quest completed. This key is important to open the door to the second level.

[![](http://exdream.no-ip.info/blog/content/binary/DungeonQuestScreenshot0006small.jpg)](http://exdream.no-ip.info/blog/ct.ashx?id=ff31f4b8-bea4-456b-8e87-68ba7cb2b07b&url=http%3a%2f%2fexdream.no-ip.info%2fblog%2fcontent%2fbinary%2fDungeonQuestScreenshot0006.jpg)

Nonstop fighting action. Well, at least if you don't lose your way.

[![](http://exdream.no-ip.info/blog/content/binary/DungeonQuestScreenshot0009small.jpg)](http://exdream.no-ip.info/blog/ct.ashx?id=ff31f4b8-bea4-456b-8e87-68ba7cb2b07b&url=http%3a%2f%2fexdream.no-ip.info%2fblog%2fcontent%2fbinary%2fDungeonQuestScreenshot0009.jpg)

This is how it looks like after I got angry. I told those guys, don't start any fights!

[![](http://exdream.no-ip.info/blog/content/binary/DungeonQuestScreenshot0011small.jpg)](http://exdream.no-ip.info/blog/ct.ashx?id=ff31f4b8-bea4-456b-8e87-68ba7cb2b07b&url=http%3a%2f%2fexdream.no-ip.info%2fblog%2fcontent%2fbinary%2fDungeonQuestScreenshot0011.jpg)

Ohh no. I did not use all my skills (see right side) and this Ogre killed me too quickly. I guess I have to start over.

[![](http://exdream.no-ip.info/blog/content/binary/DungeonQuestScreenshot0012small.jpg)](http://exdream.no-ip.info/blog/ct.ashx?id=ff31f4b8-bea4-456b-8e87-68ba7cb2b07b&url=http%3a%2f%2fexdream.no-ip.info%2fblog%2fcontent%2fbinary%2fDungeonQuestScreenshot0012.jpg)

The credit screen when the game ends. Notice my book :)

[![](http://exdream.no-ip.info/blog/content/binary/DungeonQuestScreenshot0016small.jpg)](http://exdream.no-ip.info/blog/ct.ashx?id=ff31f4b8-bea4-456b-8e87-68ba7cb2b07b&url=http%3a%2f%2fexdream.no-ip.info%2fblog%2fcontent%2fbinary%2fDungeonQuestScreenshot0016.jpg)

No reason to stop, let's start over and try again. The fight is
continuing. The game is not that hard, you just have to use all skills
and avoid being hit by fireballs or big enemies when you have low hit
points.

I hope you like Dungeon Quest and that the source code can be useful for your XNA projects. Enjoy!
