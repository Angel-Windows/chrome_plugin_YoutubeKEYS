// ==UserScript==
// @name Dota2ProTracker CSS tweak
// @namespace OrangeMonkey Scripts
// @version 1.0
// @match https://dota2protracker.com/*
// @grant none
// ==/UserScript==

(function () {
    const style = document.createElement('style');
    style.textContent = `
        .svelte-zh3yuz {
            margin: 5px 0 !important;
        }
    `;
    document.head.appendChild(style);
})();