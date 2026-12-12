{\rtf1\ansi\ansicpg950\cocoartf2870
\cocoatextscaling0\cocoaplatform0{\fonttbl\f0\fswiss\fcharset0 Helvetica;}
{\colortbl;\red255\green255\blue255;}
{\*\expandedcolortbl;;}
\paperw11900\paperh16840\margl1440\margr1440\vieww11520\viewh8400\viewkind0
\pard\tx720\tx1440\tx2160\tx2880\tx3600\tx4320\tx5040\tx5760\tx6480\tx7200\tx7920\tx8640\pardirnatural\partightenfactor0

\f0\fs24 \cf0 const CACHE = 'dp-hdmi-bw-v2';\
const ASSETS = ['./', './index.html'];\
\
self.addEventListener('install', e => \{\
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)));\
  self.skipWaiting();\
\});\
\
self.addEventListener('activate', e => \{\
  e.waitUntil(\
    caches.keys()\
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))\
      .then(() => self.clients.claim())\
  );\
\});\
\
self.addEventListener('fetch', e => \{\
  if (e.request.method !== 'GET') return;\
  // ignoreSearch\uc0\u65306 \u35731  ?w=...&hz=... \u30340 \u20998 \u20139 \u36899 \u32080 \u20063 \u33021 \u21629 \u20013 \u24555 \u21462 \
  e.respondWith(\
    caches.match(e.request, \{ignoreSearch: true\}).then(hit =>\
      hit || fetch(e.request).catch(() => caches.match('./index.html', \{ignoreSearch: true\}))\
    )\
  );\
\});\
}