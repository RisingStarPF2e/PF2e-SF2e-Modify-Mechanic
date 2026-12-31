# SF2e/PF2e Modify - Mechanic V1.1
<img width="291" height="115" alt="image" src="https://github.com/user-attachments/assets/7e227e1a-4675-486b-8f4e-3900f9560af2" />
<img width="283" height="113" alt="image" src="https://github.com/user-attachments/assets/21fbb716-6d2d-424d-9a72-e6521b6b1fcd" />

**Built for/on Foundry VTT v14.371 and the Starfinder 2e area calculation methods of system version 1.7.2.**
<img width="348" height="259" alt="image" src="https://github.com/user-attachments/assets/51e699e9-3733-4e59-bbf7-0b15ec8aca84" />


Macro/Module for helping with Starfinder 2nd Edition/Pathfinder 2nd Edition w/ SF2e Anachronism's use of the [Mechanic Class](https://2e.aonsrd.com/classes/7-mechanic) "Modify"!

## About
This is a small module that allows a dense Javascript Macro to do the heavy lifting of applying the [Mechanic](https://2e.aonsrd.com/classes/7-mechanic)s (Tech Core) over 28 different modify abilities via generated effects applied to targets as the system doesn't support any automation at this time and I'm sick of extemporing everything. With rules elements and the current setup of SF2e/Foundry you cannot modify the Area radius of something without adjusting the overall range. This module gets around all that too.

### Videos In Action
- 📼 [Select a Mechanic, Target, It Creates the Effect as it should!](https://github.com/user-attachments/assets/366d34f3-1a36-46f3-a904-4786162ab3ef)
- 📼 [It's Beautiful!](https://github.com/user-attachments/assets/b9bd1d16-4582-4beb-a574-2c015f61c33d)
- 📼 [It Respects what feats/level you have and what you dont! (Like Boosting The Basics!)](https://github.com/user-attachments/assets/d1ac0a6a-aed7-41c5-b63e-485fca5d7019)

## Features (top to bottom)
<img width="1561" height="845" alt="image" src="https://github.com/user-attachments/assets/1180202b-52c6-4d84-b983-b79c94a3cc03" />

- General, Exocortex, Class Feat provided Modify categories. 
    - _It recognizes what level you are, feats you have and what feats you don't and recognizes if you have Drone, Turret, Mine Exocortex(s) to be compact._

<img width="388" height="264" alt="image" src="https://github.com/user-attachments/assets/78a10978-bca8-4c44-aeb6-3a0679e884c3" />

- _"Tree's" like Transmutative Casing -> Advanced Transmutative Casing -> Superior Transmutative Casing instead of multiple entries in the macro, it will condense the added features into a unified entry. (If you had Superior, only superior shows up but with all the options/info of earlier feats rather than 3 blocks.)_

<img width="382" height="346" alt="image" src="https://github.com/user-attachments/assets/4280ccd0-13be-43d5-b815-e180c801e8f4" />

- Text reminder of what passive feats you have are doing including all class features from levels 1 - 20.

<img width="338" height="74" alt="image" src="https://github.com/user-attachments/assets/3eeae7ff-a1af-4fe4-8567-3ceacb48dea0" />

- It has a toggle for durations of effects based on what feats you have (Enduring Mods, Extra Enduring Mods, Steady Modifications auto-defaults to 1m, etc.)


-----

### [General Modify Actions](https://2e.aonsrd.com/actions/546-modify)
<img width="385" height="469" alt="image" src="https://github.com/user-attachments/assets/660a224e-970e-48d9-8f7a-cbfaf37af27f" />

- Big Boom (Increases radius/cone/lines correctly, is affected by Boosting The Basics correctly without modifying the overall range increment.)
- Bunker Buster (Note/Reminder is added to damage roll.  Is affected by Boosting The Basics. Note that Razing as of this time is also not automated by the system.)
- Incapacitant (Fully works, is affected by Boosting The Basics via adding a note to damage rolls with the modded weapon.)
- Long-range Propulsors (Fully works, is affected by Boosting The Basics correctly.)
- Magnetic Levitators (Adds 10 fly speed, will add 20 if you have Boosting The Basics.)
- Troubleshoot (Reduces glitching condition on target by -1, 2 if you have Boosting The Basics. Note that Glitching is not possible on items at this time and it's just a general effect on a creature.)

[Level 5 Modify Actions:](https://2e.aonsrd.com/classes/7-mechanic)
- Energy Versatility (Works correctly.)
- Physical Versatility (Works correctly.)

### [Drone Exo Modify Actions](https://2e.aonsrd.com/classes/7-mechanic/exocortex/1-drone) 
<img width="393" height="129" alt="image" src="https://github.com/user-attachments/assets/c243225b-49af-4269-9be1-0d5296cc31a5" />

- Desperate Repair (Auto-calcs, works correctly.)
- Killbot (Auto-calcs, works correctly.)

### [Mine Exo Modify Actions](https://2e.aonsrd.com/classes/7-mechanic/exocortex/2-mine)
<img width="368" height="136" alt="image" src="https://github.com/user-attachments/assets/78e50022-7310-441c-b8fd-3e875cbb8320" />

- Smart Mine (Reminder only on the Detonate Mine action, note that features like Bombard Soldier excluding X ally targets and things like this are not automated by the system at this time.)
- Targeting Mine (Note reminder on the Detonate Mine action because we cannot define.)
- [Maneuvering Mines](https://2e.aonsrd.com/feats/2824-maneuvering-mines) (Gives both Big Bang and Black Hole Modify actions, _NOT the Solarion Feats... Yes they copy-pasta'd the names!_)
    - Big Bang (Reminder on the Detonate Mine action)
    - Black Hole (Reminder on the Detonate Mine action

### [Turret Exo Modify Actions](https://2e.aonsrd.com/classes/7-mechanic/exocortex/3-turret)
<img width="372" height="128" alt="image" src="https://github.com/user-attachments/assets/c8f866e0-d65a-4e46-bbce-df4ee9c09339" />

- Pinpoint Shot (Correctly adds modifiers to damage, effect is infinite and disregards the duration setting.)

<img width="394" height="490" alt="image" src="https://github.com/user-attachments/assets/6c2a2316-a58d-4037-a495-6258fd79167a" />
<img width="397" height="498" alt="image" src="https://github.com/user-attachments/assets/93edac03-6ce4-4b5e-86ae-dc281c769747" />
<img width="414" height="72" alt="image" src="https://github.com/user-attachments/assets/001ba301-45f1-4b37-92af-c2cf5cc960ce" />
<img width="349" height="58" alt="image" src="https://github.com/user-attachments/assets/ec1ed617-c87c-4f56-ab70-ce681ff2572b" />


- Shift Array (Correctly creates a weapon entry and will replace any previous array, asks what grade it is, inherits mechanic's attack modifiers based on a Martial Weapon they have in-hand.) [NOTE that there is NO way to remove these weapon entries when made normally, so I have provided a second "Remove Shift Array Weapon" Macro!]

### Class Feat Modify Actions
- [Explosive Shot](https://2e.aonsrd.com/feats/2804-explosive-shot) (adds correct splash per weapon die.)
- [Healing Mines](https://2e.aonsrd.com/feats/2812-healing-mines) (Rolloption that overrides the Detonate Mine action description w/ it's own healing button/calculation, cannot automate otherwise/change damage type to healing.) [Also supports Impressive Healing Mines, again, overriding the overide.)
- [Energy Neutralizer](https://2e.aonsrd.com/feats/2817-energy-neutralizer) -> Enhanced Energy Neutralizer (Works correctly and respects the tree.)
- [Transmutative Casing](https://2e.aonsrd.com/feats/2820-transmutative-casing) -> Advanced Transmutative Casing -> Superior Transmutative Casing (Adds precious material flag to weapon, respects the tree.) [NOTE that Rules-wise Transmuative Coating only allows ONE material, just like RAW you can only craft an item out of one precious material.]
- [Debilitating Exocortex](https://2e.aonsrd.com/feats/2822-debilitating-exocortex) -> Improved Debilitating Exocortex -> Double Debilitating Exocortex (Work correctly, condenses as expected.)
- [Glitch Pulse](https://2e.aonsrd.com/feats/2847-glitch-pulse) (Reminder added to damage rolls.)
- [Exploitive Assault](https://2e.aonsrd.com/feats/2855-exploitive-assault) (Reminder in damage rolls as you cannot predicate a reduction of resistance like that easily.)

**There are two feats NOT automated but have a reminder effect: [Foolproof Debilitations](https://2e.aonsrd.com/feats/2856-foolproof-debilitations)** (Can't differentiate like this I don't think.) and [Healing Mines](https://2e.aonsrd.com/feats/2812-healing-mines) -> [Impressive Healing Mines](https://2e.aonsrd.com/feats/2848-impressive-healing-mines)

### Passive Automations/Reminders (Middle of Macro)
- [Boosting The Basics](https://2e.aonsrd.com/feats/2821-boosting-the-basics) (Full Automation/Value Changes if you have it.)
- [Steady Modifications](https://2e.aonsrd.com/feats/2844-steady-modifications) (Unlocks Steady Modification duration and **makes it the default rather than end of turn.**)
- [Enduring Mods](https://2e.aonsrd.com/classes/7-mechanic) (Unlocks the 24hr Enduring Mod duration.)
    - _**Note that many GM's homebrew/view these as 'At Daily Prep" rather than the official printed 24hrs**. SF2e is the cousin system that hasn't been edited or errata'd as extensively. [In PF2e's history they did the Core Rulebook 3rd Printing Errata](https://paizo.com/pathfinder/faq) Pages 326,329,333,335,348,349,360,366,369,371,373 that was kept into most remaster versions later. It changed many such abilities/spells from 24hrs printed to "at daily prep." for instance to stop 😠 grognard style cheese 🧀. The macro just sets duration 24hrs however._
- [Remote Mods](https://2e.aonsrd.com/classes/7-mechanic), [Extra Enduring Mods CLASS FEAT](https://2e.aonsrd.com/feats/2861-extra-enduring-mods), [Manifold Mods](https://2e.aonsrd.com/classes/7-mechanic), [Instant Mods](https://2e.aonsrd.com/classes/7-mechanic) (Reminder.)

## What This Module Does Technically
This module is useless without the included SF2e Modify Macro.
It modifies/patches the **prepareAreaAttack call** which is in tandem with prepareAttacks(). I have tested it in heavy module environments and see no compatibility issues or possibilities at this time.

The module runs a "monkey patch" on runtime (opening foundry) and it dynamically changes values in the macro. Otherwise, if this was just a macro it would function but every user would need to do a f12 command on every load to apply the patch and things like Big Boom / Boosting The Basics could not modify the actual Area Fire entry or dynamically change values.

It works around how Grenades/Automatic/Burst function currently/are displayed to "trick" modification of Area, Range, ETC without needing to increase an item's overall range increment. To show up for all clients the correct modified radius template in cards, etc. Something rules elements alone cannot accomplish at this time.

## Why Didn't You Do More Of This Via Module Rather Than Macro?
- **Transparency:** I think lots of module creators hide their work/how it works semi-intentionally disguised sometimes as convenience/practicality/best practice.
- **Speed/Performance:** Javascript running seems faster than using hooks/defining lots of custom hooks and makes it more compatible with how some advanced modules currently in the PF2e/SF2e ecosystem function themselves.
- **Scope:** If it doesn't need to be a module, I don't see why I should do it that way. I view modules as the last-resort like for the needed monkey patching to create function. There's lots of Warp Trolls, even prominent members of the community have heavy opinions.

## AI Disclosure
This module was made with some AI tools (torch and pitchfork) specifically re-integrating and re-factoring sections of the Javascript macro that I would cut in/out in debugging. All of the descriptions, condensing and planning was done by a human and has been tested to the best of my ability. It still sucked to do/took a lot of time. I do understand how this functions, but, I am not proud letting skynet in my life I am not an AI-Bro or a crazy ideological supporter of anything. But, I hated sitting in the dark since October when Tech Core released with no automation. **F generative art/music/video! F it right into RADIANT FIRE!**

### Made in part by [RisingStarPF2e](https://www.youtube.com/@RisingStarPF2E)
_aka Rapfinder, aka "Talks a Lot On Reddit" Saying and doing the things that not a lot of people will._

<a href='https://ko-fi.com/U7U3O48R5' target='_blank'><img height='36' style='border:0px;height:36px;' src='https://storage.ko-fi.com/cdn/kofi6.png?v=6' border='0' alt='Buy Me a Coffee at ko-fi.com' /></a>
