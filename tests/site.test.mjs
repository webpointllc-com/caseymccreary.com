import { test } from "node:test";
import assert from "node:assert/strict";
import { readdirSync, readFileSync, statSync, existsSync } from "node:fs";
import { dirname, join, relative } from "node:path";
import { fileURLToPath } from "node:url";
import { Script } from "node:vm";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const SITE = join(ROOT, "site");

const PAGES = [
  { file: "index.html", canonical: "https://www.caseymccreary.com/" },
  { file: "music.html", canonical: "https://www.caseymccreary.com/music" },
  { file: "video.html", canonical: "https://www.caseymccreary.com/video" },
  { file: "privacy.html", canonical: "https://www.caseymccreary.com/privacy" },
];

const OPTIONAL = [
  { file: "bio.html", canonical: "https://www.caseymccreary.com/bio" },
  { file: "news.html", canonical: "https://www.caseymccreary.com/news" },
  { file: "shop.html", canonical: "https://www.caseymccreary.com/shop" },
];

const OWN = new Set(["/", "/music", "/video", "/bio", "/news", "/shop", "/privacy"]);
const PLAY_SONGS = 19;
const PLAY_VIDEOS = 7;
const AUDIO = join(SITE, "audio");
const FILMS = join(SITE, "films");
const HOLIDAY = join(SITE, "holiday.js");

function read(rel) {
  return readFileSync(join(ROOT, rel), "utf8");
}

function presentPages() {
  const extra = OPTIONAL.filter((p) => existsSync(join(SITE, p.file)));
  return PAGES.concat(extra);
}

function walk(dir, out = []) {
  for (const name of readdirSync(dir)) {
    if (name === ".git") continue;
    const full = join(dir, name);
    if (statSync(full).isDirectory()) walk(full, out);
    else out.push(full);
  }
  return out;
}

function songsWithSound(html) {
  const ids = [];
  const re = /\{id:'([^']+)'[^}]*\b(?:mp3|wav):'[^']+'/g;
  let m;
  while ((m = re.exec(html))) ids.push(m[1]);
  return ids;
}

function videosThatPlay(html) {
  const block = html.match(/const VIDEOS=\[([\s\S]*?)\];/);
  assert.ok(block, "VIDEOS list missing");
  const ids = [];
  const re = /\{id:'([^']+)'[^}]*\b(?:yt|mp4):'[^']+'/g;
  let m;
  while ((m = re.exec(block[1]))) ids.push(m[1]);
  return ids;
}

function ownLinks(html) {
  const found = [];
  const patterns = [
    /https?:\/\/(?:www\.)?caseymccreary\.com(\/[^"'\\\s]*)?/gi,
    /(?:href|src)=["'](\/[^"']*)["']/gi,
  ];
  for (const re of patterns) {
    let m;
    while ((m = re.exec(html))) {
      let path = m[1] || "/";
      if (!path.startsWith("/")) path = "/" + path;
      path = path.split("#")[0].split("?")[0];
      if (path.length > 1 && path.endsWith("/")) path = path.slice(0, -1);
      found.push(path || "/");
    }
  }
  return found;
}

test("required pages exist with the canonical line right after the title", () => {
  for (const page of presentPages()) {
    const path = join(SITE, page.file);
    assert.ok(existsSync(path), page.file + " is missing");
    const html = readFileSync(path, "utf8");
    const title = html.match(/<title>.*?<\/title>\n/);
    assert.ok(title, page.file + " has no title line");
    const after = html.slice(title.index + title[0].length);
    const want = `<link rel="canonical" href="${page.canonical}">\n`;
    assert.ok(after.startsWith(want), page.file + " is missing its canonical line");
  }
  assert.ok(existsSync(join(SITE, "404.html")), "404.html is missing");
  assert.ok(existsSync(join(SITE, ".nojekyll")), ".nojekyll is missing");
});

test("each page keeps base target _top and the casey-embed message, Privacy too", () => {
  for (const page of presentPages()) {
    const html = readFileSync(join(SITE, page.file), "utf8");
    assert.match(html, /<base target="_top">/, page.file + " is missing <base target=\"_top\">");
    assert.match(html, /casey-embed/, page.file + " is missing the casey-embed message");
  }
});

test("every inline script compiles", () => {
  const files = presentPages().map((p) => p.file).concat(["404.html"]);
  for (const file of files) {
    const html = readFileSync(join(SITE, file), "utf8");
    const re = /<script\b([^>]*)>([\s\S]*?)<\/script>/gi;
    let m;
    let n = 0;
    while ((m = re.exec(html))) {
      if (/\bsrc\s*=/.test(m[1])) continue;
      n += 1;
      try {
        new Script(m[2], { filename: file + "#" + n });
      } catch (err) {
        assert.fail(file + " script " + n + " does not compile: " + err.message);
      }
    }
  }
});

test("Home and Music hold the same 19 songs with sound", () => {
  const home = songsWithSound(read("site/index.html"));
  const music = songsWithSound(read("site/music.html"));
  assert.equal(home.length, PLAY_SONGS, "Home does not hold 19 songs with sound");
  assert.equal(music.length, PLAY_SONGS, "Music does not hold 19 songs with sound");
  assert.deepEqual([...home].sort(), [...music].sort());
});

test("Home and Video hold the same 7 videos that play", () => {
  const home = videosThatPlay(read("site/index.html"));
  const video = videosThatPlay(read("site/video.html"));
  assert.equal(home.length, PLAY_VIDEOS, "Home does not hold 7 videos that play");
  assert.equal(video.length, PLAY_VIDEOS, "Video does not hold 7 videos that play");
  assert.deepEqual([...home].sort(), [...video].sort());
});

function audioNames(html) {
  const names = [];
  const re = /mp3:'audio\/([^']+)'/g;
  let m;
  while ((m = re.exec(html))) names.push(m[1]);
  return names;
}

