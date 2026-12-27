'use strict';
// File order is editorial. Every assignment can also be started independently.
const pt=coordinate;
// 001–010
C('The Last Local','Mumbai',
 'Mira left a violin on a train. Her last photo shows the yellow cab filling the left half of the frame.',
 'The yellow cab and the direction of travel identify the inbound local. At the last stop, a cleaner finds the violin under a seat.',
 F(1,'Can you catch the yellow front as it crosses the middle of the screen?',39,55),
 D(1,'The return service runs the other way. Swipe in the direction this train travels.','left'));
C('The Wrong Beacon','Kovalam',
 'A stranded photographer sends a video before her phone dies. Three coastal cameras cover the search.',
 'The stripes identify Lighthouse Beach. A patrol follows the line of palms to a dry shelter and finds the photographer waiting inside.',
 S(0,'Which camera shows a red-and-white tower above the surf?',23,24),
 P(0,'Mark the light tower, then the palms on its left. Those are her two bearings.',0,2));
C('A Page Out of Place','Kolkata',
 'A rare book is returned with a torn seal. The librarian’s film arrived in pieces.',
 'The page lifts, stands upright and falls to the right in one continuous turn. The loose sheet in the return box belongs to a different book.',
 G(16,'Rebuild the page turn. Follow the left edge of the paper.',1,5,8));
C('Nine Minutes Late','Munnar',
 'The last bus never checked in. The estate drone caught a blue vehicle in the mist.',
 'The blue bus rounds the bend beneath the white building. Dispatch reaches the driver there. He stopped to pick up passengers from a broken-down van.',
 H(2,'Keep your finger on the blue bus as it climbs around the tea fields.',2),
 K(2,'The driver mentions a building above the road. Locate this detail in the drone film.',54,23));
C('The Insert','Bengaluru',
 'Someone has cut a daylight shot into last night’s traffic report. The editor wants the exact break.',
 'A daytime bypass interrupts a continuous night shot. The editor traces it to a spare camera card and withdraws the traffic report.',
 X(4,'Flag the instant the night interchange changes to a daytime highway.',7,38,16));
C('The Lake House','Alappuzha',
 'A rescue boat has a damaged video of the bank where a family is waiting.',
 'The repaired view puts the house on a narrow bank between two stretches of water. A boat approaches from the wide channel and brings the family across.',
 J(5,'Restore the waterline and the palm trees in the moving image.'),
 P(5,'The family said their roof is red. Tap it to send the boat.',0));
C('Two Seconds to Spare','Chennai',
 'A photo finish and the stadium clock disagree. Only one frame appears in both recordings.',
 'The clock hand lines up with the finish image. The official recording began early, so the timekeeper corrects both runners’ times.',
 A(10,'Line up the thin moving hand with the one on the finish print.',6));
C('Exit Through Blue','Mumbai',
 'An unclaimed backpack has a torn camera tag. The owner remembers the view on the way out.',
 'The tag follows the platform, the blue footbridge and the auto stand in order. The owner identifies the hand-stitched initials inside the bag.',
 R('Save the route from the yellow train to the blue stairs and finally the auto-rickshaws.',[1,20,25],28));
C('Bridge Reversal','Pune',
 'A search crew received a reflected video. The field notes place the apartment blocks above the river and the bridge rising to the right.',
 'The upper right end of the bridge leads to the correct service path. The crew recovers a camera that fell from the survey drone.',
 O(29,'Restore the buildings to the top and the bridge from lower left to upper right.',3),
 K(29,'Where does this group of tall buildings sit in the restored view?',44,17));
C('The Silent Pole','Delhi',
 'A crossing report claims there is only one camera on a roadside pole. Verify that claim.',
 'The pole carries four camera housings. The control room had checked only one recording. Another feed shows the white car leaving the junction.',
 N(13,'How many camera housings are attached to the pole, including the long one at the top?',4,'Count the long top housing and the smaller white units below it.'),
 F(13,'Catch the last white car fully in the shot, after the dark cars pass.',78,89));

// 011–020
C('A Gap in the Queue','Mumbai',
 'A dashcam lost three seconds while a silver car was crossing the junction. A scooter rider needs the missing piece.',
 'The restored segment puts the scooter behind the car as the road clears. The rider can show why the delivery took longer.',
 L(25,'Which image fits between the approaching silver car and the open lane?',1,4,6,0,8),
 D(25,'Trace the silver car’s movement across the junction.','left'));
C('Cargo Without a Port','Kochi',
 'An insurer has two port films and a cropped loading photo. Identify which quay handled the consignment.',
 'The container stacks line up with the photo. The ship was logged at the container terminal while the claim named the bulk quay.',
 K(22,'Match this fragment of the high container stacks to the wide shot.',36,46,2),
 S(22,'Which yard has red cranes over the stacks and water along the top of the picture?',3,31));
C('One Coach Too Many','Coimbatore',
 'Two arrival records show different engines. The platform supervisor wants the section that includes the painted lettering.',
 'The large class marking and the railway lettering pass on the same engine. The two reports describe one train seen seconds apart.',
 B(21,'Cut the section from the engine entering the platform to the lettering sliding past.',3,6));
C('The Fog Line','Nilgiris',
 'A road worker sends a shaky clip of a pass disappearing in fog. A driver behind him needs the route.',
 'The road bends into the mist below the tree line. Dispatch matches the bend to the upper pass and calls the waiting vehicles back.',
 P(6,'Mark the road nearest you, then the mist above the bend.',0,2),
 G(6,'Put the flight back in order as the drone moves from trees to open road.',0,4,8));
C('An Empty Corridor','Hyderabad',
 'A hotel guest says a delivery went to a dark passage with a brown door at the end.',
 'Corridor three has both the brown door and the bright panel. The parcel is in a locked service cupboard beside that door.',
 S(12,'Which recording ends at a brown door beside a pale panel?',20,8,15),
 O(12,'The ceiling lights should be above you. The brown door belongs left of the pale panel.',2),
 P(12,'Tap the brown door, then the light panel next to it.',pt(47,47,6,14),pt(60,47,6,14)));
