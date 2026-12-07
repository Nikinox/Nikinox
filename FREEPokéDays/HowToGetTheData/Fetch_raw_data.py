import requests
import json
import time
import os

directory_script = os.path.dirname(os.path.abspath(__file__))
path_file = os.path.join(directory_script, "raw_pokemon.json")

def fetch_pokemon_data():
    print("Connecting to the API...")
    
    url = "https://pokeapi.co/api/v2/pokemon?limit=1025"
    response = requests.get(url)
    
    if response.status_code != 200:
        print("Error while trying to recover the dex!")
        return
    
    data = response.json()
    pokemon_list = data["results"]
    
    raw_database = {}
    
    print(f"Trovati {len(pokemon_list)} Pokémon. Starting the download (it could take a while)")
    
    for index, entry in enumerate(pokemon_list, start=1):
        poke_name = entry["name"]
        print(f"Downloading [{index}/1025]: {poke_name}...")
        
        # dwnld raw data
        poke_res = requests.get(entry["url"])
        if poke_res.status_code != 200:
            continue
        poke_data = poke_res.json()
        
        types = [t["type"]["name"] for t in poke_data["types"]]
        bst = sum(stat["base_stat"] for stat in poke_data["stats"])

        
        species_res = requests.get(poke_data["species"]["url"])
        color = "unknown"
        generation = "unknown"
        is_legendary = False
        is_mythical = False
        has_mega = False
        
        if species_res.status_code == 200:
            species_data = species_res.json()
            if species_data.get("color"):
                color = species_data["color"]["name"]
            if species_data.get("generation"):
                generation = species_data["generation"]["name"]
            
            is_legendary = species_data.get("is_legendary", False)
            is_mythical = species_data.get("is_mythical", False)

            varieties = species_data.get("varieties", [])
            has_mega = any("mega" in v["pokemon"]["name"] for v in varieties)

#save to the dictionary
        raw_database[poke_name] = {
            "id": poke_data["id"],
            "name": poke_name,
            "types": types,
            "color": color,
            "generation": generation,
            "bst": bst,
            "is_legendary": is_legendary,
            "is_mythical": is_mythical,
            "has_mega": has_mega
        }
        
        time.sleep(0.03)
        
    # json
    with open(path_file, "w", encoding="utf-8") as f:
        json.dump(raw_database, f, indent=4)
        
    print("\nTHE FILE raw_pokemon.json HAS BEEN GENERATED SUCCESSFULLY")

if __name__ == "__main__":
    fetch_pokemon_data()