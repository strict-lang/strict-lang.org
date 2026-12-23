---
title: "Visual Studio 2010 Delayed, VS2010 RC coming in February 2010"
author: Benjamin Nitschke
authorURL: https://strict-lang.org/blog/
tags: [Game Development, Reviews]
---

![VS2010 logo](/blog-media/2010/1/vs2010_logo.jpg)

It is almost old news that [Visual Studio 2010 was delayed from March 2010 to some unanounced date a few weeks later](http://www.codeguru.com/cpp/v-s/devstudio_macros/visualstudionet/article.php/c16635) (plus [the beta period was extended](http://blogs.msdn.com/somasegar/archive/2009/12/17/visual-studio-2010-and-net-framework-4-beta-period-extended.aspx)). However, many people I know are not doing anything with VS2010 Beta2 yet and only want to switch to VS2010 when it is really stable plus many addins are available. As reported 3 months ago (when VS2010 came out in Oct2009) we were pretty happy with VS2010 Beta 2, most things worked just fine, but we could not use CodeRush. Without CodeRush most team members were far less productive, so we switched back to VS2008 after a few days. Since DevExpress has not released a VS2010 compatible version of CodeRush yet (see [their 2010 roadmap, CodeRush 2010 will be released when VS2010 is final](http://www.devexpress.com/Home/Announces/Roadmap-2010.xml)), we are still using VS2008.

However, I am currently writing an addin for our engine and I really want to replace [xunit](http://xunit.codeplex.com/)/[TestDriven.net](http://www.testdriven.net/) because it just does not work for us anymore. We have a lot of problems with other platforms, with static unit tests, graphical tests, logging, etc. Instead of living or circumventing all these problems (this is what we have done in the last few months) we really want to be more productive and have things just work, which is especially important for unit tests IMO. I like writing [VS2010 addins](http://msdn.microsoft.com/en-us/vsx/default.aspx) much more than to fiddle around with the VS2008 SDK and since we will switch soon anyway, I will write this plugin in VS2010. In the meantime we will try to use some simple VS macros to accomplish basic testing jobs. I will blog more about this in a bit.