C('Tape From Home','Kanyakumari',
 'An oral history archive receives a recording without a date. One family filmed the machine before pressing play.',
 'The key position and cassette window match a portable recorder in the family archive. Its box holds the original dated interview notes.',
 A(27,'Can you line up the cassette window and the row of buttons with the family photo?',3),
 J(27,'Reassemble the blue recorder so the speaker and controls form one picture.'));
C('The Red Haze','Gurugram',
 'A driver remembers a pair of bright red lights moving through a blurred night recording.',
 'The pair travels to the right as the driver described. A sharp view of the same road shows that the missing taxi took the eastbound lane.',
 D(18,'Follow the bright red pair that enters from the left. Swipe where it goes.','right'),
 X(18,'A sharp view of tower blocks briefly replaces the blurred lights. Flag that edit.',9,60,15));
C('The Blue Canoe','Alappuzha',
 'A boat owner needs the last clear view of a blue canoe tied beside the palms.',
 'The canoe is still tied to the near bank as the filming boat passes. The owner finds it hidden from the landing behind the bend.',
 F(26,'Capture the blue canoe while most of its hull is still visible on the right.',0,27),
 K(26,'Which part of the bank appears in this crop from the first seconds?',88,49,0));
C('The Stray Reel','Thiruvananthapuram',
 'A projection room has mixed a film reel, a cassette and an old book into one evidence box.',
 'The matching reel carries a leader marked with the screening date. The cassette turns out to be a rehearsal recording.',
 R('Find the machine with a spinning silver hub, then the portable machine with a cassette window.',[30,27],16,10),
 P(30,'Tap the centre of rotation to mark the film spindle.',pt(50,51,12,20)));
C('Rail Over Water','Patna',
 'Two surveys show trains over rivers. The contractor only needs the overhead view with one straight track.',
 'The straight track crosses the river from left to right. Inspectors locate the joint directly above the far bank in the original survey.',
 J(28,'Reconnect the broken track across the moving river view.',3),
 H(28,'Keep contact with the front of the engine as it moves onto the bridge.',pt(2,50,13,18,64,50),1.45),
 B(28,'Save the part where the engine travels from the trees to the middle of the span.',2,7));
// 021–030
C('Three Little Lamps','Pune',
 'A power report says the entire depot went dark. A small patch of ground is still visible on a night flight.',
 'The yard is lit while the surrounding buildings are dark. A separate supply kept the loading lamps running, which explains the conflicting reports.',
 K(8,'Locate the bright corner shown in the maintenance photograph.',51,55),
 O(8,'Restore the view with the yard on the left and the distant strip of light high on the right.',1));
C('The Paper Witness','Madurai',
 'A forgotten letter turns up beside a white jug. Two people remember very different writing desks.',
 'The jug and cup match the desk by the café window. The owner finds an unstamped envelope under the blotter and arranges its return.',
 S(19,'Find the table with a pen, a small cup and a tall white jug.',16,15,11),
 P(19,'Trace the writer’s view. Tap the small cup, then the jug beside it.',pt(23,86,12,14),pt(72,73,17,22)),
 O(19,'The window is bright on the upper left and the jug belongs on the right. Restore the original photograph.',1));
C('Borrowed Skyline','Gurugram',
 'A property listing uses a night flight that seems to jump across the city.',
 'The interchange was inserted into a rooftop flight. The owner replaces the listing with the original continuous approach.',
 X(9,'Catch the road interchange hidden between the tower blocks.',4,26),
 L(9,'Find the missing view as the violet-lit buildings come closer.',1,4,7,0,8));
C('The Second Manifest','Chennai',
 'A loose cargo manifest includes a photo of a ship moored beside long sheds. The scan has no terminal number.',
 'The ship at the bulk quay has open water below it and sheds above. The terminal office locates the missing page in the departure register.',
 O(3,'Put the ship in the left half of the picture with open water below it.',3),
 H(3,'Keep your finger on the moored ship as the drone slides past.',0,1.7));
C('Under the Canopy','Mumbai',
 'A visitor filmed the wrong platform. The station team needs to know when the passenger cars first hide the yellow cab.',
 'The first purple-striped carriage passes under the near roof. A platform attendant finds the visitor’s camera bag on the bench beneath it.',
 G(1,'Reconstruct the approach of the local, from the distant cab to the carriages.',0,3,4,7),
 F(1,'Freeze after the yellow front leaves the frame and the purple stripe comes into view.',58,99));
C('The Paper Flame','Jaipur',
 'The restoration desk has to document how close a candle was to an old ledger.',
 'The flame is on a separate holder, left of the book. A brown crescent on the page matches a much older stain recorded in the catalogue.',
 P(16,'Mark the candle flame first and the open ledger second.',pt(18,56,12,18),pt(53,28,24,23)),
 B(16,'Extract the interval from the flat page to the moment it stands upright.',1,5));
C('A Long Way Down','Mumbai',
 'A passenger says the exit camera will show a yellow bag descending behind steel railings.',
 'The yellow bag goes down the covered stairs. Staff check the exit below and find it at the ticket counter.',
 D(20,'Which way across the screen does the yellow bag move? Swipe along the stairs.','left'),
 A(20,'Stop when the bag reaches the same railing as in the still.',6));
C('Bypass Detour','Salem',
 'The logbook names two roads for a single delivery. A driver remembers a small cluster of blue roofs.',
 'The blue roofs sit beside the divided road. A side road connects it to the depot, so both road names belong to the same delivery.',
 R('Find the divided daytime highway, then the floodlit loading yard after dark.',[7,8],4,6),
 P(7,'Mark the blue roofs to the right, then the side road on the left.',1,2),
 J(7,'Repair the final aerial view by connecting both carriageways.'));
