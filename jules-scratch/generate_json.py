import json
import re
import os

def generate_story_json():
    """
    Reads all .twee files, parses them into passages, and compiles them
    into a single story.json file for the game engine.
    """
    # This regex captures the passage name, optional tags, and the content.
    passage_regex = re.compile(r'::\s*([^\[\n]+)(?:\[([^\]]+)\])?\n([\s\S]*?(?=\n::|\Z))')

    # List of all twee files to be included in the compilation.
    twee_files = ['story.twee']
    episodes_dir = 'episodes'
    if os.path.isdir(episodes_dir):
        for entry in os.scandir(episodes_dir):
            if entry.is_file() and entry.name.endswith('.twee'):
                twee_files.append(entry.path)

    all_passages = []
    story_name = "Between: Fractured Promises" # Default story name

    print(f"Compiling from: {twee_files}")

    for twee_file in twee_files:
        with open(twee_file, 'r', encoding='utf-8') as f:
            content = f.read()

        for match in passage_regex.finditer(content):
            name = match.group(1).strip()
            tags_str = match.group(2)
            tags = [t.strip() for t in tags_str.split()] if tags_str else []
            passage_content = match.group(3).strip()

            # The StoryTitle passage determines the story's name.
            if name == "StoryTitle":
                story_name = passage_content
                # We don't include StoryTitle or StoryAuthor as playable passages.
                continue
            if name == "StoryAuthor":
                continue

            all_passages.append({
                "name": name,
                "tags": tags,
                "content": passage_content
            })

    # The final data structure for story.json
    story_data = {
        "name": story_name,
        "ifid": "F5E5B4A3-D9A1-4C7F-8CFC-6E45E7A81675", # Keep original IFID for save compatibility
        "startPassage": "Splash",
        "passages": all_passages
    }

    # Write the compiled data to story.json
    with open('story.json', 'w', encoding='utf-8') as f:
        json.dump(story_data, f, indent=2)

    print(f"story.json generated successfully with {len(all_passages)} passages.")

if __name__ == '__main__':
    generate_story_json()
