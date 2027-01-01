# SF2e/PF2e Modify - Mechanic V1.2
### Module Video (Youtube):
[![Module Video! (1.1)](https://img.youtube.com/vi/Vex4OvWjsB8/0.jpg)](https://www.youtube.com/watch?v=Vex4OvWjsB8E)

<img width="291" height="115" alt="image" src="https://github.com/user-attachments/assets/7e227e1a-4675-486b-8f4e-3900f9560af2" />
<img width="283" height="113" alt="image" src="https://github.com/user-attachments/assets/21fbb716-6d2d-424d-9a72-e6521b6b1fcd" />

**Built for/on Foundry VTT v14.371 and the Starfinder 2e area calculation methods of system version 1.7.2.**
<img width="348" height="259" alt="image" src="https://github.com/user-attachments/assets/51e699e9-3733-4e59-bbf7-0b15ec8aca84" />


Macro/Module for helping with Starfinder 2nd Edition/Pathfinder 2nd Edition w/ SF2e Anachronism's use of the [Mechanic Class](https://2e.aonsrd.com/classes/7-mechanic) "Modify" Action(s)!

## About
This is a small module that allows a dense Javascript Macro to do the heavy lifting of applying the [Mechanic](https://2e.aonsrd.com/classes/7-mechanic) (Tech Core) over 28 different modify abilities via generated effects applied to targets as the system doesn't support any automation at this time and I'm sick of extemporing everything. With rules elements and the current setup of SF2e/Foundry you cannot modify the Area radius of something without adjusting the overall range. This module gets around all that too.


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
- Targeting Mine (Automated and works w/ healing mines, impressive healing mines.)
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

## Module/Macro Construction/Technical Function
This module is useless without the included SF2e Modify Macro.
With the big-boom.mjs in the Module, it checks the system, it makes modifications @ runtime (opening foundry) around the **prepareAreaAttack call** which is in tandem with prepareAttacks(). It works around how Grenades/Automatic/Bursts function currently/are displayed to "trick" modification of Area, Range, ETC without needing to increase an item's overall range increment. To show all clients the correct modified radius template in cards, etc. Something rules elements alone cannot accomplish at this time.

It also looks for a legacy/different ID for debugging purposes to warn me when building/testing it via a debug version of the module/macro. Big Boom was the original sole intent of the module before I expanded the macro to do all the other calculations/detections of feats, etc. I have tested it in heavy module environments and see no compatibility issues or possibilities of such at this time as no other module does this kind of thing and I've included a fallback/failsafe. I have tried to include as many notes in the macro and module as possible to explain what/how it's doing things.

## AI Disclosure / Declaration
**This module's code was made with the assistance of AI Tools. Specifically for code development, splicing parts of .js in and out during debugging and refactoring parts of it.** I used to do content for web dev when I was younger and do understand it/can maintain and edit it myself/made most notes so you can read it. All other elements are also made by yours truly, a 32 year old nerd named Ray.

I hate AI too generally: It's like what the Digital Audio Workstation (Which was experimental in the 70's, 80's, requiring expensive computers and specialty equipment until the 90's where it slowly became the standard into the 2000's.) did to music which was an evolution/easier replacement of the MPC (1988 w/ the Akai MPC60) an earlier accessible tool to produce music that still required an expensive purchase and DAT/Tape machines/samplers (90's, like the Boss SP-303) of old that replaced reel-to-reel recording that  costed hundreds, thousands of dollars in tape to record. 

(Reel to reel started in the 40's, 50's lasting commercially into the 70's due to it's quality.) The DAW allowed anybody w/ a computer (that got way cheaper and better) to automate things like digital effects, splice, sample, use virtual instruments, etc with unlimited "punches" replacing everything as an almost universal all-in-one and reshaping how most people hear music in media and the monetary value flows of music.

Modern recording production techniques {track to midi, regrid align, resamples, reamps, pitch correction} became ubiquitous/expected after the accessibility and cheapening of recording over-time, further commodifying the music industry and it changed the perception of live performance/accidentals and changed the entire economics of the music business even before Napster or Limewire. 

AI is like that, but affecting so much more than just one industry, the problem is AI is unregulated and it's not just doing logic like code. It's truly warping global communications and cybersecurity at a pace that governments are not able to react to. We cannot trust video, we cannot trust pictures, we cannot trust communication in ways. It's stepping on the toes of artists, careers currently in real ways that society probably cannot sustain as we know it.

You don't get to make conventional music without the applications of some of the above standards of music, because it's "practical." Most of the time now (don't get me wrong, live music will always exist.) Most consumers also expect it. There was a time people cherished the unedited, raw performance. (Like the early internet/web 1.0/advent of the free internet.) Those days are largely gone in recorded music like albums and live shows use click track and teleprompters for assistances, now actually incorporating AI into those routines. Maybe that's irrelevant. Maybe it's not. At least the DAW needs a human touch/engineer and a vision. 

I do not view any user of AI or creator using AI for code as that human engineer or providing that vision, due to the scale of what we're actually talking about here, and I think that's what AI bro's are missing. I think it's very easy to feel that "time is money" or "all time I spend doing something is worth something/makes it mine." But, I can tell you that is not always the case. That's not how art works. Like music (which is a language), or real human communication. Scale. Context. Caution. 

**AI must stay out of commercial audio production, visual art and communications between humans is my opinion and must be regulated.** The modify action needs support is also my opinion because people see there's nothing and bounce off our system/class. AI is about scale to me and this free, MIT license module/macro that you can edit and modify, download however you see fit was made with human hands assisted; helped complete a few logic problems. 

This/.js code is not art or at least an equal art in my opinion. This is not commercial/sold. This does not make us further question the human condition or what it means to communicate. **I just want you to enjoy the mechanic class** and if you've made it this far, you probably have figured out this weighs heavily on my mind. If you are to criticize me, know I would prefer if others did this functionality. But the reality is they aren't/didn't.

### Authored by [RisingStarPF2e](https://www.youtube.com/@RisingStarPF2E)
_aka Rapfinder, aka "Talks a Lot On Reddit" Saying and doing the things that not a lot of people will._

<a href='https://ko-fi.com/U7U3O48R5' target='_blank'><img height='36' style='border:0px;height:36px;' src='https://storage.ko-fi.com/cdn/kofi6.png?v=6' border='0' alt='Buy Me a Coffee at ko-fi.com' /></a>