C('Meeting at the Mast','Nashik',
 'A survey marker vanished after a drone flight. The operator can recall only the orange steel tower.',
 'The tower stays centred while the landscape turns. Matching the field behind it places the marker on the far side of the access road.',
 H(17,'Hold the upper antenna platform steady while the drone circles.',pt(50,28,12,18),1.8),
 G(17,'Follow the pale ground behind the tower to put the orbit in order.',0,4,8));
C('One Ticket North','Lucknow',
 'An old train ticket is tucked into a book. A family is trying to identify the journey from three short films.',
 'The platform sign on the original reel confirms the departure. The river and city crossings let the family label the rest of the journey.',
 L(21,'Which view belongs between the locomotive arriving and the coaches passing?',2,5,8,0,1),
 R('Save the train beside waiting passengers, then the straight overhead crossing, then the diagonal bridge by flats.',[21,28,29],1));

// 031–040
C('Horizon for Sale','Kanyakumari',
 'A postcard seller claims three lighthouse films show the same place. The customer remembers a plain tower above a green hill.',
 'The plain tower stands high on a grassy hill. The striped tower and cliffside light belong to different shoots. The seller corrects the postcard captions.',
 S(24,'Which view has a tall plain tower above a rounded green hill and low waves?',0,23),
 K(24,'Find the foot of this tall tower on the hill.',30,38,2));
C('Sound Check','Kochi',
 'A studio has mixed up its recorder films. The producer remembers seeing a grille followed by a row of keys.',
 'As the view moves down, the keys of a portable recorder come into focus. The studio recovers the correct tape from its second sound kit.',
 G(27,'Put the recorder inspection in order, beginning at the speaker grille.',0,2,4,8),
 N(27,'How many large rectangular keys are in the bottom row when it comes fully into view?',6,'Pause near the end. Count the dark key along with the lighter ones.'));
C('Vanishing Fork','Nilgiris',
 'The mountain rescue map has a road that turns the wrong way. Compare a helmet camera print with the drone pass.',
 'The cut bank and bend align with the upper road on the map. The rescue unit radios the driver before she reaches the closed fork.',
 B(6,'Isolate the stretch between these two views as the fog opens over the road.',2,7),
 O(6,'At the beginning the road enters from the lower right. Put the dark forest on its left.',3));
C('The Clockmaker’s Note','Jaipur',
 'A clockmaker wrote “when the thin hand touches twelve” on the back of a photograph.',
 'The moving hand reaches twelve just before the cut. The photograph belongs to the first bell rehearsal, before the clock was reset.',
 F(10,'Stop as the moving hand overlaps the number 12.',48,81),
 L(10,'Complete the sweep of the thin hand between these positions.',1,4,7,0,8));
C('A Room With No Window','Chennai',
 'A film editor left a storage card in a corridor. The only guide is an upside-down camera feed.',
 'A pale wall panel reflects the overhead lights. Behind the neighbouring door the caretaker finds a card wallet on the shelf.',
 O(12,'Put the light strip above the floor and the pale panel to the right of the door.',3),
 K(12,'Where on the corridor wall is this reflection?',60,46,3),
 J(12,'Rebuild the passage so the strip of ceiling lights leads to the door.'));
C('Ferry in the Mist','Alappuzha',
 'A passenger’s last location pin is in open water. Her family recognises the shape of a houseboat.',
 'The houseboat grows larger on the right-hand channel. The passenger calls from the next landing after her phone recharges.',
 H(26,'Track the roofed boat that grows larger near the middle of the channel.',pt(57,55,12,14,47,57),1.85),
 A(26,'Her last picture caught the boat at this distance. Synchronise it with the recording.',7));
C('The Last Keystroke','Bengaluru',
 'A night editor says the recording shows her typing all the way through. A phone screen appears between the keystrokes.',
 'The phone shot is a cutaway from a different camera. A saved copy restores the uninterrupted typing sequence.',
 X(15,'Stop on the close-up of fingers scrolling through pictures.',14,49,12),
 S(14,'Which phone shows a colour photo grid in a dark room?',11,27,19));
C('The Wrong Red Roof','Kochi',
 'A relief crew has directions to a red roof beside water. A second film shows red roofs next to a white beacon.',
 'The first roof belongs to the embankment shelter. The other roofs are on a rocky headland. The boat crew reroutes to the lake.',
 R('Save the lone red lakeside roof first, then the white lighthouse with little roofs beside it.',[5,23],0,24),
 J(23,'Rejoin the cliff edge and lighthouse to rule out the coastal address.',3));
C('Metal and Glass','Pune',
 'A missing equipment box was last scanned at ground level. The image contains steel rails and blue panels.',
 'The panels and diagonal rails match the station walkway. A porter left the equipment box at the foot of those stairs for collection.',
 K(20,'Locate these blue panels behind the railings.',34,29,3),
 D(20,'Trace the people moving down the staircase towards the exit.','left'));
C('Stamp on the Envelope','Surat',
 'A warehouse receipt is missing its clock stamp. An office camera, a yard and a clock were recorded on different cards.',
 'The recovered view links the lit yard to the clock photograph. A rear gate entry places the consignment on the correct evening.',
 J(8,'Align the floodlit rectangle and the narrow strip of road in the dark.'),
 R('Rebuild the check-in record. Start with the writing desk, then the lit yard, then the clock.',[19,8,10],11),
 A(10,'Match the hand to the imprint the clerk saved.',2));
// 041–050
C('The White Streak','Delhi',
 'A road camera shows several cars passing a white pole. An editor needs only the final light-coloured car.',
 'The two light cars are separated by an empty lane. The editor labels the second pass correctly and returns the clip to the driver.',
 B(13,'Set the in and out points for the last pass using the two supplied stills.',6,8),
 D(13,'Swipe with the traffic in the lane nearest the camera.','left'));
