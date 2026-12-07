import json
import os


directory_script = os.path.dirname(os.path.abspath(__file__))
path_input = os.path.join(directory_script, "raw_pokemon.json")
path_output = os.path.join(directory_script, "data.js")

with open(path_input, "r", encoding="utf-8") as f:
    raw_data = json.load(f)
    
inverted_index = {}

def add_to_category(category_key, pokemon_name):
    if category_key not in inverted_index:
        inverted_index[category_key] = []
    inverted_index[category_key].append(pokemon_name)

for poke_name, info in raw_data.items():
    # Types
    for t in info["types"]:
        add_to_category(f"type:{t}", poke_name)

    # Color
    poke_color = info["color"]
    add_to_category(f"color:{poke_color}", poke_name)
    
    # Gen
    poke_gen = info["generation"]
    add_to_category(f"gen:{poke_gen}", poke_name)

    #special
    if info.get("is_legendary"):
        add_to_category("category:legendary", poke_name)
        
    if info.get("is_mythical"):
        add_to_category("category:mythical", poke_name)
        
    if info.get("has_mega"):
        add_to_category("category:mega", poke_name)
        
    if info.get("bst", 0) >= 600:
        add_to_category("category:high_bst_600+", poke_name)

json_string = json.dumps(inverted_index, indent=2)

with open(path_output, "w", encoding="utf-8") as out:
    out.write("const POKEDEX_INDEX = " + json_string + ";")

print("reversed index saved named data.js!")