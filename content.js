const COURSE = {
  modules: [
    {
      id:"tectonics", title:"Tectonic Processes",
      summary:"Plate movement, Alpine Fault, compression, uplift, mountain building and earthquakes.",
      lessons:[
        {
          id:"plates", title:"Plate boundary and Alpine Fault",
          html:`<h2>Plate boundary and the Alpine Fault</h2>
          <p>New Zealand lies across the boundary between the <strong>Pacific Plate</strong> and the <strong>Australian Plate</strong>. In the South Island, much of this boundary is marked by the <strong>Alpine Fault</strong>.</p>
          <div class="callout tect"><strong>Key chain:</strong> plate movement → compression → faulting and uplift → Southern Alps</div>
          <table><tr><th>Term</th><th>Meaning</th></tr>
          <tr><td>Tectonic plate</td><td>A large moving section of the Earth's crust.</td></tr>
          <tr><td>Plate boundary</td><td>The area where two tectonic plates meet.</td></tr>
          <tr><td>Fault</td><td>A fracture in the Earth's crust along which movement occurs.</td></tr>
          <tr><td>Compression</td><td>Pressure created when crust is pushed together.</td></tr>
          <tr><td>Uplift</td><td>Upward movement of the Earth's crust.</td></tr></table>`,
          quiz:[
            ["Which two tectonic plates meet in the South Island?",["Pacific and Australian","Pacific and Antarctic","Australian and Nazca","Eurasian and Pacific"],0,"The South Island lies across the boundary between the Pacific Plate and Australian Plate."],
            ["What is the Alpine Fault?",["A glacial moraine","A major active fault marking much of the South Island plate boundary","A river channel","A mountain peak"],1,"The Alpine Fault marks much of the plate boundary through the South Island."],
            ["What does compression mean?",["Ice melting","Pressure created as crust is pushed together","River sediment sorting","Loss of glacier mass"],1,"Compression is pressure created when crust is pushed together."]
          ]
        },
        {
          id:"uplift", title:"Compression and uplift",
          html:`<h2>Compression and uplift</h2>
          <p>Where the Pacific and Australian plates meet, part of their movement pushes the crust together. Rock near the boundary is squeezed, faulted and forced upwards. This upward movement is called <strong>uplift</strong>.</p>
          <div class="process-chain"><span>plate movement</span><span>→</span><span>compression</span><span>→</span><span>faulting</span><span>→</span><span>uplift</span><span>→</span><span>Southern Alps</span></div>
          <div class="callout bad"><strong>Weak:</strong> “Tectonics made the mountains.”</div>
          <div class="callout good"><strong>Better:</strong> Explain the whole sequence from plate movement to uplift.</div>`,
          simulator:"tectonic",
          quiz:[
            ["Which sequence best explains formation of the Southern Alps?",["Plate movement → compression → faulting and uplift → Southern Alps","Snowfall → melting → uplift → Alps","Deposition → river erosion → compression → Alps","Earthquake → moraine → snow → Alps"],0,"The full sequence links plate movement to uplift and mountain building."],
            ["What is uplift?",["Downward movement of sediment","Upward movement of the Earth's crust","Loss of glacier ice","Sideways river erosion"],1,"Uplift is upward movement of the crust."],
            ["Why is 'tectonics made the mountains' weak?",["It uses too many place names","It does not explain the process sequence","Tectonics has no role in mountain building","It describes glacial deposition"],1,"AS91934 expects explanation of the linked process sequence."]
          ]
        },
        {
          id:"earthquakes", title:"Locked fault and earthquakes",
          html:`<h2>Locked fault and earthquakes</h2>
          <p>A section of a fault can remain <strong>locked</strong> while plates continue moving. Stress builds in the rocks. When the fault ruptures, stored energy is released and an earthquake occurs.</p>
          <div class="process-chain"><span>plates keep moving</span><span>→</span><span>fault locked</span><span>→</span><span>stress builds</span><span>→</span><span>rupture</span><span>→</span><span>earthquake</span></div>
          <div class="callout exam"><strong>Exam trap:</strong> do not stop at “plates move”. Explain locking, stress build-up and rupture.</div>`,
          quiz:[
            ["What happens while part of a fault remains locked?",["Plate movement stops everywhere","Stress can build in the rocks","The glacier always advances","Moraine becomes bedrock"],1,"The plates can keep moving while a locked section stores stress."],
            ["What follows fault rupture?",["Earthquake","Accumulation","Compaction","Deposition"],0,"Rupture releases stored energy and an earthquake occurs."],
            ["Which answer best explains the sequence?",["The fault causes earthquakes","Plates move, a fault can lock, stress builds, rupture releases stored energy and an earthquake occurs","Mountains shake because they are tall","Glaciers pull the fault apart"],1,"This answer explains the complete cause-and-effect sequence."]
          ]
        }
      ]
    },
    {
      id:"glaciation", title:"Glacial Processes",
      summary:"Glacier formation, movement, abrasion, plucking, erosion, transport and deposition.",
      lessons:[
        {
          id:"formation", title:"Glacier formation and movement",
          html:`<h2>Glacier formation and movement</h2>
          <p>A glacier forms where snowfall survives from one year to the next. Repeated snowfall is compressed, becoming firn and eventually dense glacial ice. Once thick enough, gravity causes ice to move downslope.</p>
          <div class="process-chain"><span>snowfall</span><span>→</span><span>accumulation</span><span>→</span><span>compaction</span><span>→</span><span>glacial ice</span><span>→</span><span>movement</span></div>
          <table><tr><th>Term</th><th>Meaning</th></tr>
          <tr><td>Accumulation</td><td>Gain of snow and ice.</td></tr>
          <tr><td>Ablation</td><td>Loss of glacier ice.</td></tr>
          <tr><td>Snout / terminus</td><td>The end of the glacier.</td></tr>
          <tr><td>Meltwater</td><td>Water produced as glacier ice melts.</td></tr></table>`,
          quiz:[
            ["Which sequence is most accurate?",["Snowfall → accumulation → compaction → glacial ice → movement","Ice → snowfall → faulting → melting","Moraine → snow → uplift → ice","Ablation → snow → compression → fault"],0,"Snow accumulates and compacts into glacial ice, which can then move."],
            ["What is ablation?",["Gain of snow and ice","Loss of glacier ice","Uplift of bedrock","Rock scraping bedrock"],1,"Ablation means loss of glacier mass."],
            ["Why does glacier ice move downslope?",["Gravity acting on sufficiently thick ice","Wind alone","Moraine pulling it","Earthquake waves continuously push it"],0,"Gravity drives thick glacier ice downslope."]
          ]
        },
        {
          id:"erosion", title:"Abrasion and plucking",
          html:`<h2>Abrasion and plucking</h2>
          <div class="callout glac"><strong>Abrasion:</strong> debris in moving ice scrapes and grinds against bedrock.</div>
          <div class="process-chain"><span>debris in ice</span><span>→</span><span>ice moves</span><span>→</span><span>bedrock scraped</span><span>→</span><span>striations / smoothing</span></div>
          <div class="callout glac"><strong>Plucking:</strong> meltwater enters cracks, refreezes, and moving ice pulls blocks away.</div>
          <div class="process-chain"><span>cracked bedrock</span><span>→</span><span>meltwater enters</span><span>→</span><span>refreezing</span><span>→</span><span>rock pulled away</span></div>`,
          simulator:"glacial",
          quiz:[
            ["Which process scrapes bedrock with debris carried by ice?",["Plucking","Abrasion","Deposition","Compression"],1,"Abrasion is scraping and grinding by debris in moving ice."],
            ["Which condition supports plucking?",["Meltwater entering cracks and refreezing","No cracks and no water","No glacier movement","Complete absence of rock"],0,"Water can enter cracks, refreeze and help moving ice remove blocks."],
            ["Striations are...",["A natural process","Evidence produced by abrasion","A type of earthquake","A tectonic plate"],1,"Striations are scratches or grooves left by abrasion."]
          ]
        },
        {
          id:"landforms", title:"Erosional landforms",
          html:`<h2>Erosional landforms</h2>
          <table><tr><th>Feature</th><th>How it forms</th></tr>
          <tr><td>Cirque / corrie</td><td>Bowl-shaped hollow enlarged by snow accumulation, weathering, plucking and abrasion.</td></tr>
          <tr><td>Arête</td><td>Narrow ridge created where glacial erosion steepens adjacent hollows or valleys.</td></tr>
          <tr><td>Horn</td><td>Sharp pyramidal peak where several cirques erode back towards one another.</td></tr>
          <tr><td>U-shaped valley</td><td>Abrasion and plucking widen and deepen a former river valley.</td></tr>
          <tr><td>Hanging valley</td><td>A smaller tributary glacier erodes less deeply than the main glacier.</td></tr>
          <tr><td>Ribbon lake</td><td>A long narrow lake occupying an over-deepened part of a glacial valley after retreat.</td></tr></table>
          <div class="callout exam"><strong>Feature is not process.</strong> “U-shaped valley” is evidence. Abrasion and plucking are processes.</div>`,
          quiz:[
            ["Why does a glacial valley become U-shaped?",["Abrasion and plucking widen and deepen a former river valley","Only river erosion widens the valley","Moraine lifts both sides","Compression fills the valley"],0,"Glacial erosion acts on the valley floor and sides."],
            ["What is an arête?",["A narrow ridge between glacial hollows or valleys","A ridge of till at a glacier snout","A fault rupture","A meltwater deposit"],0,"An arête is a narrow sharp ridge created by erosion on adjacent sides."],
            ["Why can a hanging valley form?",["A tributary glacier erodes less deeply than the main glacier","A tributary glacier always deposits more till","Tectonic uplift only affects tributaries","The main glacier does not erode"],0,"The main glacier usually erodes more deeply, leaving the tributary valley higher."]
          ]
        },
        {
          id:"deposition", title:"Transport and deposition",
          html:`<h2>Transport and deposition</h2>
          <p>Glaciers carry material on, within and beneath the ice. When ice melts or loses the ability to carry material, debris is deposited.</p>
          <div class="process-chain"><span>erosion creates debris</span><span>→</span><span>ice transports it</span><span>→</span><span>ice melts</span><span>→</span><span>deposition</span></div>
          <table><tr><th>Feature</th><th>Meaning</th></tr>
          <tr><td>Lateral moraine</td><td>Debris deposited along glacier sides.</td></tr>
          <tr><td>Medial moraine</td><td>Debris line where glaciers join.</td></tr>
          <tr><td>Terminal moraine</td><td>Ridge marking a former glacier snout.</td></tr>
          <tr><td>Till</td><td>Unsorted sediment deposited directly by ice.</td></tr>
          <tr><td>Erratic</td><td>Rock transported away from its original source and deposited by ice.</td></tr>
          <tr><td>Outwash</td><td>Sorted sediment transported and deposited by meltwater.</td></tr></table>`,
          quiz:[
            ["Which is a natural process?",["Terminal moraine","Till","Deposition","Erratic"],2,"Deposition is the process; the other choices are features or materials."],
            ["What can terminal moraine indicate?",["A former glacier snout position","The exact plate boundary","The centre of an earthquake","An area never reached by ice"],0,"Terminal moraine can mark a former ice extent at the snout."],
            ["How is outwash different from till?",["Outwash is sorted by meltwater; till is unsorted material deposited directly by ice","Till is sorted by rivers; outwash is not transported","Outwash is solid bedrock","There is no difference"],0,"Meltwater sorts outwash, while direct glacial deposition produces unsorted till."]
          ]
        }
      ]
    },
    {
      id:"linked", title:"Linked Processes",
      summary:"How tectonics, glaciation, freeze-thaw, mass movement, rivers and climate interact.",
      lessons:[
        {
          id:"interaction", title:"Processes working together",
          html:`<h2>Processes working together</h2>
          <table><tr><th>Process</th><th>How it links</th></tr>
          <tr><td>Tectonic uplift</td><td>Creates high relief and altitude.</td></tr>
          <tr><td>Freeze-thaw weathering</td><td>Weakens rock and supplies angular debris.</td></tr>
          <tr><td>Mass movement</td><td>Moves debris downslope onto glaciers and valley floors.</td></tr>
          <tr><td>Glacial erosion</td><td>Reshapes the uplifted mountain terrain.</td></tr>
          <tr><td>Fluvial processes</td><td>Meltwater reworks and transports sediment.</td></tr>
          <tr><td>Climate</td><td>Controls snow accumulation, melting and glacier mass balance.</td></tr></table>
          <div class="callout exam"><strong>Strongest story:</strong> tectonics builds → mountains rise → cold snowy conditions support glaciation → glaciers erode → rivers, weathering and mass movement keep modifying.</div>`,
          quiz:[
            ["Which chain best links tectonics and glaciation?",["Uplift → high mountains → colder snowy conditions → glaciation","Moraine → earthquakes → snow → uplift","Plucking → plate boundary → compression → glacier","River deposition → fault locking → Alps"],0,"Tectonic uplift creates high mountain conditions that support glaciation."],
            ["How can freeze-thaw support glacial erosion?",["It weakens rock and supplies debris","It stops glacier movement","It removes the Alpine Fault","It prevents all meltwater"],0,"Freeze-thaw can weaken rock and provide angular debris."],
            ["Which statement best shows interacting processes?",["Tectonics raises mountains, glaciation erodes them, and meltwater later reworks sediment","Abrasion and uplift mean the same thing","Moraine causes plate movement","Ablation creates tectonic plates"],0,"This correctly links mountain building, glacial erosion and later fluvial modification."]
          ]
        }
      ]
    },
    {
      id:"exam", title:"Exam Preparation",
      summary:"Apply process knowledge to familiar and unfamiliar evidence, explain and examine.",
      lessons:[
        {
          id:"franz", title:"Franz Josef / Waiau application",
          html:`<h2>Apply your knowledge to Franz Josef / Waiau</h2>
          <div class="callout tect"><strong>Tectonic evidence:</strong> Alpine Fault, Southern Alps, steep relief, earthquakes, unstable slopes.</div>
          <div class="callout glac"><strong>Glacial evidence:</strong> Kā Roimata o Hine Hukatere / Franz Josef Glacier, glacial valley, moraine, meltwater and erosional landforms.</div>
          <h3>Practice response</h3>
          <p><strong>Explain how tectonic and glacial processes interact to shape the environment.</strong></p>
          <textarea data-save="franzResponse" placeholder="Write a short response here..."></textarea>
          <button class="ghost-btn save-field" data-field="franzResponse">Save response</button>`
        },
        {
          id:"skills", title:"Exam skills",
          html:`<h2>Exam skills</h2>
          <table><tr><th>Command</th><th>What to do</th></tr>
          <tr><td>Describe</td><td>Give relevant characteristics or outline a process sequence.</td></tr>
          <tr><td>Explain</td><td>Show how or why using linked cause-and-effect reasoning.</td></tr>
          <tr><td>Examine</td><td>Develop the explanation by considering consequences, implications, outcomes or responses.</td></tr></table>
          <div class="callout exam"><strong>Unfamiliar resource routine:</strong> See → Identify → Select → Label → Explain.</div>
          <div class="callout bad"><strong>Avoid:</strong> forcing memorised Franz Josef detail onto an unfamiliar environment.</div>
          <div class="callout good"><strong>Better:</strong> transfer the process logic to whatever evidence the resource gives you.</div>`
        },
        {
          id:"final", title:"Final mixed quiz",
          html:`<h2>Final mixed quiz</h2><p>This mixes tectonic, glacial, linked-process and exam-skill thinking.</p>`,
          quiz:[
            ["A student writes 'The Southern Alps formed because of tectonics.' What is the best improvement?",["Add a longer feature list","Explain plate movement, compression, faulting and uplift as a sequence","Replace tectonics with moraine","Describe tourism instead"],1,"AS91934 rewards process explanation rather than a simple label."],
            ["Which is a process rather than a feature?",["U-shaped valley","Striations","Abrasion","Terminal moraine"],2,"Abrasion is an erosional process."],
            ["Which evidence most directly supports tectonic shaping at Franz Josef / Waiau?",["Alpine Fault and Southern Alps","Only a tourist building","A road sign","A car park"],0,"The Alpine Fault and uplifted Southern Alps are tectonic evidence."],
            ["Which evidence most directly supports glacial erosion?",["Striations and a broad glacial valley","A locked fault","Plate arrows","A building"],0,"Striations and glacial valley form are evidence of erosion by moving ice."],
            ["Which answer best explains an earthquake sequence?",["Plates move → fault locks → stress builds → rupture → earthquake","Snow falls → ice melts → earthquake","Moraine forms → fault disappears → earthquake","River flow → compression stops → earthquake"],0,"This is the correct locked-fault stress-release sequence."],
            ["Which response best demonstrates interaction?",["Tectonic uplift built high relief, helping create cold snowy conditions for glaciers that then eroded the uplifted landscape","Tectonics happened and glaciation happened","The Alps are high","Glaciers contain ice"],0,"This links one process to the conditions needed for another."],
            ["What is the best approach to an unfamiliar resource?",["Identify visible evidence, select the process that fits, then explain the sequence","Force the Franz Josef case study into every answer","List every process you remember","Ignore diagrams"],0,"Transfer process understanding to the evidence supplied."],
            ["Which response moves furthest towards examining an implication?",["An earthquake can happen","The Alps are steep","Future process change could alter access or hazard exposure, requiring people to adapt routes, infrastructure or management","A glacier has a snout"],2,"This develops a likely consequence and a possible response."]
          ]
        }
      ]
    }
  ]
};