function filmNames(html) {
  const names = [];
  const re = /mp4:'films\/([^']+)'/g;
  let m;
  while ((m = re.exec(html))) names.push(m[1]);
  return names;
}

test("every audio file named in a page is in site/audio and every file there is used", () => {
  assert.ok(existsSync(AUDIO), "site/audio is missing");
  const named = new Set();
  for (const file of ["index.html", "music.html", "video.html"]) {
    for (const name of audioNames(read("site/" + file))) named.add(name);
  }
  const onDisk = readdirSync(AUDIO).filter((name) => !name.startsWith("."));
  for (const name of named) {
    assert.ok(existsSync(join(AUDIO, name)), name + " is named in a page but missing from site/audio/");
  }
  for (const name of onDisk) {
    assert.ok(named.has(name), name + " is in site/audio/ but no page uses it");
  }
});

test("every film named in a page is in site/films and every file there is used", () => {
  assert.ok(existsSync(FILMS), "site/films is missing");
  const named = new Set();
  for (const file of ["index.html", "music.html", "video.html"]) {
    for (const name of filmNames(read("site/" + file))) named.add(name);
  }
  const onDisk = readdirSync(FILMS).filter((name) => !name.startsWith("."));
  for (const name of named) {
    assert.ok(existsSync(join(FILMS, name)), name + " is named in a page but missing from site/films/");
  }
  for (const name of onDisk) {
    assert.ok(named.has(name), name + " is in site/films/ but no page uses it");
  }
});

test("holiday.js compiles and is loaded by Home only", () => {
  assert.ok(existsSync(HOLIDAY), "site/holiday.js is missing");
  try {
    new Script(readFileSync(HOLIDAY, "utf8"), { filename: "holiday.js" });
  } catch (err) {
    assert.fail("holiday.js does not compile: " + err.message);
  }
  const home = read("site/index.html");
  assert.match(home, /holiday\.js/, "Home does not load holiday.js");
  for (const file of ["music.html", "video.html", "privacy.html"]) {
    assert.equal(read("site/" + file).includes("holiday.js"), false, file + " loads holiday.js");
  }
});

test("no end: left in the pages", () => {
  for (const file of ["index.html", "music.html", "video.html"]) {
    assert.equal(read("site/" + file).includes("end:"), false, file + " still has end:");
  }
});

test("every Watch link points to a video that exists", () => {
  const play = new Set(videosThatPlay(read("site/video.html")));
  for (const file of ["index.html", "music.html", "video.html"]) {
    const html = read("site/" + file);
    assert.match(html, /\?v=/, file + " has no Watch query");
    const ids = [];
    const built = /VIDEO\s*\+\s*'\?v='\s*\+\s*s\.id|VIDEO\}\?v=\$\{s\.id\}/g;
    assert.ok(built.test(html) || html.includes("?v="), file + " does not build Watch links");
    const listed = html.match(/HASVID=new Set\(\[([^\]]*)\]\)/);
    if (listed) {
      const re = /'([^']+)'/g;
      let m;
      while ((m = re.exec(listed[1]))) ids.push(m[1]);
    } else {
      ids.push(...videosThatPlay(html.includes("const VIDEOS=") ? html : read("site/video.html")));
    }
    for (const id of ids) {
      assert.ok(play.has(id), file + " Watch id " + id + " is not a video that plays");
    }
  }
});

test("the repo holds no local address, home path or key", () => {
  const banned = [
    { re: new RegExp(["127", "0", "0", "1"].join("\\.")), why: "loopback address" },
    { re: new RegExp("local" + "host", "i"), why: "local host name" },
    { re: new RegExp("/" + "Users" + "/"), why: "home path" },
    { re: /BEGIN [A-Z ]*PRIVATE KEY/, why: "private key" },
    { re: /\bghp_[A-Za-z0-9]{20,}\b/, why: "github token" },
    { re: /\bgithub_pat_[A-Za-z0-9_]{20,}\b/, why: "github pat" },
    { re: /\bAKIA[0-9A-Z]{16}\b/, why: "aws key" },
    { re: /\bsk_live_[A-Za-z0-9]+\b/, why: "secret key" },
    { re: /\bapi[_-]?key\b\s*[:=]/i, why: "api key" },
  ];
  for (const file of walk(ROOT)) {
    const text = readFileSync(file);
    if (text.includes(0)) continue;
    const body = text.toString("utf8");
    const rel = relative(ROOT, file);
    for (const rule of banned) {
      assert.equal(rule.re.test(body), false, rel + " contains " + rule.why);
    }
  }
});

