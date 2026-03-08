// ==UserScript==
// @name YouTube Disable 0-9 and I Keys
// @namespace OrangeMonkey Scripts
// @match https://www.youtube.com/*
// @grant none
// ==/UserScript==

(function () {
  'use strict'

  document.addEventListener('keydown', function(e) {
    if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return

    if (/^[0-9]$/.test(e.key) || e.key.toLowerCase() === 'i') {
      e.preventDefault()
      e.stopPropagation()
      e.stopImmediatePropagation()
    }
  }, true)
})()
