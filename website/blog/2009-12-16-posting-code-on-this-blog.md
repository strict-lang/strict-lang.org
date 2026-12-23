---
title: Posting code on this blog
author: Benjamin Nitschke
authorURL: https://strict-lang.org/blog/
tags: [Reviews]
---

![](/blog-media/2009/12/syntax-highlighter.png)
A few little tricks on how to blog code or any text files for that matter (.txt, .xml, .cs, .cpp, etc.):

You can use the Code Style from the Editor, but that code will just be monofont and handle the spacing, newlines and tabs if you paste it into the non-html editor.

A better way, but sadly incompatible with the non-html editor is to use the following tags (must be done in raw html mode and you should do it when all the rest of the text is written):

```xml
<pre class="brush: csharp">
```

or use

```xml
<pre class="brush: xml">
```

for xml, etc.

When you are done with your code block, just close it with

```xml
</pre>
```

To post images in the upper right corner like I always do, just upload an image, go to html mode and copy it to the very start of the blog post and add style="float:right" to the img tag!

References:

- [SyntaxHiglighter Wiki](http://alexgorbatchev.com/wiki/SyntaxHighlighter:Brushes:CSharp)

- Other brush names:
<table width="100%" cellspacing="0" cellpadding="0" border="0" class="matrix"><tbody><tr><td></td><td></td>

 <tr> <td>[Bash/shell](http://alexgorbatchev.com/wiki/SyntaxHighlighter:Brushes:Bash)</td><td>bash, shell</td><td></td>

 <tr> <td>**C#**</td><td>c-sharp, csharp</td><td></td>

 <tr> <td>[C++](http://alexgorbatchev.com/wiki/SyntaxHighlighter:Brushes:Cpp)</td><td>cpp, c</td><td></td>

 <tr> <td>[CSS](http://alexgorbatchev.com/wiki/SyntaxHighlighter:Brushes:CSS)</td><td>css</td><td></td>

 <tr> <td>[Delphi](http://alexgorbatchev.com/wiki/SyntaxHighlighter:Brushes:Delphi)</td><td>delphi, pas, pascal</td><td></td>

 <tr> <td>[Diff](http://alexgorbatchev.com/wiki/SyntaxHighlighter:Brushes:Diff)</td><td>diff, patch</td><td></td>

 <tr> <td>[Groovy](http://alexgorbatchev.com/wiki/SyntaxHighlighter:Brushes:Groovy)</td><td>groovy</td><td></td>

 <tr> <td>[JavaScript](http://alexgorbatchev.com/wiki/SyntaxHighlighter:Brushes:JavaScript)</td><td>js, jscript, javascript</td><td></td>

 <tr> <td>[Java](http://alexgorbatchev.com/wiki/SyntaxHighlighter:Brushes:Java)</td><td>java</td><td></td>

 <tr> <td>[JavaFX](http://alexgorbatchev.com/wiki/SyntaxHighlighter:Brushes:JavaFX)</td><td>jfx, javafx</td><td></td>

 <tr> <td>[Perl](http://alexgorbatchev.com/wiki/SyntaxHighlighter:Brushes:Perl)</td><td>perl, pl</td><td></td>

 <tr> <td>[PHP](http://alexgorbatchev.com/wiki/SyntaxHighlighter:Brushes:PHP)</td><td>php</td><td></td>

 <tr> <td>[Plain Text](http://alexgorbatchev.com/wiki/SyntaxHighlighter:Brushes:Plain)</td><td>plain, text</td><td></td>

 <tr> <td>[PowerShell](http://alexgorbatchev.com/wiki/SyntaxHighlighter:Brushes:PowerShell)</td><td>ps, powershell</td><td></td>

 <tr> <td>[Python](http://alexgorbatchev.com/wiki/SyntaxHighlighter:Brushes:Python)</td><td>py, python</td><td></td>

 <tr> <td>[Ruby](http://alexgorbatchev.com/wiki/SyntaxHighlighter:Brushes:Ruby)</td><td>rails, ror, ruby</td><td></td>

 <tr> <td>[Scala](http://alexgorbatchev.com/wiki/SyntaxHighlighter:Brushes:Scala)</td><td>scala</td><td></td>

 <tr> <td>[SQL](http://alexgorbatchev.com/wiki/SyntaxHighlighter:Brushes:SQL)</td><td>sql</td><td></td>

 <tr> <td>[Visual Basic](http://alexgorbatchev.com/wiki/SyntaxHighlighter:Brushes:VB)</td><td>vb, vbnet</td><td></td>

 <tr> <td>[XML](http://alexgorbatchev.com/wiki/SyntaxHighlighter:Brushes:XML)</td><td>xml, xhtml, xslt, html, xhtml</td>

</tbody></table>
