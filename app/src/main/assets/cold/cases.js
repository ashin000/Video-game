'use strict';
// The people, carriers, coordinates, testimony and conclusions are fictional.
function lead(id,film,title,label,requires,task,hint,badge,finding){
 return {id,film,title,label,requires,task,hint,badge,finding}
}
const coldFiles=[
 {
 title:'The Man in 8C',city:'Kochi',period:'1998 / 2026',genre:'Disappearance',film:32,
 tagline:'A stranger, a parachute and a confession twenty-eight years too late.',
 hook:'“My mother was the last person to see him. They put words in her mouth for twenty-eight years.”',sender:'Nila Joseph · daughter of the cabin attendant',
 story:'In August 1998, a man calling himself D. Roy demanded ₹20 lakh and a parachute aboard Vanam Air 217. After a stop, the aircraft landed with seat 8C empty. No body was found.',
 reopen:'Now a reporter has brought in a letter found on a riverbank, signed “Roy”. It says he survived. The evening news will run it unless you can challenge the evidence.',
 mid:'Nila sends a clipping. “They still run the same headline. They never play the question before Mum’s answer.”',
 leads:[
 lead('statement',36,'The missing sentence','Crew interview',[],
 'The headline says Leela saw Roy jump. Flag the sentence where she explains what she actually witnessed.',
 'Wait for Leela’s reply to the question about the jump. You can pause the captions.',
 'A sound, no sighting','Leela heard a bang and found the seat empty. The newspaper turned her inference into an eyewitness account. His fate is still unknown.'),
 lead('numbers',35,'Three numbers in ink','Bank comparison',[],
 'The letter lists three notes Roy claims he took. Tap every incorrect digit in the letter against the bank record.',
 'Compare the last two digits of the middle serial. Tap again to remove a mark.',
 'Transposed digits','The bank recorded QD 714670. The letter says QD 714607. The last two digits have traded places. This difference alone could be an ordinary mistake.'),
 lead('light',34,'What the river kept','Document lab',[1],
 'The river damaged the ink. Sweep the light across the letter to uncover the maker’s mark in the paper.',
 'Move the circle to the lower right, beneath the signature. You can also tap there.',
 'Paper from 2014','The paper mill confirms that batch MK14 was first made in 2014. This sheet could not have been signed on 18 August 1998. The date on the confession is false.'),
 lead('press',19,'The reporter’s source','Cross-examination',[0,1],
 'Ravi insists the serials were never public. Challenge him with the evidence and trace the error to its source.',
 'Ask about the exact mismatch, then request the first printed edition.',
 'A printed mistake','The first edition of the Harbour Post printed 714607 in 2025. The evening correction changed it to 714670. The letter repeats the first edition’s mistake.')
 ],
 question:'What can you put on the record?',
 choices:['Announce that Roy survived','Reject the dated confession and leave Roy’s fate open','Certify that Leela witnessed a fatal jump'],best:1,
 endings:[
 ['A face on every front page','The letter makes world news. The mill disputes its date before the evening edition. Nila asks why a piece of paper was enough to declare a missing man alive.'],
 ['The correction','The paper withdraws the confession and prints Leela’s complete account. Nila takes one copy to her mother’s grave. For the first time in twenty-eight years, the headline says “Fate unknown”.'],
 ['An invented witness','The family requests the uncut interview. The words used to close the case were never spoken by Leela. Your report is withdrawn.']],
 advice:'Separate what the attendant saw from what the age of the paper proves. Attach one finding about each.',
 epilogue:'An alias, a missing passenger and no verified landing place remain. The inquiry into the letter is closed. Flight 217 stays open.'
 },
 {
 title:'The Light That Came Back',city:'Kanyakumari',period:'2008 / Tonight',genre:'Maritime search',film:0,
 tagline:'A dead beacon starts answering a distress call. One boat can still reach it.',
 hook:'“That light went out the night my father disappeared. I’m looking right at it.”',sender:'Sana · skipper of the rescue launch',
 story:'In 2008, the survey launch Minnal vanished near the Thirai light. The inquiry blamed a blackout. Thirai has been dark ever since.',
 reopen:'Tonight a second crew sent a video of a flashing light and went silent. It is 22:30. One launch is waiting for your search position. The clock advances only in the story.',
 mid:'A note from 2008 reads “The beacon names on the old chart were written in pencil.” A name alone cannot place a boat.',
 leads:[
 lead('signal',0,'The pulse in the spray','Light recorder',[],
 'Watch one group of three lamp pulses on the recorder. Reproduce their lengths in order.',
 'The first two are brief. The final one lasts much longer. Use half speed.',
 'Vela, column B','Two short flashes and a long one identify Vela in column B. Thirai’s old signature was three long flashes. At filming the crew reported being on row 1, directly off the light.'),
 lead('offset',10,'Six bells too early','Clock calibration',[],
 'Both clocks captured the same harbour bell. Correct the camera to harbour time, then save the corrected video stamp.',
 'The camera reads six minutes ahead at the bell. Subtract six minutes from the stamp.',
 'Recorded at 22:10','The camera was six minutes fast. Its 22:16 recording was made at 22:10, twenty minutes before the dispatch decision.'),
 lead('radio',17,'Voice beneath the static','Radio receiver',[0],
 'Tune the simulated receiver to its strongest signal. Read the recovered transmission and log the crew’s condition.',
 'Move past 70 on the dial. Hold near 73 until the full caption appears.',
 'No anchor, no power','The crew reported a dead engine and a lost anchor. They could no longer hold their position at the beacon. Use the drift of the test buoy.'),
 lead('current',5,'The drifting buoy','Current test',[1],
 'Compare the two logged positions, ten minutes apart. Swipe across the film in the direction the buoy moved.',
 'North is at the top. Swipe from the first numbered circle down to the second one.',
 'One square south per 10 min','In this fictional chart the test buoy moves one square south every ten minutes. An unpowered boat with no anchor moves at the same rate.')
 ],
 question:'Where should Sana search first?',
 choices:['A3 · South of Thirai','B1 · At the Vela light','B3 · South of Vela','B2 · One square south','C3 · Outer channel'],best:2,
 endings:[
 ['The wrong tower','Thirai is dark. Sana checks the pattern again. A name in an old file drew both searches away from a different beacon.'],
 ['An empty patch of sea','Sana finds a floating rope at the filming position. The crew had already told you why they could not stay there.'],
 ['Three knocks on the hull','Sana cuts the engine and hears three knocks. A torch comes on beneath a blue tarpaulin. Both crew members are alive. The old chart sends the 2008 inquiry back to the coast.'],
 ['Ten minutes behind','The launch recovers a drifting fuel can. The crew had twice as long to drift as your route allowed.'],
 ['Outside the channel','Sana sees a different light pattern through the rain. The filmed beacon was in the next column to the west.']],
 advice:'Fix the starting column, check the corrected time and apply one drift step for every ten minutes with no anchor.',
 epilogue:'Nobody has proved what happened to Minnal. Tonight’s crew can testify that a light off Vela was mistaken for Thirai.'
 },
 {
 title:'Platform Zero',city:'Mumbai',period:'2004 / 2026',genre:'Missing film',film:21,
 tagline:'A porter’s voice on a cassette. A station that never had a platform zero.',
 hook:'“They said Appa stole the last print. Then someone slipped his voice under our door.”',sender:'Maya · daughter of a railway porter',
 story:'In 2004, a porter named Selvam disappeared on his last shift. So did the only print of a film called The First Rain. His daughter grew up hearing he had sold it.',
 reopen:'A cassette has just arrived. On its label, someone wrote “Platform 0”. The station is clearing its old vault. You have time to inspect one sealed box before the rest are moved.',
 mid:'Maya remembers that her mother recorded over old tapes. “Appa always left a little silence before the part he wanted me to hear.”',
 leads:[
 lead('order',21,'A train arrives twice','Contact sheet',[],
 'The original reel was cut into four frames. Tap them in time order, before the locomotive reaches the crowd through to the first coach.',
 'The white nose precedes the large lettering, then the passenger coaches arrive.',
 'The white locomotive','The original reel shows a white locomotive followed by a passenger coach. The camera clerk logged that train at 18:42 on the mail line.'),
 lead('tape',27,'The other side','Cassette deck',[],
 'Inspect both sides of the cassette. Pause on the instruction Selvam left after the silence, then save it.',
 'Turn the cassette to side B. The instruction begins just past the halfway point.',
 'Zero is a floor','Selvam says “Zero is the floor below the booking hall. Ask for the reel, not the tin.” The basement was once the station film store.'),
 lead('splice',21,'The borrowed arrival','Continuity check',[0],
 'The auction tape claims to show one arrival. Flag the cut to the wrong train before it disappears.',
 'The white locomotive is correct. Catch the yellow-fronted local midway through the film.',
 'A suburban train inserted','The yellow suburban train belongs to another camera. The auction label “local train, 19:05” was based on that inserted shot. Follow the mail train at 18:42.'),
 lead('ticket',30,'A torn receipt','Parcel counter',[1,2],
 'Use the train record and Selvam’s words to pair the parcel stub with the torn receipt.',
 'Choose the 18:42 mail service, a reel rather than a tin, and the matching torn edge.',
 'Blue seal, 16 mm','The edge fits the 18:42 mail stub. The clerk logged a blue-sealed 16 mm reel. A signed carbon copy should still be inside.')
 ],
 question:'Which box contains the original film?',
 choices:['Box 08 · Blue seal · 35 mm · Basement','Box 17 · Blue seal · 16 mm · Basement','Box 26 · Blue seal · 16 mm · Booking hall'],best:1,
 endings:[
 ['The wrong gauge','Inside is a newsreel more than twice as wide as the film on the receipt. The seal matched, but the gauge did not.'],
 ['After the credits','A signed receipt inside the reel proves Selvam handed it in. Maya asks to screen the last few feet. After the credits, her father steps into the rain holding a little girl. It is the only moving image she has of them together.'],
 ['Room above the answer','The booking hall has an empty film tin. Selvam’s voice on the cassette was trying to lead you downstairs.']],
 advice:'Match the seal and film width on the receipt with the location in the message.',
 epilogue:'The film society clears Selvam’s name. His whereabouts remain unknown. Maya keeps the final eleven seconds for the family.'
 }
];