C('One River, Two Banks','Kolkata',
 'A bridge inspection mentions tracks running straight across the screen. The printed image has been flipped.',
 'The locomotive enters on the left and reaches the far side on the right. The inspection team can now label the east and west joints.',
 O(28,'Put the engine entrance on the left and the red patch beside the rails on the right.',1),
 F(28,'Capture the front of the engine as it crosses the midpoint of the water.',64,86));
C('A Hand in the Dark','Hyderabad',
 'A gallery owner has lost the beginning of a phone recording. The camera was almost level with the glass.',
 'The recovered view shows a gallery being browsed with both hands. The owner finds the original exhibition images on the older handset.',
 S(14,'Find the low shot with two thumbs poised over a glowing gallery.',15,11,16),
 N(14,'How many fingertips hover over the lit display in the opening view?',2,'Look at the top edge of the display, one on either side.'));
C('A Bus Behind the Mist','Munnar',
 'Two hikers describe buses in opposite directions. Verify which way the bright blue vehicle is heading.',
 'The blue bus moves left along the curve towards the settlement. A second bus further down the road explains the other account.',
 D(2,'Swipe in the direction the blue bus moves across the hill.','left'),
 L(2,'Recover the missing position of the bus between these two bends.',1,4,6,0,8));
C('A Line of Cranes','Visakhapatnam',
 'The freight office has footage from two container yards. Only one camera looks straight along rows stretching into the distance.',
 'The long lanes and right-hand quay match the loading plan. Dispatch locates the crate at the far end of the last lane.',
 J(31,'Connect the long container lanes so each one runs towards the far end of the port.',3),
 K(31,'Mark the water access point shown beside the rows.',88,33,5));
C('The Borrowed Minute','Lucknow',
 'A station montage is labelled as one continuous pocket-camera shot. A brief clock face gives away the edit.',
 'The cut hides the gap between two arrivals. Staff use the engine lettering in the longer shot to retrieve the correct platform record.',
 X(21,'Find the clock spliced into the passing train.',10,15,13),
 F(21,'Now capture the side of the engine when the large P.5 marking crosses the picture.',52,65));
C('Along the Horizon','Kanyakumari',
 'A fishing crew sent three views in the order they passed the lights. The thumbnails were scrambled during transfer.',
 'The striped tower, plain hilltop light and rocky headland are back in sequence. The crew’s family recognises the final cove and contacts the local landing.',
 R('Log the striped light, the plain tower on a green hill and finally the white light seen from above.',[0,24,23],17),
 K(23,'Locate this short white tower beside the roofs in the last recording.',51,46,5));
C('The Disappearing Shed','Kochi',
 'A customs clerk has a single picture of the cargo ship at a precise position beside the sheds.',
 'The ship stays at the berth as the camera travels right. The apparent departure in the other still was caused by camera movement.',
 A(3,'When does the ship line up with the sheds exactly as in the printed image?',5),
 G(3,'Rebuild the camera drift as the hull approaches the left edge.',0,3,6,8));
C('Not Quite Midnight','Gurugram',
 'A guide is identifying the roof where a night panorama was taken. A faint strip of violet light is the only clue.',
 'The violet plaza appears beyond the dark towers. The guide locates the viewing deck in the original skyline survey.',
 L(9,'Which view fills the middle of this dive over the lights?',2,5,7,0,8),
 H(9,'Keep contact with the violet-lit area as the drone passes over the roofs.',0,1.4));
C('Proof of Delivery','Salem',
 'A package travelled from an office desk to a warehouse. The driver submits three clips and one unrelated file.',
 'The desk, motorway and night yard establish the route. The missing parcel is waiting at the unlit annex across from the yard.',
 P(7,'Tap the divided road, then the cluster of bright blue roofs beside it.',0,1),
 X(8,'Catch the bright beach footage mixed into the dark depot recording.',0,56,12),
 R('Save the handwritten note, the straight daytime bypass and the night depot in that order.',[19,7,8],4));

// 051–060
C('Lines on the Water','Alappuzha',
 'A floating library missed its stop. Two passengers filmed the same bend from boats going different ways.',
 'The bow of the approaching houseboat grows larger while the blue canoe drops away. The boat reached the second landing and waited on the opposite bank.',
 G(26,'Arrange the views by the approaching houseboat. Start where the blue canoe is longest.',0,3,6,8),
 O(26,'Put the palms along the right bank and the clouds above the water.',1));
C('Two Phones','Chennai',
 'A college film team has two similar hand shots. A missing scene was filmed in black and white against a tiled floor.',
 'The tiled floor and the light phone rim match the missing take. The colour gallery shot belongs to another scene.',
 S(11,'Which recording shows a pale phone at an angle against a tiled floor?',14,15,27),
 K(11,'Find the top corner of the tilted phone using this fragment.',30,24,1),
 J(11,'Restore the diagonal phone edges and the floor between the hands.',3));
C('The Indelible Line','Madurai',
 'The archives need the section of a manuscript video where a page moves from one hand to the other.',
 'The turn exposes the margin long enough to match a faded pencil line. Two loose pages can finally be returned to the right volume.',
 F(16,'Catch the page while it stands almost upright over the binding.',52,68),
 D(16,'Swipe the way the loose sheet falls after it rises.','right'),
 K(16,'Identify the candle holder that fixes the angle of the recording.',17,56,4));
C('Signal Above the Fields','Nashik',
 'A radio mast survey and a hilltop light survey carry the same file name. One has a spinning reel inserted in it.',
 'The tape fragment interrupts a view of the antenna array. A separate backup confirms that the mast survey came first.',
 X(17,'Capture the brief appearance of silver film hardware over the field survey.',30,31,12),
 S(17,'Select the view of an open steel structure with antennas above flat ground.',24,0,23),
 P(17,'Mark the equipment at the top of the structure, then the field at its base.',pt(50,25,10,16),pt(49,87,21,15)));