test("own-site links stay on /, /music, /video, /bio, /news, /shop, /privacy", () => {
  const files = presentPages().map((p) => p.file).concat(["404.html"]);
  for (const file of files) {
    const html = readFileSync(join(SITE, file), "utf8");
    for (const path of ownLinks(html)) {
      assert.ok(OWN.has(path), file + " links to " + path);
    }
  }
});

function menuHrefs(html) {
  const block = html.match(/<ul id="links">([\s\S]*?)<\/ul>/);
  if (!block) return [];
  const hrefs = [];
  const re = /href="(https:\/\/www\.caseymccreary\.com\/[^"]*)"/g;
  let m;
  while ((m = re.exec(block[1]))) hrefs.push(m[1]);
  return hrefs;
}

test("all four pages have the same six menu links with www, and the menu ids", () => {
  const want = [
    "https://www.caseymccreary.com/",
    "https://www.caseymccreary.com/music",
    "https://www.caseymccreary.com/video",
    "https://www.caseymccreary.com/bio",
    "https://www.caseymccreary.com/news",
    "https://www.caseymccreary.com/shop",
  ];
  for (const file of ["index.html", "music.html", "video.html", "privacy.html"]) {
    const html = read("site/" + file);
    assert.deepEqual(menuHrefs(html), want, file + " menu links");
    assert.match(html, /id="tg"/, file + " is missing #tg");
    assert.match(html, /id="nav"/, file + " is missing #nav");
    assert.match(html, /id="links"/, file + " is missing #links");
    assert.equal(html.includes(".menu .pl"), false, file + " still has the old bottom button rule");
    assert.match(html, /@keyframes once/, file + " is missing @keyframes once");
    assert.match(html, /const sweep=/, file + " is missing the sweep code");
  }
});

test("README versions are the ones in site/", () => {
  const readme = read("README.md");
  const rows = [
    ["Home", "index.html"],
    ["Music", "music.html"],
    ["Video", "video.html"],
    ["Privacy", "privacy.html"],
  ];
  for (const [label, file] of rows) {
    const html = read("site/" + file);
    const ver = html.match(/Casey McCreary [^,\n]+, (v\d+\.\d+)/);
    assert.ok(ver, file + " has no version in its first comment");
    const line = readme.split("\n").find((row) => row.startsWith("| " + label + " |"));
    assert.ok(line, "README has no " + label + " row");
    assert.match(line, new RegExp("\\| " + ver[1].replace(".", "\\.") + " \\|"), "README " + label + " is not " + ver[1]);
    assert.match(html, new RegExp(ver[1].replace(".", "\\.") + ", 2026-"), file + " first comment has no date");
  }
});

test("Wix code compiles, is under 5 KB, start list files exist, pages.json lists the site pages", () => {
  const path = join(ROOT, "wix", "wix-code.html");
  assert.ok(existsSync(path), "wix/wix-code.html is missing");
  const raw = readFileSync(path);
  assert.ok(raw.length < 5 * 1024, "Wix code is not under 5 KB");
  const html = raw.toString("utf8");
  const scripts = /<script\b([^>]*)>([\s\S]*?)<\/script>/gi;
  let m;
  let n = 0;
  while ((m = scripts.exec(html))) {
    if (/\bsrc\s*=/.test(m[1])) continue;
    n += 1;
    try {
      new Script(m[2], { filename: "wix/wix-code.html#" + n });
    } catch (err) {
      assert.fail("Wix code does not compile: " + err.message);
    }
  }
  assert.ok(n > 0, "Wix code has no script");
  const start = html.match(/list\s*=\s*\[([^\]]*)\]/);
  assert.ok(start, "start list missing from Wix code");
  const names = [];
  const entry = /'([^']*)'/g;
  while ((m = entry.exec(start[1]))) names.push(m[1]);
  assert.ok(names.length > 0, "start list is empty");
  for (const name of names) {
    const file = name === "" ? "index.html" : name + ".html";
    assert.ok(existsSync(join(SITE, file)), file + " is missing from site/");
  }
  const jsonPath = join(SITE, "pages.json");
  assert.ok(existsSync(jsonPath), "site/pages.json is missing");
  const listed = JSON.parse(readFileSync(jsonPath, "utf8"));
  assert.ok(Array.isArray(listed), "pages.json must be a list");
  const sitePages = readdirSync(SITE)
    .filter((name) => name.endsWith(".html") && name !== "404.html")
    .map((name) => (name === "index.html" ? "" : name.slice(0, -5)))
    .sort();
  assert.deepEqual([...listed].sort(), sitePages, "pages.json must list exactly the pages in site/");
  assert.equal(listed.includes("404"), false, "404.html is not a page");
  for (const name of listed) {
    const file = name === "" ? "index.html" : name + ".html";
    assert.ok(existsSync(join(SITE, file)), file + " is missing from site/");
  }
});
