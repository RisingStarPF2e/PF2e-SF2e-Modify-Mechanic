# SF2e Modify - Mechanic v1.0
Built for/on Foundry VTT v14.371 and the Starfinder 2e area calculation methods of system version 1.7.2.
This is a small module that allows a dense Javascript Macro to do the heavy lifting of applying the Mechanic's (Tech Core) over 28 different modify abilities via generated effects as the system doesn't support any automation at this time and I'm sick of extemporing everything.
Of which are 14 different Class Feats that only appear if the targeted character has the corresponding feats that provide their own modify actions or that modify the values of other modify actions (Big Boom, Boosting the Basics).

- It has a toggle for duration based on what feats you have (Enduring Mods, Extra Enduring Mods, Steady Modifications, etc.) 
- It also has a friendly tiny-text reminder of what passive feats you have are doing. 
- Also, if you have some of the feat "tree's" like Transmutative Casing -> Advanced Transmutative Casing, Superior Transmutative Casing instead of multiple entries in the macro, it will condense the added features into an easier to read unified entry. (If you had Superior, only superior shows up but with all the options/info of earlier feats.)
- A unified solution to Shift Array/Turret users.

## Tested/Compatibility
I've tested this over many hours but only in the SF2e system proper, not in the PF2e system w/ anachronism, but I have enabled it for others to test and applied a patch for detecting the SF2e Anachronism module for Troubleshoot.

## AI Disclosure
This module was made with 6.3 Astra/6.2 Sol but contains no generative parts except for code. All of the descriptions, condensing and planning was done by a human, and it still sucked. I do understand how this functions, but do not claim this work as myself and I am not proud letting skynet in my life. But, I hated sitting in the dark for a year with no automation more.

## What This Module Does Technically:
This module is useless without the included SF2e Modify Macro.

The module runs a "monkey patch" that is client-side (otherwise everybody would have to run a f12 command on join/every refresh) that is stored only in local memory. This part I could of done without a Module, but it would require changing flags in PHP so a Module was easier.
It changes prepared data on runtime in how Grenades/Automatic/Burst function/are displayed to "trick" Big Boom's modification of Area, Range, ETC to show up for all clients and the correct radius template in cards, etc. Something rules elements alone cannot accomplish.
It modifies/patches the synchronous prepareAreaAttack call and it has some criteria to restore it to default immediately upon incompatibility/monkey patched around.