C('Waiting for the Local','Mumbai',
 'A passenger’s phone lost the seconds before the yellow cab swept past. The missing view shows how far away the train was.',
 'The restored approach leaves very little time before the first carriage arrives. The passenger remembers stepping back to the tea stall, where the wallet is found.',
 L(1,'Which image falls between the tiny cab and the cab passing the camera?',0,3,5,6,8),
 A(1,'Match the cab windows to the passenger’s last clear photo.',4));
C('The Long Curve','Munnar',
 'A guide sent a cropped photo to a guest who took the wrong turning. The guest can see tea bushes and nothing else.',
 'The curved rows lie below the white building on the upper bend. The guest recognises the meeting point and rejoins the group.',
 J(2,'Fit the curved tea rows back around the winding road.',3),
 P(2,'Point to the curved green rows, then the white building at the top of the bend.',1,0),
 H(2,'Follow the bus along the road between those two landmarks.',2,1.5));
C('Shadow in the Yard','Pune',
 'A loading receipt shows only a diagonal line of light. The night team needs to locate it without street names.',
 'The line runs above the illuminated loading area. The depot supervisor matches it to the north access lane and finds the receipt in the wrong gate file.',
 P(8,'Mark the thin diagonal strip of light high above the bright yard.',1),
 H(8,'Stay on the bright right corner of the yard as the aerial camera moves.',2,1.7));
C('Five Seconds of Rain','Gurugram',
 'A taxi camera loses focus for a few seconds. Only the positions of red lights allow it to be matched with a second recording.',
 'Two red lights cross the centre in sequence. The matching frames join the dashboard recording to the correct stretch of the driver’s route.',
 B(18,'Extract the movement of the red lights between the two supplied positions.',1,6),
 L(18,'Which frame bridges these positions of the bright red pair?',0,3,5,7,8));
C('The Missing Spool','Kolkata',
 'A film museum has a dark reel with a bright metal centre. A donor’s close-up is cropped too tightly to show the whole machine.',
 'The spindle and winding strip identify a running projector. A matching spool is found behind the screen in the old projection room.',
 K(30,'Find the piece of metal shown in the centre of this enlargement.',50,51,5),
 X(30,'Catch the unexpected laptop keyboard between the spinning frames.',15,59,12));
C('Three Deliveries','Visakhapatnam',
 'A freight clerk made three site visits in a single day. All three films are marked “Port”.',
 'The inspection began at the ship, moved past the cranes and ended at the long container lanes. The missing handover belongs to the middle visit.',
 R('First the moored bulk ship, then angled stacks under red cranes, then long straight container lanes.',[3,22,31],8),
 G(22,'Put the crane flight in order as the camera pulls back to reveal the water.',0,3,5,8),
 O(31,'Restore the long yard with water to the right and the far end of the rows at the top.',3));
// 061–070
C('Two Sides of the Pass','Nilgiris',
 'A driver’s dashboard print and a forest department drone still show different amounts of mist.',
 'Both images show the same road a few seconds apart. The open view was taken before the drone rose into the mist.',
 A(6,'Find the instant the road enters the bottom edge at the position in the print.',3),
 K(6,'Locate the cut in the hillside that appears behind the trees.',43,64,7));
C('The Last Auto','Mumbai',
 'An aunt and niece missed each other in a crowded junction. A blue scooter in the foreground marks their meeting time.',
 'The scooter reaches the front after the silver car leaves. Their calls were made on opposite sides of that moment. They meet at the traffic light.',
 F(25,'Freeze when a blue scooter and its rider in red fill the lower middle of the view.',50,65),
 G(25,'Sort the sequence from the heavy truck to the silver car clearing and the scooters moving up.',0,3,5,8));
C('Riverbank Apartments','Pune',
 'A housing survey claims the bridge is hidden by trees. A commuter photographed the train in full view.',
 'The train crosses an open stretch between the trees. The survey team replaces the outdated photograph with a frame of the full crossing.',
 H(29,'Track the nearer end of the train as it moves towards the lower left.',pt(46,54,14,18,14,84),1.9),
 D(29,'Swipe along the bridge in the direction of the train.','left'));
C('The White Wall','Hyderabad',
 'A corridor recording looks empty, but a short cut reveals another workspace during the inspection.',
 'The office notebook appears between two corridor shots. The inspection log had combined test footage with the actual walk-through.',
 X(12,'Flag the interruption showing a pen and a white jug.',19,63,12),
 N(19,'How many drink containers can you see on the desk, including the clear glass on the right?',3,'Check the left foreground, the middle and the far right.'));
C('The Mark on the Roof','Kochi',
 'A warehouse roof on the north side of the channel has a repair mark. The surveyor needs to identify the correct roof line.',
 'The pale sheds are on the quay side of the ship. The inspection crew finds the repair log under the berth number visible on the original plan.',
 K(3,'Where does this row of pale roofs lie relative to the tied ship?',31,25,3),
 P(3,'Mark the roof line first, the ship second and the open water last.',1,0,2));
C('After the Last Bell','Lucknow',
 'A school excursion film contains a shot of a clock between two very different station views. Its hands have been mirrored.',
 'The recovered clock is readable again. The excursion leader matches the time to a local service and retrieves the missing class photograph from the platform office.',
 O(10,'Make the numbers readable, with 11 to the left of 12 and 1 to its right.',1),
 R('Save the clock, the platform with a white locomotive and then the blue pedestrian stairs.',[10,21,20],1));
