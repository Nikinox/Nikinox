# FREEPokéGrids v1.1

## What it is
FREEPokéGrids is a web app that generates you unlimited Pokémon Grids you can fill.

Essentially what it does is:

It takes 6 random cryterias, it makes a grid, it checks that every slot has at least 1 possible answer, and it shows you the first possible grid.

## Architectural Notes
Instead of checking the "identity card" of all the 1025 Pokémon each time you input something, I used reversed indexing:
I took all the cryterias and I putted in all the Pokémon that fill each cryteria properly, by doing so, every time the user inputs something,
the script just goes to that cryteria list, and checks if the Pokémon is in the list of Pokémon of that cryteria, significantly
improving the efficiency of the app.

## Where to find each file:
- HowToGetTheData contains the scripts of the API request and data engineering
- App contains the actual files of the app, and a .zip to download and run it

## The Stack I used

- Python: to do the API requests and build the database
- HTML+CSS+JS: To build the app and make it usable

## How To Download It
- Download the .zip in /App
- Extract it
- Click on the .html file
- (if you want) create a shortcut on your desktop so you can reach it easily

## Why I built it
I wanted a quick offline clone of PokéDays grids on my computer.
