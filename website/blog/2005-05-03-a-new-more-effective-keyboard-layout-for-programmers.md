---
title: A new more effective keyboard layout for programmers
author: Benjamin Nitschke
authorURL: https://strict-lang.org/blog/
tags: [Game Development]
---

<table width=800><tr><td>
Hey now, I'm back again. Lets just pretend I didn't stop blogging the last
couple of months ^^ From now on I will try to post stuff every other week,
I still got some interessting topics.

# Quick links

- [About Lost Squadron](#LostSquadron)

- [Todays topic](#TodaysTopic)

- [Dvorak keyboard layout](#Dvorak)

- [CountMostUsedKeys tool](#CountMostUsedKeys)

- [Own keyboard layout](#OwnKeyboardLayout)

- [Useful links](#UsefulLinks)

# About Lost Squadron

The project was paused because I got noone modeling the
missing models (my intern Ivo quit in the middle of the project because he
had to find a job), most of the engine and game logic is pretty much finished
(and has gotten way more complicated than planed). I will post some screens
and info from time to time, usually I will finish up projects like this some
later time when I got the missing resources or time (maybe next chrismas).
Sorry for not informing you about the latest progress, but I talked myself into
continuing the project and realised to late I can't finish it on my own now.

Currently we at exDream have finally started working on the next project and
will produce a nice graphic demo/prototype in the next 3 month. I will try to
sneak in a couple of screenshots of it from time to time.

# Todays topic

A new effective keyboard layout for programmers, especially for c# and c++:

Download AbiKeyboardV9 installer

Download the CountMostUsedKeys program (see below)

CountMostUsedKeys source code for anyone interessted.

2 years ago I was talking with a friend about my english keyboard
layout and discussing why it is way better than the german keyboard layout for
programming (for some keys you even need a special alt gr key combination).
The english keyboard is better because the symbol keys like ()[]{}'":;/ etc.
are positioned more effective. This is the english keyboard for comparsion
with Dvorak and my own layouts below:

We talked a bit about other keyboard layouts like Dvorak, which is way more
effective and relaxing than any qwerty layout, but I got no free time back
then. You will need around a week to learn to type at low speeds and at
least a month to get back to a better typing speed.

# Dvorak

This is the Dvorak us keyboard layout (you can simply select it in windows,
it is pre installed and can be used like any other keyboard layout):

After Arena Wars was finished last year I got finally some time to start
learning Dvorak. Dvorak seems very nice (see the links below for additional
information) and has a lot of advantages for typing "normal" text (but some
people exaggerate "a little").

Anyway, while playing around with Dvorak (us default layout) I really found
some things VERY annoying, especially for coding and playing games:

- It is fairly hard to learn a new layout and getting really back to the old
speed again. Additionally hotkeys you typical need on a computer are totally
crazy and unusable. Hard to learn when you used QWERTY all your life, learning
can be done in a week or so, but really being able to get back to your old
speed can take months (and is painful).

- Ctrl+X, Ctrl+C, Ctrl+V can't be used as easy. I always use my left hand while
my right hand can use the mouse, especially for browsing, code comparing,
getting text from one place to another, etc. and all this happens VERY often!
I know you can also use Shift+Insert, Ctrl+Insert, Shift+Delete, but these
shortkeys are just plain unuseable, maybe for lefties, but the keys still suck.

- Hotkeys can't be used the way they used to be, for some games its possible to
change hotkeys, for others not (like starcraft, at least its not easy to change)
This does not only apply to games, but also a lot for applications, especially
when you remembered just the location where to press and not the name of the hotkey,
e.g. when using photoshop, you have to re-learn the hotkeys. Also stuff like Ctrl+S,
Ctrl+O, Ctrl+F, Ctrl+R, etc. is usually remembered by the positions on the keyboard
and not by the key and relearning this keys is pretty hard!

- Dvorak is optimized for typical english words, but not for programming, some keys
are even worse than the german keyboard layout. But what I really don't like is the
way Dvorak handles symbols like []{};:?+-/, etc.

Its not that QWERTY is really good for coding, especially when typing stuff like ()
or -, = or +, but overall it performs still better than Dvorak (counting only symbols).

I've also collected some interessting facts when comparing Dvorak and QWERTY considering
c#/c++/java code. [Click this link to test it yourself.](http://www.acm.vt.edu/~jmaxwell/dvorak/compare.html)

- When pasting random stuff into the Keyboard Compare Applet, QWERTY performs
almost twice as good as Dvorak (Note: We are not random key generators,
usually we type text or code which makes sense ^^).

- When just pasting c# code stuff without much text like

**if ( a == 0 )**

**{**

**doIt( a!=0?a:0 );**

**} // if**

QWERTY still outperforms Dvorak, which can't be good!

I wanted to code faster and not slower, I don't know anyone using Dvorak
anyway and I could not care less if others can use my keyboard layout or not
(since I use an english keyboard layout anyway and other (german) people
can't even use that ^^).

I created my own keyboard layout to solve all the problems (yeah, now its
getting real geeky), but I based it on the Dvorak layout, which is really
efficient and nice for typing "normal" text (which is still required a lot,
even by crazy coders).

To solve the Ctrl+X, Ctrl+C, Ctrl+V problem I simply moved that keys
to the QWERTY position and exchange the other keys accordingly. This didn't
matter much because there isn't much of a difference between X,C,V and
Q,J,K according to the key usage (see below).

At this time I was already using Dvorak for about a week or two and had spend
a lot of effort into learning and thinking about improvement, I wanted a
perfect solution. I checked typical c# and c++ code and wrote a program to
count how often each key is used. Now I got the most important keys and
asigned the best spot for each symbol using the distance (see the
[Keyboard Compare Applet](#links)) and how much it is used. Using shift is also
a major impact IMO, especially when keys are far away.

So I wrote a little test program to count the used keys in all my *.cs files
in my code folder, check out the results below.

Screenshot of the program (I improved it yesterday, it was a console tool before):

Download the CountMostUsedKeys program.

And the source code for anyone interessted

(may be useful if you want to write some line count tool yourself)

**CountMostUsedKeys results:**

**Search mode=Everything, File type=*.cs, Directory=C:\code\**

**Number of files=4041, Number of lines=2031908, Number of keys=67829575**

<table border=1 width=600>
<tr><td>Type:  </td><td>Keycode: 32</td><td>10,1%</td><td>(6851259 times used)</td>

<tr><td>Type: e</td><td>Keycode: 101</td><td>7,21%</td><td>(4887698 times used)</td>

<tr><td>Type: t</td><td>Keycode: 116</td><td>5,2%</td><td>(3525648 times used)</td>

<tr><td>Type: a</td><td>Keycode: 97</td><td>4,13%</td><td>(2802961 times used)</td>

<tr><td>Type: r</td><td>Keycode: 114</td><td>4,06%</td><td>(2754960 times used)</td>

<tr><td>Type: i</td><td>Keycode: 105</td><td>3,93%</td><td>(2663137 times used)</td>

<tr><td>Type: n</td><td>Keycode: 110</td><td>3,68%</td><td>(2494441 times used)</td>

<tr><td>Type: o</td><td>Keycode: 111</td><td>3,39%</td><td>(2298022 times used)</td>

<tr><td>Type: s</td><td>Keycode: 115</td><td>3,24%</td><td>(2195958 times used)</td>

<tr><td>Type: l</td><td>Keycode: 108</td><td>2,61%</td><td>(1769538 times used)</td>

<tr><td>Type: /</td><td>Keycode: 47</td><td>2,52%</td><td>(1710099 times used)</td>

<tr><td>Type: u</td><td>Keycode: 117</td><td>1,99%</td><td>(1349478 times used)</td>

<tr><td>Type: m</td><td>Keycode: 109</td><td>1,91%</td><td>(1298573 times used)</td>

<tr><td>Type: c</td><td>Keycode: 99</td><td>1,77%</td><td>(1201477 times used)</td>

<tr><td>Type: d</td><td>Keycode: 100</td><td>1,77%</td><td>(1198823 times used)</td>

<tr><td>Type: .</td><td>Keycode: 46</td><td>1,42%</td><td>(964040 times used)</td>

<tr><td>Type: p</td><td>Keycode: 112</td><td>1,41%</td><td>(956931 times used)</td>

<tr><td>Type: g</td><td>Keycode: 103</td><td>1,23%</td><td>(832686 times used)</td>

<tr><td>Type: f</td><td>Keycode: 102</td><td>1,22%</td><td>(827820 times used)</td>

<tr><td>Type: y</td><td>Keycode: 121</td><td>1,15%</td><td>(783356 times used)</td>

<tr><td>Type: h</td><td>Keycode: 104</td><td>1,11%</td><td>(753548 times used)</td>

<tr><td>Type: )</td><td>Keycode: 41</td><td>1,09%</td><td>(739711 times used)</td>

<tr><td>Type: (</td><td>Keycode: 40</td><td>1,09%</td><td>(736841 times used)</td>

<tr><td>Type: ;</td><td>Keycode: 59</td><td>0,86%</td><td>(580753 times used)</td>

<tr><td>Type: b</td><td>Keycode: 98</td><td>0,79%</td><td>(532778 times used)</td>

<tr><td>Type: ,</td><td>Keycode: 44</td><td>0,76%</td><td>(512629 times used)</td>

<tr><td>Type: =</td><td>Keycode: 61</td><td>0,74%</td><td>(503579 times used)</td>

<tr><td>Type: w</td><td>Keycode: 119</td><td>0,62%</td><td>(419356 times used)</td>

<tr><td>etc.</td>

</table>
Note: This stuff does NOT represent every key pressed, hotkeys and errors
and corrections are obviously not saved in the text files.

Same results without space and letters, very useful to assign the most important
symbol keys:

**Search mode=ExceptLetters**
<table border=1 width=600>
<tr><td>Type: /</td><td>Keycode: 47</td><td>2,52%</td><td>(1710099 times used)</td>

<tr><td>Type: .</td><td>Keycode: 46</td><td>1,42%</td><td>(964040 times used)</td>

<tr><td>Type: )</td><td>Keycode: 41</td><td>1,09%</td><td>(739711 times used)</td>

<tr><td>Type: (</td><td>Keycode: 40</td><td>1,09%</td><td>(736841 times used)</td>

<tr><td>Type: ;</td><td>Keycode: 59</td><td>0,86%</td><td>(580753 times used)</td>

<tr><td>Type: ,</td><td>Keycode: 44</td><td>0,76%</td><td>(512629 times used)</td>

<tr><td>Type: =</td><td>Keycode: 61</td><td>0,74%</td><td>(503579 times used)</td>

<tr><td>Type: "</td><td>Keycode: 34</td><td>0,38%</td><td>(255445 times used)</td>

<tr><td>Type: <</td><td>Keycode: 60</td><td>0,32%</td><td>(213786 times used)</td>

<tr><td>Type: ></td><td>Keycode: 62</td><td>0,3%</td><td>(203429 times used)</td>

<tr><td>Type: }</td><td>Keycode: 125</td><td>0,28%</td><td>(187354 times used)</td>

<tr><td>Type: {</td><td>Keycode: 123</td><td>0,28%</td><td>(187017 times used)</td>

<tr><td>Type: +</td><td>Keycode: 43</td><td>0,27%</td><td>(181705 times used)</td>

<tr><td>Type: -</td><td>Keycode: 45</td><td>0,24%</td><td>(159515 times used)</td>

<tr><td>Type: ]</td><td>Keycode: 93</td><td>0,19%</td><td>(130828 times used)</td>

<tr><td>Type: [</td><td>Keycode: 91</td><td>0,19%</td><td>(130687 times used)</td>

<tr><td>Type: _</td><td>Keycode: 95</td><td>0,13%</td><td>(89213 times used)</td>

<tr><td>Type: *</td><td>Keycode: 42</td><td>0,12%</td><td>(83203 times used)</td>

<tr><td>Type: :</td><td>Keycode: 58</td><td>0,11%</td><td>(77487 times used)</td>

<tr><td>Type: !</td><td>Keycode: 33</td><td>0,1%</td><td>(64444 times used)</td>

<tr><td>Type: &</td><td>Keycode: 38</td><td>0,09%</td><td>(58918 times used)</td>

<tr><td>Type: #</td><td>Keycode: 35</td><td>0,07%</td><td>(47258 times used)</td>

<tr><td>Type: |</td><td>Keycode: 124</td><td>0,05%</td><td>(34348 times used)</td>

<tr><td>Type: '</td><td>Keycode: 39</td><td>0,05%</td><td>(31284 times used)</td>

<tr><td>Type: ?</td><td>Keycode: 63</td><td>0,03%</td><td>(19709 times used)</td>

<tr><td>Type: \</td><td>Keycode: 92</td><td>0,02%</td><td>(15340 times used)</td>

<tr><td>Type: %</td><td>Keycode: 37</td><td>0,01%</td><td>(7019 times used)</td>

<tr><td>etc.</td>

</table>

Based on that I created my own keyboard layout, which was updated 9 times
until I was happy with it.

Version 1 looked like this (pretty much like dvorak, some cosmetic changes at the right side):

Version 2: The next thing I did was moved the Z X C V keys back and copied some
keys around, () are moved to normal keys, () is used much more than [] or {}.

In Version 3-6 I tried moving some keys around based on the distance and
effectiveness, but I moved most of them back because they felt really
uncomfortable and were bad for hotkeys. One bigger change was moving the
. , () keys back down, which improves typing speed a lot because we really
need more keys on the left side when using the mouse with the right hand and
when typing the right hand can easily handle most of the symbol keys on the
right side.

Version 7 was pretty much the final version, I trained this version a week
and except some minor cosmetic changes in the upper row everything stayed
this way till the last version:

Version 8 and 9 changed only the positions of J D F K B and the ? | and + -
keys, at first I didn't like the position for b at the right side, but b is
used a lot in combination with vocal keys unlike j, it is much better to have
it on the right side. The + - key on the upper left is now the same as the
key on the lower right (which is not present on all keyboards).

This is the final Version 9 I am using for nearly 6 months now, I got up to
my old speed in the first 1-2 months and now I type even faster and more
relaxed than before (maybe around 400 keystrokes per minute for normal text
if I try hard). I wouldn't suggest changing your keyboard layout just
because you might be a little faster with Dvorak or my keyboard layout,
I think the comfortablity is at least as important as the speed. In my option
the greatest thing about my keyboard layout (or dvorak for normal text) is the fact you can type most of
the time without moving your fingers much (90% of the most used keys are
directly on the center row).

Download AbiKeyboardV9 installer

I was not trying to create the best keyboard layout ever or to make Dvorak
obsolete, I just want to improve it for me and other interessted programmer.
If you get started with Dvorak or my keyboard layout you should use some keyboard
training tool and spend a couple of hours (but not much longer) each day training
it. I found this website very useful: [Learning Dvorak](http://www.gigliwood.com/abcd/abcd.html)

The main reason I wrote this article now was the nagging of some people I told
about this and who wanted to know more, so keep nagging if you want to see
articles like this :)

If you got comments or some ideas to improve this even more, let me now!

# Useful links

[Introducing Dvorak](http://www.mwbrooks.com/dvorak/)

[Keyboard Compare Applet (nice)](http://www.acm.vt.edu/~jmaxwell/dvorak/compare.html)

[Best keyboard layout creation tool, hidden and hard to find, but this is the only free useful keyboard layout creation tool.](http://www.microsoft.com/globaldev/tools/msklc.mspx)

[The Dvorak Keyboard and You](http://www.theworldofstuff.com/dvorak/)

[Changed Dvorak for similar symbol keys](http://www.geocities.com/robm351/dvorak/)

[Learning Dvorak](http://www.gigliwood.com/abcd/abcd.html)

[Pic of Dvorak default Layout (us)](http://www.mwbrooks.com/dvorak/layout.gif)

[Critik to Dvorak](http://wwwpub.utdallas.edu/~liebowit/keys1.html)

[Keyboard Layout Manager (allows to change keyboard layouts) It's shareware.](http://www.klm.freeservers.com)

Some discussions about Dvorak (coder related):

[Dvorak discussion 1](http://groups.google.com/groups?hl=en&lr=&ie=UTF-8&threadm=ASOR9.84243%24na.2303489%40news2.calgary.shaw.ca&rnum=1&prev=/groups%3Fq%3Ddvorak%2Bkeyboard%2Bfor%2Bcoders%26hl%3Den%26lr%3D%26ie%3DUTF-8%26selm%3DASOR9.84243%2524na.2303489%2540news2.calgary.shaw.ca%26rnum%3D1)
[Dvorak discussion 2](http://groups.google.com/groups?hl=en&lr=&ie=UTF-8&threadm=7hdhgl%24rhb%240%40199.201.191.2&rnum=2&prev=/groups%3Fq%3Ddvorak%2Bkeyboard%2Bfor%2Bcoders%26hl%3Den%26lr%3D%26ie%3DUTF-8%26selm%3D7hdhgl%2524rhb%25240%2540199.201.191.2%26rnum%3D2)
[Dvorak discussion 3](http://groups.google.com/groups?hl=en&lr=&ie=UTF-8&selm=3739071D.1B20FA21%40mtu.edu)
</td>

</table>