C('A Line of Ink','Jaipur',
 'A collector has a ledger page and a writer’s desk cropped out of two different reels. Identify the older volume.',
 'The candlelit, thick volume is the old register. The sheet from the brighter desk is a recent transcription filed with the original.',
 S(16,'Which recording shows a thick open volume lit by a small flame?',19,14,15),
 L(16,'Which moment belongs in this gap as a single sheet lifts and crosses the spine?',2,5,7,0,8),
 K(16,'Find this flame in relation to the bottom edge of the book.',17,55,1));
C('The Port at Dusk','Chennai',
 'A night operator has to restore two damaged harbour files. The daylight drone pass was stored with a dark yard shot.',
 'The bright shed and the night yard are different locations. The operator sends each file to the correct gate before the shift changes.',
 J(22,'Rebuild the crane cables and the coloured stacks below them.',3),
 X(8,'Find the colourful shipyard flash hidden in the night flight.',22,20,11));
C('Change of Hands','Bengaluru',
 'A student’s first short film ends with a message being written and read. The editor has four shots for three actions.',
 'The missing scene goes from typing to the pale phone and then to the gallery. The pen shot is a discarded opening take.',
 R('Save the laptop keys, the black-and-white phone and the colour gallery, in that order.',[15,11,14],19),
 P(15,'Mark where the fingers meet the laptop keyboard.',pt(49,58,27,24)),
 S(11,'Which shot shows the next action on a grey phone above floor tiles?',14,16,19));
C('The Fifth Span','Patna',
 'A rail inspector lost the image of the engine nose passing the centre of a narrow bridge.',
 'The front of the locomotive crosses the middle of the river before the following carriage reaches the trees. The inspection team recovers the correct span.',
 G(28,'Follow the engine from its first appearance to the arrival of the next carriage.',0,3,5,8),
 L(28,'Recover the position of the engine between the two marked span views.',1,5,7,0,8),
 A(28,'Stop at the exact position in the inspection print.',7));

// 071–080
C('A Ledger in Transit','Kochi',
 'A portable recorder and a ledger were packed for shipping. The sender has a loading clip where the wrong machine appears.',
 'The interruption shows a spinning film reel. The archive checks the projection box and finds the ledger wrapped underneath it.',
 X(27,'Stop when the cassette machine is replaced by a rotating spool.',30,41,11),
 P(27,'Once the camera has moved down, mark the cassette window and then the bottom row of keys.',pt(50,28,18,17),pt(52,78,27,19)),
 S(30,'Which machine did you see interrupt the tape inspection?',27,10));
C('The East Gate','Salem',
 'A driver took a turn off the highway before the blue roofs. The survey camera was set upside down.',
 'The side road joins from the left and the blue roofs lie opposite. The breakdown team uses that junction to reach the stranded driver.',
 O(7,'Restore the sky above the road and the blue roofs on the right.',2),
 P(7,'Tap the left junction and then the main carriageway it joins.',2,0),
 K(7,'Locate this patch of blue roofing opposite the junction.',82,63,2));
C('A Face on the Dial','Chennai',
 'A repair shop wants a close look at a clock that was returned without its inspection photograph.',
 'The long hand passes beneath the printed 12. The workshop recognises a distinctive line of minute marks and returns the clock to its owner.',
 N(10,'How many small black dots lie between the green marks beside 1 and 2?',4,'Follow the outer edge of the clock face from the first green dot to the second.'),
 B(10,'Save the short sweep from just left of the top marking to the hand crossing it.',2,7));
C('The Golden Water','Alappuzha',
 'The owner of a floating café says a cropped view of the sunset identifies the narrow bank beside the landing.',
 'The little red shelter marks a bank with water on both sides. It is one turn before the houseboat channel, where the missing mooring rope is recovered.',
 K(5,'Locate this red shelter on the strip between the two bodies of water.',53,58,3),
 R('Save the narrow bank at sunset, then the daytime waterway with roofed boats.',[5,26],23,3),
 H(5,'Hold the red roof in view while the camera moves along the bank.',0,1.6));
C('Blind Corner','Delhi',
 'A cyclist reports a camera aimed in the wrong direction. One road view was reversed while being exported.',
 'The long camera sits on the right and traffic moves towards the left. Restoring that view explains why the diagram seemed to point the wrong way.',
 D(13,'Swipe along the path of the first dark car as it leaves the frame.','left'),
 O(13,'Put the pole on the right and the distant pavement along the top.',3),
 A(13,'Match the final pale car to the still taken beside the pole.',7));
C('A Break in the Green','Munnar',
 'A guesthouse has received an edited film of its access road. The owners say the clip changes to a different mountain pass.',
 'The foggy forest has no tea rows beside its road. The editor restores the estate film and the guesthouse replaces its directions.',
 S(2,'Find the hillside that has planted rows and a bend below white buildings.',6,7,17),
 X(2,'Catch the grey forest road while it replaces the bright green estate.',6,45,11),
 A(2,'Recover the view from the guesthouse card by matching the bus and roof positions.',2));
C('A Carriage of Letters','Coimbatore',
 'A photographer wants to print the full railway name on the side of a passing engine. The image roll is out of sequence.',
 'The railway name appears just after the large engine-class marking. The photographer recovers the one frame where the name is centred.',
 G(21,'Arrange the empty approach, the white nose, the engine side and the passenger coach.',0,4,6,8),
 A(21,'Line up the lettering with this strip from the print shop.',6),
 D(21,'Show which way the lettering leaves the picture.','left'));
C('The Roof That Moved','Gurugram',
 'Two views of a night skyline seem to show a lit roof changing position. The property manager suspects a cut.',
 'The drone moves past the roof in one unbroken arc. Parallax changes its place against the background lights.',
 H(9,'Follow the violet-lit buildings through the camera movement.',0,1.8),
 B(9,'Isolate the camera pass between the wide skyline and the closer look down the street.',1,7));
