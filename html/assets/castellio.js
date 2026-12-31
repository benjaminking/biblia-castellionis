/* castellio.js: footnotes opened and closed by their letters (or a note's ×) and set under the line their letter
   stands in, all notes at once, cross-references on a narrow screen, a dark or light page, the lists of books and
   chapters and the chapter shown in the bar, and side headings in the left margin kept from running into each
   other. */
(function () {
  "use strict";
  var root = document.documentElement;

  // ---- A dark or light page: as the system is set until the reader chooses (kept in localStorage) ----------------
  var darkQuery = window.matchMedia ? window.matchMedia("(prefers-color-scheme: dark)") : null;
  function isDark() {
    var t = root.getAttribute("data-theme");
    return t ? t === "dark" : !!(darkQuery && darkQuery.matches);
  }
  function showTheme() {
    document.querySelectorAll(".bar .theme").forEach(function (b) {
      b.setAttribute("aria-pressed", isDark() ? "true" : "false");
    });
  }
  function toggleTheme() {
    var t = isDark() ? "light" : "dark";
    root.setAttribute("data-theme", t);
    try { localStorage.setItem("castellio-theme", t); } catch (e) { /* (storage refused: this page only) */ }
    showTheme();
  }

  // ---- Footnotes -----------------------------------------------------------------------------------------------
  // An opened note is moved to the end of the line its letter stands in: the text before it, the letter included,
  // stays as it was, and the rest of the paragraph goes on below the note. The note is an inline box as wide as the
  // paragraph (CSS), so the line before it ends as a line that wraps, still justified.
  function noteOf(a) { return document.getElementById(a.getAttribute("aria-controls")); }
  function callerOf(note) { return document.querySelector('a.fn[aria-controls="' + note.id + '"]'); }

  function blockOf(el) {                       // the block whose lines the letter stands in
    for (var n = el.parentNode; n && n !== document.body; n = n.parentNode) {
      var d = getComputedStyle(n).display;
      if (d !== "inline" && d !== "contents") return n;
    }
    return document.body;
  }

  var range = document.createRange();

  function firstBelow(t, limit) {              // the first character of a text node set below the limit, or -1
    range.selectNodeContents(t);
    var rs = range.getClientRects();
    if (!rs.length || rs[rs.length - 1].top <= limit) return -1;
    for (var i = 0; i < t.data.length; i++) {
      range.setStart(t, i);
      range.setEnd(t, i + 1);
      var r = range.getClientRects();
      if (r.length && r[0].top > limit) return i;
    }
    return -1;
  }

  // Where the letter's line ends: {node, offset} (a text node), {before: element} or null (the end of the block)
  function lineEnd(a, block) {
    var limit = a.getBoundingClientRect().bottom;       // anything set lower is on a later line
    function next(n, skip) {
      if (!skip && n.firstChild) return n.firstChild;
      for (; n && n !== block; n = n.parentNode) if (n.nextSibling) return n.nextSibling;
      return null;
    }
    for (var n = next(a, true); n; ) {
      if (n.nodeType === 3) {
        var i = firstBelow(n, limit);
        if (i >= 0) {
          var s = n.data;
          // broken inside a word, at a soft hyphen: the note goes right after it, so the line still ends with the
          // hyphen. (The browser may count the letter after the break as still on the upper line: the break is the
          // last soft hyphen of the word whose letter before it stands on the upper line.)
          if (i > 0 && !/[\s\-\u2013\u2014\/]/.test(s.charAt(i - 1))) {
            var w = i, at = -1;
            while (w > 0 && !/\s/.test(s.charAt(w - 1))) w--;
            for (var k = i - 1; k > w; k--) {
              if (s.charAt(k) !== "\u00ad") continue;
              range.setStart(n, k - 1);
              range.setEnd(n, k);
              var r = range.getClientRects();
              if (r.length && r[0].top <= limit) { at = k + 1; break; }
            }
            i = at > 0 ? at : w;
          }
          return { node: n, offset: i };
        }
        n = next(n, true);
        continue;
      }
      if (n.nodeType !== 1) { n = next(n, true); continue; }
      if (n.classList.contains("note")) {
        // another open note at this line's end: this one goes above it if its letter comes first
        var c = n.classList.contains("open") && callerOf(n);
        if (c && (a.compareDocumentPosition(c) & Node.DOCUMENT_POSITION_FOLLOWING)) return { before: n };
        n = next(n, true);
        continue;
      }
      var cs = getComputedStyle(n);
      if (cs.display === "none" || cs.position === "absolute" || cs.position === "fixed" || cs.cssFloat !== "none") {
        n = next(n, true);                     // out of the lines: the margins, the dropped chapter number
        continue;
      }
      if (cs.display !== "inline" && cs.display !== "contents") {
        if (cs.display.indexOf("inline") === 0) {        // an inline block: a character of the line
          if (n.getBoundingClientRect().top > limit) return { before: n };
          n = next(n, true);
          continue;
        }
        return { before: n, block: true };     // a block in the text (a side heading on a narrow screen)
      }
      n = next(n, false);
    }
    return null;
  }

  function place(note, block, at) {
    // after the paragraph's last line, or a line that a block in the text ends: a line break keeps that line
    // unjustified, as it was
    var br = null;
    if (!at || at.block) {
      br = document.createElement("br");
      br.className = "nbr";
    }
    if (!at) {
      block.appendChild(br);
      block.appendChild(note);
      return;
    }
    var start = at.before || at.node;
    if (at.before || at.offset === 0) {        // at an element's start: split above it, not inside it
      while (start.parentNode !== block && !start.previousSibling) start = start.parentNode;
      range.setStartBefore(start);
    } else {
      range.setStart(at.node, at.offset);
    }
    range.setEnd(block, block.childNodes.length);
    var rest = range.extractContents();        // (the inline elements the line end falls in are split in two)
    if (br) block.appendChild(br);
    block.appendChild(note);
    block.appendChild(rest);
  }

  function addClose(note) {
    if (note.querySelector(".nx")) return;
    var x = document.createElement("button");
    x.type = "button";
    x.className = "nx";
    x.setAttribute("aria-label", "Close the note");
    x.setAttribute("lang", "en");
    x.textContent = "\u00d7";
    note.insertBefore(x, note.firstChild);
  }

  function openNote(a) {
    var note = noteOf(a);
    if (!note || note.classList.contains("open")) return;
    addClose(note);
    var block = blockOf(a);
    place(note, block, lineEnd(a, block));
    note.classList.add("open");
    a.setAttribute("aria-expanded", "true");
  }

  function closeNote(a) {
    var note = noteOf(a);
    if (note) {
      note.classList.remove("open");
      var br = note.previousSibling;
      if (br && br.nodeType === 1 && br.classList.contains("nbr")) br.parentNode.removeChild(br);
    }
    a.setAttribute("aria-expanded", "false");
  }

  // Many notes at once (closed ones, in the text's order): every line end found first, then the notes put in from
  // the last up, so that each insertion leaves the places still to fill as they were measured (a note only moves
  // what comes after it); notes whose letters share a line go in together, in the letters' order.
  function openNotes(list) {
    var plans = [], drop = [];
    list.forEach(function (a) {
      var note = noteOf(a);
      if (!note || note.classList.contains("open")) return;
      // (beside a dropped chapter number a note changes the lines after it: those notes are set one by one, below)
      if (blockOf(a).classList.contains("drop")) { drop.push(a); return; }
      var block = blockOf(a), at = lineEnd(a, block);
      plans.push({ a: a, note: note, block: block, at: at });
    });
    function same(p, q) {
      if (p.block !== q.block) return false;
      if (!p.at || !q.at) return !p.at && !q.at;
      return p.at.before ? p.at.before === q.at.before : p.at.node === q.at.node && p.at.offset === q.at.offset;
    }
    for (var i = plans.length - 1; i >= 0; i--) {
      var p = plans[i], q = plans[i + 1];
      addClose(p.note);
      if (q && same(p, q)) q.note.parentNode.insertBefore(p.note, q.note);
      else place(p.note, p.block, p.at);
    }
    plans.forEach(function (p) {
      p.note.classList.add("open");
      p.a.setAttribute("aria-expanded", "true");
    });
    // A word an earlier note took down to the next line can push a later line's end past its note: such a note is
    // set again, measured afresh (in the text's order, so each check sees the notes before it in place)
    drop.forEach(openNote);
    plans.forEach(function (p) {
      if (!fits(p.a, p.note)) { closeNote(p.a); openNote(p.a); }
    });
  }

  // Whether the text before a note ends on its letter's line
  function fits(a, note) {
    var limit = a.getBoundingClientRect().bottom, block = note.parentNode;
    var w = document.createTreeWalker(block, NodeFilter.SHOW_TEXT, null), t;
    w.currentNode = note;
    while ((t = w.previousNode())) {
      if (t.parentNode.closest(".note, .sn, .dropcap, a.fn") || !/\S/.test(t.data)) continue;
      var k = t.data.replace(/\s+$/, "").length;
      range.setStart(t, k - 1);
      range.setEnd(t, k);
      var r = range.getClientRects();
      return !r.length || r[0].top <= limit;
    }
    return true;
  }

  // The window's width changed: the lines end elsewhere, so the open notes are set again
  function replaceNotes() {
    var open = Array.prototype.slice.call(document.querySelectorAll('a.fn[aria-expanded="true"]'));
    open.forEach(closeNote);
    openNotes(open);
  }

  document.addEventListener("click", function (e) {
    if (!e.target.closest) return;
    var a = e.target.closest("a.fn");
    if (a) {
      e.preventDefault();
      if (a.getAttribute("aria-expanded") === "true") closeNote(a); else openNote(a);
      placeSideHeadings();
      return;
    }
    var x = e.target.closest(".note .nx");
    if (x) {
      var c = callerOf(x.closest(".note"));
      if (c) { closeNote(c); c.focus(); }
      placeSideHeadings();
      return;
    }
    var b = e.target.closest(".bar button");
    if (!b) return;
    if (b.classList.contains("theme")) { toggleTheme(); return; }
    var on = b.getAttribute("aria-pressed") !== "true";
    b.setAttribute("aria-pressed", on ? "true" : "false");
    if (b.classList.contains("allnotes")) {
      var all = Array.prototype.slice.call(document.querySelectorAll("a.fn"));
      if (on) openNotes(all); else all.forEach(closeNote);
    } else if (b.classList.contains("xrefs")) {
      root.classList.toggle("show-xrefs", on);
      replaceNotes();
    }
    placeSideHeadings();
  });

  // ---- The book and chapter buttons: one list open at a time; closed by a choice, a click elsewhere or Escape ----
  function closeMenus(except) {
    document.querySelectorAll("details.pick[open]").forEach(function (d) { if (d !== except) d.open = false; });
  }
  document.addEventListener("toggle", function (e) {
    if (e.target.matches && e.target.matches("details.pick") && e.target.open) closeMenus(e.target);
  }, true);
  document.addEventListener("click", function (e) {
    var d = e.target.closest && e.target.closest("details.pick");
    if (!d) closeMenus();
    else if (e.target.closest(".menu a")) d.open = false;
  });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeMenus(); });

  // The chapter (or section) shown: the last whose start has gone up past the bar
  var marks = [], curLabel = null, curLink = null, shown = null;
  function setupMarks() {
    curLabel = document.querySelector(".pick.chap .cur");
    if (!curLabel) return;
    marks = Array.prototype.map.call(document.querySelectorAll(".pick.chap .menu a"), function (a) {
      return { el: document.getElementById(decodeURIComponent(a.getAttribute("href").slice(1))), a: a };
    }).filter(function (m) { return m.el; });
  }
  function trackChapter() {                   // (a binary search: a few positions read on each scroll event)
    if (!marks.length) return;
    var bar = document.querySelector(".bar"), line = (bar ? bar.getBoundingClientRect().bottom : 0) + 12;
    var lo = 0, hi = marks.length - 1, k = 0;
    while (lo <= hi) {
      var mid = (lo + hi) >> 1;
      if (marks[mid].el.getBoundingClientRect().top <= line) { k = mid; lo = mid + 1; } else hi = mid - 1;
    }
    var m = marks[k];
    if (m === shown) return;
    shown = m;
    curLabel.textContent = m.a.textContent;
    if (curLink) curLink.removeAttribute("aria-current");
    m.a.setAttribute("aria-current", "location");
    curLink = m.a;
  }
  function barHeight() {                       // links to a verse or a chapter land below the bar, not under it
    var bar = document.querySelector(".bar");
    if (bar && getComputedStyle(bar).position === "sticky") root.style.scrollPaddingTop = (bar.offsetHeight + 8) + "px";
  }

  // A link to a note (#n12) opens it
  function openTarget() {
    var id = location.hash.slice(1);
    if (!/^n\d+$/.test(id)) return;
    var a = document.querySelector('a.fn[aria-controls="' + id + '"]');
    if (a) { openNote(a); placeSideHeadings(); }
  }

  // Side headings in the left margin stand on the line where their matter begins (CSS: absolutely placed at their
  // own place in the text); one that would run into the one above is moved down below it.
  var placing = false;
  function placeSideHeadings() {
    if (placing) return;
    placing = true;
    requestAnimationFrame(function () {
      var notes = document.querySelectorAll(".sh");
      if (!notes.length || getComputedStyle(notes[0]).position !== "absolute") {
        notes.forEach(function (n) { n.style.top = ""; });
        placing = false;
        return;
      }
      notes.forEach(function (n) { n.style.top = ""; });
      var tops = Array.prototype.map.call(notes, function (n) { return n.offsetTop; });
      var bottom = -Infinity;
      notes.forEach(function (n, i) {
        var top = Math.max(tops[i], bottom + 4);
        if (top !== tops[i]) n.style.top = top + "px";
        bottom = top + n.offsetHeight;
      });
      placing = false;
    });
  }

  // Copied text without the soft hyphens the pages put in long words
  document.addEventListener("copy", function (e) {
    var sel = window.getSelection ? window.getSelection().toString() : "";
    if (!sel || sel.indexOf("\u00ad") < 0 || !e.clipboardData) return;
    e.clipboardData.setData("text/plain", sel.replace(/\u00ad/g, ""));
    e.preventDefault();
  });

  var timer, width = window.innerWidth;
  window.addEventListener("resize", function () {
    clearTimeout(timer);
    timer = setTimeout(function () {
      if (window.innerWidth !== width) { width = window.innerWidth; replaceNotes(); }
      placeSideHeadings();
      barHeight();
      trackChapter();
    }, 120);
  });
  window.addEventListener("scroll", trackChapter, { passive: true });
  window.addEventListener("hashchange", openTarget);
  if (darkQuery && darkQuery.addEventListener) darkQuery.addEventListener("change", showTheme);
  document.addEventListener("DOMContentLoaded", function () {
    showTheme(); barHeight(); setupMarks(); openTarget(); placeSideHeadings(); trackChapter();
  });
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(function () { replaceNotes(); placeSideHeadings(); });
  }
  window.addEventListener("load", placeSideHeadings);
})();
