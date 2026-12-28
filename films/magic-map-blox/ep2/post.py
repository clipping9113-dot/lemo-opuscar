"""Writes every title, description and caption for episode 2 (output/post.json for the drafts, output/episode_2_posts.md to read)."""
import json
from pathlib import Path
R=Path(__file__).resolve().parent.parent; ch=(R/'build/chapters.txt').read_text().strip() if (R/'build/chapters.txt').exists() else '(chapters)'
REAL='''The story is made up, but these parts are real:
• The Sahara really was green, with lakes, hippos and crocodiles, from roughly 11,000 to 5,000 years ago.
• The Cave of Swimmers is a real place in Egypt, with ancient paintings of people who look like they're swimming.
• Saharan dust really does blow across the Atlantic and helps feed the Amazon. In 2015, NASA estimated it brings about 22,000 tons of phosphorus a year.
• Whale fossils with tiny back legs really do lie in the Egyptian desert, at Wadi Al-Hitan.'''
long=dict(title='I Spilled Water on the Sahara and 40 Hippos Showed Up',text=f'''Fable the Otter owns a magic map. Whatever happens on the map happens in the real world. So there is one important rule: no drinks near the map.

He was thirsty.

{ch}

{REAL}

Sources:
Green Sahara: https://pmc.ncbi.nlm.nih.gov/articles/PMC3021035/
Whale Valley: https://whc.unesco.org/en/list/1186/

What should Fable change on the map next? Tell me in the comments!

#FableTheOtter #Sahara #Animation''',tags=['Fable the Otter','magic map','Sahara desert','green Sahara','hippos','Amazon rainforest','geography for kids','whale with legs','Wadi Al-Hitan','Cave of Swimmers','animated story','funny animation','block animation','learn geography','Sahara dust Amazon'])
S=[('p1','I Spilled Water on the Sahara','One glass of water. One very big desert. One very big mistake.','Part 1 of 5. What is swimming toward Fable?',['green Sahara','Sahara desert','animated story'],'I flooded the biggest hot desert on Earth with ONE glass of water 💦🏜️ Wait for what swims out of the lake… Part 1/5'),
('p2',"There Are 40 Hippos in the Sahara and It's My Fault",'Fable thinks he invented the green Sahara. Then he finds a cave painted thousands of years ago.','Part 2 of 5. The cave and the green Sahara are real.',['hippos','Cave of Swimmers','green Sahara'],"There are 40 hippos in the Sahara and it's my fault 🦛 The cave in this one is REAL. Part 2/5"),
('p3','The Sahara Has a Secret Job','Why would a rainforest need a desert on another continent?','Part 3 of 5. The dust is real: in 2015, NASA estimated it carries about 22,000 tons of phosphorus to the Amazon every year.',['Amazon rainforest','Sahara dust','NASA'],'Did you know the Sahara helps feed the Amazon? 🌬️🌳 I found out too late… Part 3/5'),
('p4','How Do You Move 40 Hippos? With a Teaspoon','Fable has to delete a lake. The hippos have opinions.','Part 4 of 5. They ate the chart.',['hippos','funny animation','animated story'],'How do you tell 40 hippos you are deleting their lake? 🦛🥄 Badly. Part 4/5'),
('p5','I Found a Whale With Legs in the Sahara','A sea monster in the middle of the desert? Not quite.','Part 5 of 5. Whale fossils with tiny back legs really are found in Egypt, at Wadi Al-Hitan.',['whale with legs','Wadi Al-Hitan','fossils'],'I found a whale with LEGS in the Sahara 🐋🦵 and yes, that part is real. Part 5/5')]
shorts=[dict(id=i,title=t,text=f"{a}\n\n{b}\n\nThe full episode is on my channel!\n\n#Shorts #FableTheOtter #Sahara",tags=['Fable the Otter','magic map',*g],tiktok=k+' #fabletheotter #sahara #didyouknow #animation #learnontiktok') for i,t,a,b,g,k in S]
json.dump(dict(long=long,shorts=shorts),open(R/'output/post.json','w'),indent=1,ensure_ascii=False)
md=f"# Fable's Magic Map, Episode 2: everything for posting\n\n## YouTube: long video\n**Title:** {long['title']}\n\n**Description:**\n```\n{long['text']}\n```\n**Tags:** {', '.join(long['tags'])}\n\n## YouTube Shorts, in posting order\n"
for n,s in enumerate(shorts,1): md+=f"\n### Short {n}\n**Title:** {s['title']}\n\n**Description:**\n```\n{s['text']}\n```\n"
md+="\n## TikTok captions (copy and paste)\n"
for n,s in enumerate(shorts,1): md+=f"\n**Video {n}**\n```\n{s['tiktok']}\n```\n"
(R/'output/episode_2_posts.md').write_text(md); assert all(len(x['title'])<=100 for x in [long,*shorts]); print(len(long['title']),[len(s['title']) for s in shorts],sum(map(len,long['tags'])))