C('The Missing Negative','Kanyakumari',
 'A photo lab printed a cliffside lighthouse in reverse. The customer brought a cropped copy of the coastline.',
 'With the sea on the left, the hill road and white beacon match the negative. The lab reprints the coastal survey correctly.',
 J(23,'Reassemble the jagged edge between the sea and the headland.'),
 O(23,'Swing the open sea back to the upper left and the dry grass to the lower right.',1),
 K(23,'Where is this white beacon in the restored moving view?',50,50,4));
C('Last Boat Across','Alappuzha',
 'A deck camera catches the last crossing before its memory card fills. A blue canoe and a passing houseboat mark the cut.',
 'The canoe leaves the frame before the largest houseboat reaches the foreground. The crew use those positions to identify the landing where the camera was left.',
 L(26,'Which view fits as the blue canoe slips away and the houseboat gets closer?',1,4,7,0,8),
 F(26,'Capture the large houseboat when it fills the lower centre at its nearest point.',80,99),
 R('File the daytime houseboat channel before the sunset view of the narrow embankment.',[26,5],3,0));
// 081–090
C('The Spare Card','Bengaluru',
 'A road team used the same card for an aerial survey and an equipment test. Identify the footage relevant to the east junction.',
 'The unrelated shot shows a portable recorder. The two crossing roads identify the east junction and the correct maintenance crew.',
 P(4,'Tap the crossing of the two roads, then the cluster of blue lights near the left edge.',0,1),
 X(4,'Flag the moment the traffic cuts away to a blue sound recorder.',27,53,10),
 J(4,'Rejoin the diagonal road across the horizontal one.',3));
C('Shadows on Steel','Mumbai',
 'A footbridge camera and a platform camera both claim the same time. The position of a yellow bag can settle the order.',
 'The bag is already near the bottom when the platform film begins. The group took the stairs down to the local before it arrived.',
 B(20,'Extract the descent between these two positions of the yellow bag.',2,7),
 R('Choose the blue stairs first and the yellow-fronted local second.',[20,1],21,29),
 F(1,'Freeze the local while it is still small and close to the far right of the tracks.',1,24));
C('The Mirror Desk','Chennai',
 'A hotel offers to return a notebook if its owner can describe where the objects were on the table.',
 'The pale jug is on the right of the writing hand. A tiny cup in front of the writer confirms the breakfast table. The notebook goes home.',
 O(19,'Place the jug to the right, with the white cup down near the left edge.',3),
 K(19,'Locate the small cup whose rim appears in this close-up.',24,84,4),
 P(19,'Mark the hand writing in the notebook.',pt(32,61,18,20)));
C('A Queue of Lights','Gurugram',
 'A recording labelled “one traffic camera” includes a skyline, a junction and a close-up shot through an unfocused lens.',
 'Only the final shot has the drifting circles seen in the driver’s print. The other two views came from the drone survey.',
 R('Save the overhead towers, then the illuminated flyover, then the blurred red lights.',[9,4,18],8),
 A(18,'Find the position of the bright red pair in the driver’s print.',3));
C('The Camera Shelf','Delhi',
 'A technician has a cropped view from a road inspection and needs an inventory of the equipment below the top camera.',
 'There are three small white units below the upper housing. The service desk finds that the lowest one was omitted from the inventory.',
 K(13,'Tap the long light-coloured housing near the top of the pole.',77,28,4),
 N(13,'Excluding that top housing, how many smaller white cameras can you see?',3,'Follow the pole downward and look on both sides of it.'),
 O(13,'The upper camera points left across the road. Restore the pole to the right of the picture.',1));
C('Two Films, One Shore','Kovalam',
 'A tour guide used the soundless film of a striped beacon to identify where an old picture was taken. Another tower flashes into the shot.',
 'The plain hilltop tower comes from the adjoining film. The view with stripes matches the family picture from Lighthouse Beach.',
 X(0,'Catch the tall plain tower spliced into the view of the shorter striped one.',24,24,13),
 K(0,'Find this piece of the striped beacon just above the tree line.',30,52,4),
 H(0,'Keep the striped beacon under your finger as the waves roll in.',0,1.6));
C('The Clock and the Key','Kolkata',
 'The label on an oral history tape reads “after the clock, before the keys”. The archivist needs the right machine and moment.',
 'The portable cassette recorder appears after the clock. The row of controls comes into view just before the recorded interview begins.',
 R('Take the clock, then the portable cassette recorder and finally the laptop keyboard.',[10,27,15],30),
 F(27,'Wait until all the recorder buttons are visible along the bottom, then capture the view.',53,99));
C('Between the Cranes','Visakhapatnam',
 'An aerial photograph of a dock has lost its matching timecode. The angle of the cranes identifies the take.',
 'The crane angles match the flight above the angled stacks. The other yard has long straight lanes and a different shoreline.',
 A(22,'Find the moment when the water and cranes match this dock photograph.',5),
 S(31,'Now identify the other yard, where long parallel rows end near the horizon.',22,3),
 J(31,'Straighten the six parts of the long yard so its roads connect.',3));
C('The Paper Trail','Jaipur',
 'A paper conservator made three recordings in the reading room. The catalogue has lost the parts that show a page turning.',
 'The candle stays on the left while the page turns to the right. The reversed scan had placed a marginal note on the wrong side.',
 B(16,'Keep only the turn, from the first lift to the page falling on the other side.',2,7),
 O(16,'Restore the candle to the lower left and the book above it.',3),
 G(16,'Rebuild the complete turn from the untouched sheet to the final curl.',0,3,5,8));
C('River and Rail','Patna',
 'Two survey drones recorded different rail crossings. A single wrong shot has slipped into the overhead film.',
 'The apartment blocks belong to the second crossing. The overhead railway is the one running between two wooded banks.',
 S(28,'Which drone looks straight down on a track crossing muddy water?',29,7,3),
 X(28,'Catch the diagonal bridge by tall buildings when it replaces the overhead track.',29,63,12),
 D(28,'In the clean overhead film, swipe with the engine from one bank towards the other.','right'));

