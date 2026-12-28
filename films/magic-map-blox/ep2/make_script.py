"""Episode 2 script -> script.json. [tags] are acting cues for the voice; "only" = short (Shorts recap) or long."""
import json
L=lambda i,t,p=.35,o=None:{k:v for k,v in dict(id=i,text=t,pause=p,only=o).items() if v is not None}
parts=[
dict(id='p1',card='The Spill',title='I Spilled Water on the Sahara',lines=[
 L('hook',"I just flooded the biggest hot desert on Earth. With a glass of water. [gasp] And it wasn't even a big glass!",.45),
 L('rules',"I'm Fable. I'm an otter, and this is my magic map. Whatever happens on the map happens in the real world."),
 L('snacks',"So there are rules. No snacks near the map. No sneezing near the map. And absolutely no drinks near the map.",.3),
 L('thirsty',"[sigh] I was thirsty.",.45),
 L('elbow',"One elbow. One wobble. One very slow, very terrible splash, right across the Sahara.",.4),
 L('napkin',"I grabbed a napkin. Then I froze. If I wipe the map, does a giant napkin come out of the sky?",.2),
 L('find',"[whispering] I did not want to find out.",.4),
 L('bed',"So I went to bed, which is what heroes do when they panic.",.5),
 L('morning',"By morning, the sand was gone. There was grass. There were lakes so wide you couldn't see the other side."),
 L('fixed',"[chuckle] I'd fixed the desert! I was practicing my award speech when something moved in the biggest lake.",.45),
 L('eyes',"Two ears. Two eyes. Then a mouth the size of a bathtub.",.4),
 L('end',"And it was swimming straight at me.",0)]),
dict(id='p2',card='The Swimmers',title='There Are 40 Hippos in the Sahara and It’s My Fault',lines=[
 L('hook',"There's a hippo in the Sahara Desert, and it's my fault. [gasp] Correction. There are forty hippos.",.4),
 L('recap',"I'm Fable, the otter who spilled water on a magic map and turned a desert green. So I went down there to say, you're welcome.",.35,'short'),
 L('went',"I went down there to say, you're welcome.",.35,'long'),
 L('happy',"The hippos were delighted. The crocodiles were delighted too, but in a way that made me stand further back."),
 L('invent',"I invented this, I told them. A green Sahara! Never been done!",.45),
 L('cave',"Then I found a cave. On the wall were ancient paintings of tiny people, arms out, legs kicking.",.3),
 L('swim',"[whispering] They looked like they were swimming. In the desert.",.45),
 L('real',"That cave is real. It's in Egypt. And the green Sahara was real too. From roughly eleven thousand to five thousand years ago, there were lakes here. And hippos. And crocodiles.",.4),
 L('late',"[sigh] So I didn't invent it. I was five thousand years late.",.4),
 L('upset',"But still, who could be upset about a lake?",.5),
 L('check',"Then I checked the map. The Sahara was glowing green. But across the ocean, in the Amazon rainforest, there was one small brown spot.",.5),
 L('end',"And it was growing.",0)]),
dict(id='p3',card='The Secret Delivery',title='The Sahara Has a Secret Job',lines=[
 L('hook',"I saved a desert, and now I'm starving a rainforest. [gasp] They're not even on the same continent!",.4),
 L('recap',"I'm Fable. I spilled water on my magic map, and the Sahara turned green. Now the Amazon is turning brown.",.35,'short'),
 L('looked',"So I did what I should have done first. I looked it up.",.4),
 L('job',"It turns out the desert has a secret job. Wind picks up Saharan dust and carries it all the way across the Atlantic Ocean. Some of it lands on the Amazon."),
 L('food',"Inside that dust is phosphorus, a natural plant food. In twenty fifteen, NASA estimated that the dust delivers about twenty-two thousand tons of it every year.",.4),
 L('feeding',"[whispering] The desert has been helping to feed the rainforest.",.5),
 L('grass',"And do you know what wet grass doesn't make? [sigh] Dust.",.45),
 L('nodust',"No desert, no dust. No dust, no delivery. The forest wouldn't vanish overnight. It would just get a little hungrier, year after year. And on my map, the years were flying by.",.4),
 L('dryer',"The lakes had to go. I plugged in my hair dryer. I took aim.",.5),
 L('end',"And forty hippos slowly turned around.",0)]),
dict(id='p4',card='The Hippo Problem',title='How Do You Move 40 Hippos? With a Teaspoon',lines=[
 L('hook',"How do you tell forty hippos you're about to delete their lake? [sigh] Badly. You do it badly.",.4),
 L('recap',"I'm Fable. I turned the Sahara green by accident, and if I don't dry it out, the Amazon loses its plant food.",.35,'short'),
 L('chart',"I gave a speech. I made a chart. They ate the chart.",.45),
 L('notyou',"It's not you, I said. It's the phosphorus.",.4),
 L('foot',"The biggest hippo stared at me. Then she sat on my foot.",.45),
 L('idea',"But I had an idea. I couldn't save the lake, but I could move the hippos! I took a teaspoon and scooped them gently off the map.",.3),
 L('spoon',"[laugh] In the real world, forty hippos rose into the sky on an enormous spoon!",.4),
 L('river',"I set them down in a lovely river, further south. Three of them asked to go again.",.4),
 L('dry',"Then I switched on the hair dryer. Lowest setting. A hot wind rolled in. The lakes shrank. The grass turned to gold, and the gold turned to sand. It was working!",.4),
 L('bones',"Until the sand slid away from something enormous. A bone. Then a hundred bones. A giant sea creature, in the middle of the desert.",.5),
 L('end',"[gasp] And it had legs.",0)]),
dict(id='p5',card='The Whale With Legs',title='I Found a Whale With Legs in the Sahara',lines=[
 L('hook',"I found a sea monster in the Sahara, and it has legs! [gasp] Tiny ones!",.4),
 L('recap',"I'm Fable. I flooded the desert by accident, and I was drying it out when this turned up.",.35,'short'),
 L('whale',"But it's not a monster. It's a whale. A real one! Fossils like this lie in Egypt, at a place called Wadi Al-Hitan. Their ancestors walked on land, and those little back legs were left over.",.4),
 L('sea',"[whispering] Long before the sand, this was a sea.",.45),
 L('outfits',"So this one spot has been a sea, a grassland, and a desert. It was never broken. It just keeps changing outfits.",.45),
 L('dried',"I dried the last puddle. The wind picked up. One golden ribbon of dust drifted out over the Atlantic. And on my map, the brown spot turned green.",.5),
 L('busy',"[sigh] I thought the desert was empty. It was just busy.",.5),
 L('kept',"The hippos love their river. They kept the spoon.",.45),
 L('lesson',"And I've learned my lesson. No drinks near the map, ever again. So I had a sandwich instead. [chuckle] What could go wrong with a sandwich?",.45),
 L('crumb',"One crumb. Right in the Pacific Ocean.",.5),
 L('end',"[whispering] Why is that island made of toast?",0)])]
cfg=dict(title='I Spilled Water on the Sahara',lead=.12,tail=.9,parts=parts)
json.dump(cfg,open('ep2/script.json','w'),indent=1,ensure_ascii=False)
import re
for c in('long','short'): print(c,sum(len(re.sub(r'\[.*?\]','',l['text']).split()) for p in parts for l in p['lines'] if l.get('only',c)==c),'words')
