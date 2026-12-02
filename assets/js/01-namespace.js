/* 01-namespace.js — Global Namespace & Utilities */
window.ASEAN_RMA = window.ASEAN_RMA || {
  version: '2.0-RMA',
  teacher: 'Lê Thị Diễm Trang',
  streak: 0,
  formatSec(s) {
    const m = String(Math.floor(s / 60)).padStart(2, '0');
    const sec = String(s % 60).padStart(2, '0');
    return `${m}:${sec}`;
  }
};