// 091–100
C('The Third Car','Delhi',
 'A traffic report lists four cars passing the cameras. A nearby driver remembers two arriving together.',
 'The counter missed a dark car travelling beside another one. Five cars passed in total, and the two middle cars reached the cameras together.',
 N(13,'How many cars pass through the recording in one complete loop? Include the lane at the bottom edge.',5,'Count the first dark car, the first white car, the pair and the final white car.'),
 F(13,'Catch the moment when two dark vehicles share the frame.',48,61),
 L(13,'Which position of the last white car belongs between these two images?',6,7,8,1,4));
C('A Bag on the Steps','Mumbai',
 'A station attendant has three images of the same exit. A passenger needs the position of a yellow bag relative to the stairs.',
 'The bag moves down past the blue screens. Its owner remembers stopping beside the lowest rail, where the attendant finds a lost ticket wallet.',
 G(20,'Reconstruct the descent behind the railings using the yellow bag as your guide.',1,4,8),
 H(20,'Keep contact with the yellow patch behind the handrail as it descends.',pt(62,42,13,17,30,77),1.45),
 K(20,'Find the point where these bright blue panels meet a vertical post.',33,27,4));
C('The Dockside Swap','Kochi',
 'An export booking shows a vessel beside sheds. Its invoice carries a photo from a different terminal.',
 'A crane has been cut into the bulk ship survey. The invoice shows a container terminal, so the clerk voids the duplicate berth fee.',
 H(3,'Track the cargo vessel across the berth before comparing the other film.',0,1.9),
 X(3,'Flag the angled wall of bright containers inserted beside the ship.',22,33,11),
 R('File the actual ship, the red crane terminal and the long rows of containers separately, in that order.',[3,22,31],7));
C('The Inverted Hill','Munnar',
 'A mirrored phone export has caused two hiking groups to wait on opposite sides of a tea estate.',
 'The building lies above the bend and the blue bus moves towards the left. Both guides agree on the stop below the white building.',
 O(2,'Put the white building above the road. The bus should move from right to left.',3),
 L(2,'Recover the missing view of the bend during the climb.',2,5,7,0,8),
 B(2,'Send just the section of road covered by the two hikers’ photographs.',1,6));
C('A Letter in Four Shots','Madurai',
 'A retired teacher is assembling a family film of how a handwritten letter became a digital keepsake.',
 'The letter moves from ink to a book, then to a phone and a keyboard. A grandson finds the original pressed inside the family register.',
 R('Recover the four shots. The pen comes first, then the candlelit book, the colour phone gallery and the laptop.',[19,16,14,15]),
 J(19,'Reassemble the first shot so the hand, paper and white jug line up.',3),
 K(16,'Find the open volume in the frame using this piece of the binding.',54,32,3));
C('The Quiet Crossing','Pune',
 'A bridge crew lost sight of a train for a second during an aerial inspection. The recording jumps to the wrong river.',
 'The top-down view belongs to a second drone. The diagonal crossing stays visible for the rest of the approach to the apartments.',
 X(29,'Catch the horizontal track interrupting the diagonal bridge.',28,44,10),
 G(29,'Put the train back in order as it travels from the apartments towards the trees.',0,3,6,8),
 A(29,'Match its position to the bridge crew’s final still.',6));
C('Red Roof at Sundown','Alappuzha',
 'A ranger receives three water views. A visitor is waiting on a strip of land with water on either side.',
 'The narrow bank is visible in the sunset survey. A small hut and palms identify the spot where the visitor tied the borrowed boat.',
 S(5,'Find a single red roof on a green bank between two bodies of water.',26,23,3),
 J(5,'Rebuild the split bank and the reflections on both sides.',3),
 P(5,'Tap the trees left of the shelter, the red roof and finally the water below the bank.',1,0,2));
C('Nine Frames to the Coast','Kovalam',
 'A damaged travel reel jumps between three coastlines. The filmmaker left one close-up as a guide to the final view.',
 'The small striped tower belongs to the final beach. Restoring the three approaches gives the family the correct ending to their travel reel.',
 K(0,'Locate the patch of white water in front of the headland.',41,71,6),
 O(0,'Restore the tower on the left with the sea below the sky.',2),
 R('Follow the aerial view of the rocky cliff, the plain hilltop beacon and finally the striped lighthouse.',[23,24,0],5));
C('Night Shift Handover','Bengaluru',
 'A new supervisor receives two night flights and a clock print. She needs the crossing to brief the next shift.',
 'The clock position identifies the right handover. The bright crossing is the active diversion. The yard camera was left running at the depot.',
 A(10,'Recover the clock position from the supervisor’s print before opening the road cameras.',5),
 R('Save the dark yard with one lit rectangle, the night interchange and then the street-level blurred lights.',[8,4,18],9),
 P(4,'Trace the crossing and the road leading down to the bottom edge.',0,2),
 X(4,'Catch the much darker yard view inside the interchange loop.',8,64,10));
C('The Last Connection','Mumbai',
 'A family is missing the final minute of a home movie. A note reads “the yellow train, the stairs, the street, then home by water.”',
 'The final splice is gone. The family watch the local pull in, follow the stairs and the autos, and see the houseboat reach them. All four fragments belong together.',
 B(1,'Recover the approach, from the distant yellow cab to the instant it fills the near platform.',1,4),
 D(20,'Follow the travellers on foot. Swipe in the direction they descend the station stairs.','left'),
 X(25,'A night flyover interrupts the daytime auto stand. Remove it by flagging the cut.',4,46,10),
 R('Build the closing reel from the yellow train, blue stairs, auto junction and houseboat, in that order.',[1,20,25,26]),
 J(26,'Restore the last moving shot. Align the houseboats, palms and open water.',3));
