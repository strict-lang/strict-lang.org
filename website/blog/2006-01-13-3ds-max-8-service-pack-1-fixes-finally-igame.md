---
title: 3ds Max 8 Service Pack 1 fixes finally IGame
author: Benjamin Nitschke
authorURL: https://strict-lang.org/blog/
tags: [Game Development]
---

<table border="0" cellspacing="5"><tbody><tr><td valign="top">I was posting a major problem of 3ds Max 8 SDK 2 months ago in [this post](http://exdream.dyn.ee/blog/PermaLink.aspx?guid=329a139b-43de-4741-a101-4d1c2fd463fe). Last week Autodesk did finally bring out a Service Pack for 3dsmax 8 which does fix quite a few issues and most importantly for me fixes the bug I mentioned back then.

When initializing IGame everything runs fine, but there is still one problem remaining you might want to be aware of: Because I just used the **IGame.dll** of 3ds Max 7 and there is no support for IGameFX in that dll, I had to use the IDxMaterial interface with help of:

<table border="1"><tbody><tr><td>**IDxMaterial* iDxMat = (IDxMaterial*) maxMat->GetInterface(IDXMATERIAL_INTERFACE);**</td>

</tbody></table>

Guess what! That doesn't work anymore (immediate crash in 3dsmax), but since we have access to IGameFX now without crashing when initializing IGame, it is pretty easy now to get IGameFX with:

<table border="1"><tbody><tr><td>**IGameFX* matFx = material->GetIGameFX();**</td>

</tbody></table>and for example to get the shader effect filename:

<table border="1"><tbody><tr><td>**shaderFilename = matFx->GetEffectFileName();**</td>

</tbody></table> Other than that everything works fine with the new 3ds Max 8 SP1 version and the modeler guys report that few other cool things are fixed. You can check that out here:

[http://usa.autodesk.com/adsk/servlet/ps/dl/item?siteID=123112&id=6487160&linkID=5573636](http://usa.autodesk.com/adsk/servlet/ps/dl/item?siteID=123112&id=6487160&linkID=5573636)

</td><td valign="top"></td>

</tbody></table>
