---
title: Right Margin Line in Visual Studio 2008
author: Benjamin Nitschke
authorURL: https://strict-lang.org/blog/
tags: [Game Development]
---

I might have blogged about this before, but I could not find my own blog post, so why not blog it again.

Since the recent [CodeRush 10 beta](http://www.devexpress.com/Products/Visual_Studio_Add-in/Coding_Assistance/index.xml), which works in [VS2010 RC](http://msdn.microsoft.com/en-us/vstudio/dd582936.aspx) finally, there is no more Right Margin line that can be enabled under Options->Editors->Painting. I also tried to enable some modules, but I cannot see the margin line anymore (works fine with CodeRush 9).

Well, in Visual Studio you can also enable a margin line with a registry entry at:

```xml
[HKEY_CURRENT_USER\Software\Microsoft\VisualStudio\9.0\Text Editor]
"Guides"="RGB(64,64,192) 79"
```

This will produce a blue margin line right before the 80th column. It looks good on white and black backgrounds, but you can of course change it easily to any color and position. If you don't want to go into regedit, just execute this handy [RightMarginLineVS2008.reg (280 bytes)](/blog-media/2010/2/RightMarginLineVS2008.reg) file.
