// generator.js
// Deterministic generator for the "Empty Mug, 3 PM" bounty entry.
// Returns one text message, exactly 127 characters, from an empty coffee
// mug on a desk at 3 PM begging its owner for an afternoon refill.
// No randomness, no Date, no network: the same string every run.

function generateEntry() {
  return "SOS! 3pm, I'm drier than the office gossip. Send a latte ASAP or I'll start a protest and spill the beans on your spreadsheets!";
}

module.exports = { generateEntry };
