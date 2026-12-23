"use strict";
/* BrewOS v6.2 — tablet OS interface by Daksh Bisht.
   Embedded real OSM list renders instantly in the Cafes window; live
   refresh + geocoding go through same-origin validated proxies only.
   All OSM text is untrusted: rendered only via textContent. Photos are
   decorative cafe vibes only, never labelled as a specific cafe. */
const $=s=>document.querySelector(s);
const I18N={"en":{"skip":"Skip to cafe results","eyebrow":"★ Real cafes · Sunset Gradient","h1a":"Find your next","h1b":"favourite cafe","heroP":"Real cafes from OpenStreetMap around any area — sorted by distance, with directions in one tap. No fake ratings, no made-up places.","doodle":"start with Kharghar, or search your own area ↓","areaLbl":"Search an area","areaPh":"e.g. Kharghar, Bandra, Koregaon Park","search":"Search","nearMe":"Use my location","radius":"Search radius","install":"Install app","mapNote":"Map © OpenStreetMap contributors. Pin shows your search centre — tap Directions on any cafe for the exact route.","results":"Cafes near you","filterLbl":"Filter these results","filterPh":"Type a cafe name…","chipAll":"All","chipFav":"♥ Favourites","chipOutdoor":"Outdoor seating","chipTakeaway":"Takeaway","honestT":"Honest data note ♡","honestP":"Cafes, hours and details come from OpenStreetMap (saved list plus live refresh), so coverage varies by area and some details may be missing or outdated. Favourites, recently viewed and language are saved on this device only — nothing is uploaded, and no account is needed.","installNote":"Tip: use your browser's “Add to Home Screen” to keep BrewOS like an app.","madeBy":"Made with love in Kharghar by","dataBy":"Cafe data © OpenStreetMap contributors","directions":"Directions","share":"Share / Copy","fav":"Favourite","details":"Details","away":"away","unnamed":"Unnamed cafe","hours":"Opening hours (as listed on OpenStreetMap)","address":"Address","noAddress":"Address not listed on OpenStreetMap — the Directions pin is exact.","phone":"Phone","website":"Website","cuisine":"Cuisine","loading":"Finding real cafes near","found":"cafes found near","within":"within","none":"No cafes found here yet","noneP":"OpenStreetMap has no cafes listed in this radius. Try a bigger radius or a nearby area name — coverage varies by place.","bigger":"Try 10 km","error":"Could not load cafes right now","errorP":"The map data service did not answer. Check your connection and try again in a moment.","retry":"Try again","noMatch":"Nothing matches that filter","noMatchP":"Clear the filter text or pick “All” to see every cafe again.","favEmpty":"No favourites in this list yet","favEmptyP":"Tap the ♥ on any cafe to save it here. Favourites stay on this device only.","saved":"Saved to favourites ♥","removed":"Removed from favourites","copied":"Copied — paste it anywhere ✓","shareFail":"Could not share or copy here.","locating":"Getting your location…","myLoc":"My location","locFail":"Location not available. Search an area name instead.","areaFail":"That area was not found. Try adding the city, like “Kharghar, Navi Mumbai”.","typeArea":"Type an area name first.","slowDown":"One second — searching too fast.","cachedFrom":"saved list from","wifi":"Wi-Fi","outdoor":"Outdoor seating","takeaway":"Takeaway","veg":"Vegetarian options","wheelchair":"Wheelchair accessible","savedList":"Real cafe list saved 23 Dec 2026","refreshing":"refreshing live…","liveNow":"live list just updated","savedOnly":"live refresh did not answer — showing the saved real list (23 Dec 2026)","mapOsm":"OpenStreetMap","mapGoogle":"Google Maps","googleMapNote":"Google Maps view — cafes near your search centre. Tap Directions on any cafe for the exact route.","gmapsSearch":"Search cafes on Google Maps","savedNote":"Navi Mumbai cafes are also saved inside the page (real OpenStreetMap list, 23 Dec 2026), so cafes show instantly even if the live service is down; the list refreshes live in the background when it can.","dark":"Dark","light":"Light","switchDark":"Switch to Dark","switchLight":"Switch to Light","quickAreas":"Quick areas:","surprise":"Surprise me","copyFavs":"Copy favourites","statShown":"cafes shown","statNearest":"nearest cafe","statFavs":"favourites saved","cafeDay":"Cafe of the day","viewCafe":"View cafe","surpriseT":"Can't decide?","surpriseP":"Let BrewOS pick a random cafe from your current list.","sortLbl":"Sort by","sortNear":"Nearest first","sortAz":"Name A–Z","sortOpen":"Open now first","viewLbl":"View","viewGrid":"Grid","viewList":"List","chipOpen":"Open now","chipWheel":"Wheelchair accessible","chipPhone":"Has phone","recentT":"Recently viewed","deviceOnly":"Saved on this device only — nothing is uploaded.","openNote":"“Open now” is worked out only from simple listed hours; if hours are missing or unclear, the cafe says so instead of guessing.","dirWalk":"Walking directions","dirDrive":"Driving directions","copyAddr":"Copy address","walkApprox":"min walk approx","openNow":"Open now","closedNow":"Closed now","hoursUnknown":"Hours not listed","favCopied":"Favourites list copied ✓","noFavsCopy":"No favourites yet — tap ♥ on a cafe first.","addrCopied":"Address copied ✓","noAddrCopy":"No address listed to copy.","surprisePick":"Surprise pick for you 🎲","cafeDayPick":"Today's pick from the saved real list.","navHome":"Home","navSurprise":"Surprise","navFavs":"Favourites","navMap":"Map","top5T":"Top 5 nearest","vibeCaption":"cafe vibes ♡ decorative photo","mapT":"Map + nearest five","appCafes":"Cafes","appAreas":"Areas","appSettings":"Settings","slotHint":"Spin the slot and let fate pick your cafe 🎰","spin":"Spin","osHome":"Home screen","searchWidget":"Search an area…","favAppP":"Your saved cafes live here, on this device only."},"hi":{"skip":"कैफ़े परिणामों पर जाएँ","eyebrow":"★ असली कैफ़े · Sunset Gradient","h1a":"अपना अगला","h1b":"पसंदीदा कैफ़े खोजें","heroP":"किसी भी इलाके के आसपास OpenStreetMap से असली कैफ़े — दूरी के क्रम में, एक टैप में दिशा-निर्देश। कोई फेक रेटिंग नहीं, कोई बनावटी जगह नहीं।","doodle":"खारघर से शुरू करें, या अपना इलाका खोजें ↓","areaLbl":"इलाका खोजें","areaPh":"जैसे खारघर, बांद्रा, कोरेगाँव पार्क","search":"खोजें","nearMe":"मेरी लोकेशन इस्तेमाल करें","radius":"खोज का दायरा","install":"ऐप इंस्टॉल करें","mapNote":"मैप © OpenStreetMap योगदानकर्ता। पिन आपका खोज केंद्र दिखाता है — सही रास्ते के लिए किसी कैफ़े पर Directions दबाएँ।","results":"आपके पास के कैफ़े","filterLbl":"इन परिणामों को छाँटें","filterPh":"कैफ़े का नाम लिखें…","chipAll":"सभी","chipFav":"♥ पसंदीदा","chipOutdoor":"बाहर बैठने की जगह","chipTakeaway":"टेकअवे","honestT":"ईमानदार डेटा नोट ♡","honestP":"कैफ़े, समय और जानकारी OpenStreetMap से लाइव आती है, इसलिए हर इलाके में कवरेज अलग है और कुछ जानकारी गायब या पुरानी हो सकती है। पसंदीदा और भाषा सिर्फ़ इस डिवाइस पर सेव होती है — कुछ भी अपलोड नहीं होता, अकाउंट भी नहीं चाहिए।","installNote":"टिप: ब्राउज़र के “Add to Home Screen” से BrewOS को ऐप जैसा रखें।","madeBy":"खारघर में प्यार से बनाया —","dataBy":"कैफ़े डेटा © OpenStreetMap योगदानकर्ता","directions":"Directions","share":"शेयर / कॉपी","fav":"पसंदीदा","details":"विवरण","away":"दूर","unnamed":"बिना नाम का कैफ़े","hours":"खुलने का समय (OpenStreetMap के अनुसार)","address":"पता","noAddress":"OpenStreetMap पर पता नहीं है — Directions पिन बिल्कुल सही है।","phone":"फ़ोन","website":"वेबसाइट","cuisine":"खाना-पीना","loading":"असली कैफ़े खोज रहे हैं —","found":"कैफ़े मिले —","within":"दायरे में","none":"यहाँ अभी कोई कैफ़े नहीं मिला","noneP":"इस दायरे में OpenStreetMap पर कोई कैफ़े दर्ज नहीं है। बड़ा दायरा या पास के इलाके का नाम आज़माएँ — कवरेज जगह के हिसाब से बदलता है।","bigger":"10 km आज़माएँ","error":"अभी कैफ़े लोड नहीं हो सके","errorP":"मैप डेटा सेवा ने जवाब नहीं दिया। कनेक्शन जाँचकर थोड़ी देर में फिर कोशिश करें।","retry":"फिर कोशिश करें","noMatch":"इस फ़िल्टर से कुछ नहीं मिला","noMatchP":"फ़िल्टर हटाएँ या “सभी” चुनें ताकि हर कैफ़े फिर दिखे।","favEmpty":"इस सूची में अभी कोई पसंदीदा नहीं","favEmptyP":"किसी कैफ़े पर ♥ दबाकर यहाँ सेव करें। पसंदीदा सिर्फ़ इस डिवाइस पर रहते हैं।","saved":"पसंदीदा में सेव हो गया ♥","removed":"पसंदीदा से हटाया गया","copied":"कॉपी हो गया — कहीं भी पेस्ट करें ✓","shareFail":"यहाँ शेयर या कॉपी नहीं हो सका।","locating":"आपकी लोकेशन ले रहे हैं…","myLoc":"मेरी लोकेशन","locFail":"लोकेशन नहीं मिली। इलाके का नाम खोजकर देखें।","areaFail":"वह इलाका नहीं मिला। शहर जोड़कर देखें, जैसे “Kharghar, Navi Mumbai”।","typeArea":"पहले इलाके का नाम लिखें।","slowDown":"एक सेकंड — खोज बहुत तेज़ हो रही है।","cachedFrom":"सेव की गई सूची —","wifi":"Wi-Fi","outdoor":"बाहर बैठने की जगह","takeaway":"टेकअवे","veg":"शाकाहारी विकल्प","wheelchair":"व्हीलचेयर सुविधा","savedList":"असली कैफ़े सूची सेव — 23 Dec 2026","refreshing":"लाइव रिफ़्रेश हो रहा है…","liveNow":"लाइव सूची अभी अपडेट हुई","savedOnly":"लाइव रिफ़्रेश का जवाब नहीं मिला — सेव की गई असली सूची दिखा रहे हैं (23 Dec 2026)","mapOsm":"OpenStreetMap","mapGoogle":"Google Maps","googleMapNote":"Google Maps दृश्य — आपके खोज केंद्र के पास के कैफ़े। सही रास्ते के लिए किसी कैफ़े पर Directions दबाएँ।","gmapsSearch":"Google Maps पर कैफ़े खोजें","savedNote":"नवी मुंबई के कैफ़े पेज के अंदर भी सेव हैं (असली OpenStreetMap सूची, 23 Dec 2026), इसलिए लाइव सेवा बंद हो तब भी कैफ़े तुरंत दिखते हैं; हो सके तो सूची पीछे लाइव रिफ़्रेश होती है।","dark":"डार्क","light":"लाइट","switchDark":"डार्क थीम चालू करें","switchLight":"लाइट थीम चालू करें","quickAreas":"झटपट इलाके:","surprise":"सरप्राइज़ दो","copyFavs":"पसंदीदा कॉपी करें","statShown":"कैफ़े दिख रहे हैं","statNearest":"सबसे पास का कैफ़े","statFavs":"पसंदीदा सेव","cafeDay":"आज का कैफ़े","viewCafe":"कैफ़े देखें","surpriseT":"तय नहीं हो रहा?","surpriseP":"BrewOS आपकी सूची से कोई एक कैफ़े चुन दे।","sortLbl":"क्रम","sortNear":"सबसे पास पहले","sortAz":"नाम A–Z","sortOpen":"अभी खुले पहले","viewLbl":"दृश्य","viewGrid":"ग्रिड","viewList":"सूची","chipOpen":"अभी खुले","chipWheel":"व्हीलचेयर सुविधा","chipPhone":"फ़ोन उपलब्ध","recentT":"हाल में देखे गए","deviceOnly":"सिर्फ़ इस डिवाइस पर सेव — कुछ अपलोड नहीं होता।","openNote":"“अभी खुले” सिर्फ़ सरल दर्ज समय से निकाला जाता है; समय गायब या अस्पष्ट हो तो कैफ़े वही कहता है, अंदाज़ा नहीं लगाता।","dirWalk":"पैदल दिशा","dirDrive":"गाड़ी से दिशा","copyAddr":"पता कॉपी करें","walkApprox":"मिनट पैदल लगभग","openNow":"अभी खुला","closedNow":"अभी बंद","hoursUnknown":"समय दर्ज नहीं","favCopied":"पसंदीदा सूची कॉपी हो गई ✓","noFavsCopy":"अभी कोई पसंदीदा नहीं — पहले किसी कैफ़े पर ♥ दबाएँ।","addrCopied":"पता कॉपी हो गया ✓","noAddrCopy":"कॉपी करने के लिए पता दर्ज नहीं है।","surprisePick":"आपके लिए सरप्राइज़ 🎲","cafeDayPick":"सेव की गई असली सूची से आज की पसंद।","navHome":"होम","navSurprise":"सरप्राइज़","navFavs":"पसंदीदा","navMap":"मैप","top5T":"सबसे पास के 5","vibeCaption":"कैफ़े वाइब ♡ सजावटी फोटो","mapT":"मैप + सबसे पास के पाँच","appCafes":"कैफ़े","appAreas":"इलाके","appSettings":"सेटिंग्स","slotHint":"स्लॉट घुमाओ और किस्मत को कैफ़े चुनने दो 🎰","spin":"घुमाओ","osHome":"होम स्क्रीन","searchWidget":"इलाका खोजें…","favAppP":"आपके सेव कैफ़े यहाँ रहते हैं, सिर्फ़ इस डिवाइस पर।"},"hing":{"skip":"Cafe results par jao","eyebrow":"★ Real cafes · Sunset Gradient","h1a":"Apna next","h1b":"favourite cafe dhundo","heroP":"Kisi bhi area ke aas-paas OpenStreetMap se real cafes — distance ke order me, ek tap me directions. No fake ratings, no banawati jagah.","doodle":"Kharghar se start karo, ya apna area search karo ↓","areaLbl":"Area search karo","areaPh":"jaise Kharghar, Bandra, Koregaon Park","search":"Search","nearMe":"Meri location use karo","radius":"Search radius","install":"App install karo","mapNote":"Map © OpenStreetMap contributors. Pin tumhara search centre dikhata hai — exact route ke liye kisi cafe par Directions dabao.","results":"Tumhare paas ke cafes","filterLbl":"In results ko filter karo","filterPh":"Cafe ka naam type karo…","chipAll":"Sab","chipFav":"♥ Favourites","chipOutdoor":"Outdoor seating","chipTakeaway":"Takeaway","honestT":"Honest data note ♡","honestP":"Cafes, hours aur details OpenStreetMap se live aate hain, isliye har area me coverage alag hai aur kuch details missing ya purane ho sakte hain. Favourites aur language sirf is device par save hote hain — kuch upload nahi hota, account bhi nahi chahiye.","installNote":"Tip: browser ke “Add to Home Screen” se BrewOS ko app jaisa rakho.","madeBy":"Kharghar me pyaar se banaya —","dataBy":"Cafe data © OpenStreetMap contributors","directions":"Directions","share":"Share / Copy","fav":"Favourite","details":"Details","away":"door","unnamed":"Bina naam ka cafe","hours":"Opening hours (OpenStreetMap ke hisaab se)","address":"Address","noAddress":"OpenStreetMap par address nahi hai — Directions pin bilkul exact hai.","phone":"Phone","website":"Website","cuisine":"Cuisine","loading":"Real cafes dhund rahe hain —","found":"cafes mile —","within":"radius me","none":"Yahan abhi koi cafe nahi mila","noneP":"Is radius me OpenStreetMap par koi cafe listed nahi hai. Bada radius ya paas ke area ka naam try karo — coverage jagah ke hisaab se badalta hai.","bigger":"10 km try karo","error":"Abhi cafes load nahi ho sake","errorP":"Map data service ne jawab nahi diya. Connection check karke thodi der me phir try karo.","retry":"Phir try karo","noMatch":"Is filter se kuch nahi mila","noMatchP":"Filter clear karo ya “Sab” chuno taaki har cafe phir dikhe.","favEmpty":"Is list me abhi koi favourite nahi","favEmptyP":"Kisi cafe par ♥ dabakar yahan save karo. Favourites sirf is device par rehte hain.","saved":"Favourites me save ho gaya ♥","removed":"Favourites se hataya gaya","copied":"Copy ho gaya — kahin bhi paste karo ✓","shareFail":"Yahan share ya copy nahi ho saka.","locating":"Tumhari location le rahe hain…","myLoc":"Meri location","locFail":"Location nahi mili. Area ka naam search karke dekho.","areaFail":"Wo area nahi mila. City jodkar dekho, jaise “Kharghar, Navi Mumbai”.","typeArea":"Pehle area ka naam type karo.","slowDown":"Ek second — search bahut fast ho raha hai.","cachedFrom":"saved list —","wifi":"Wi-Fi","outdoor":"Outdoor seating","takeaway":"Takeaway","veg":"Vegetarian options","wheelchair":"Wheelchair accessible","savedList":"Real cafe list saved — 23 Dec 2026","refreshing":"live refresh ho raha hai…","liveNow":"live list abhi update hui","savedOnly":"live refresh ka jawab nahi mila — saved real list dikha rahe hain (23 Dec 2026)","mapOsm":"OpenStreetMap","mapGoogle":"Google Maps","googleMapNote":"Google Maps view — tumhare search centre ke paas ke cafes. Exact route ke liye kisi cafe par Directions dabao.","gmapsSearch":"Google Maps par cafes search karo","savedNote":"Navi Mumbai ke cafes page ke andar bhi saved hain (real OpenStreetMap list, 23 Dec 2026), isliye live service down ho tab bhi cafes turant dikhte hain; ho sake to list background me live refresh hoti hai.","dark":"Dark","light":"Light","switchDark":"Dark theme lagao","switchLight":"Light theme lagao","quickAreas":"Quick areas:","surprise":"Surprise me","copyFavs":"Favourites copy karo","statShown":"cafes dikh rahe hain","statNearest":"sabse paas ka cafe","statFavs":"favourites saved","cafeDay":"Aaj ka cafe","viewCafe":"Cafe dekho","surpriseT":"Decide nahi ho raha?","surpriseP":"BrewOS tumhari list se ek random cafe pick kar dega.","sortLbl":"Sort by","sortNear":"Sabse paas pehle","sortAz":"Naam A–Z","sortOpen":"Abhi open pehle","viewLbl":"View","viewGrid":"Grid","viewList":"List","chipOpen":"Abhi open","chipWheel":"Wheelchair accessible","chipPhone":"Phone hai","recentT":"Recently viewed","deviceOnly":"Sirf is device par saved — kuch upload nahi hota.","openNote":"“Abhi open” sirf simple listed hours se nikala jata hai; hours missing ya unclear ho to cafe wahi bolta hai, guess nahi karta.","dirWalk":"Walking directions","dirDrive":"Driving directions","copyAddr":"Address copy karo","walkApprox":"min walk approx","openNow":"Abhi open","closedNow":"Abhi closed","hoursUnknown":"Hours listed nahi","favCopied":"Favourites list copy ho gayi ✓","noFavsCopy":"Abhi koi favourite nahi — pehle kisi cafe par ♥ dabao.","addrCopied":"Address copy ho gaya ✓","noAddrCopy":"Copy karne ke liye address listed nahi hai.","surprisePick":"Tumhare liye surprise pick 🎲","cafeDayPick":"Saved real list se aaj ki pick.","navHome":"Home","navSurprise":"Surprise","navFavs":"Favourites","navMap":"Map","top5T":"Top 5 sabse paas","vibeCaption":"cafe vibes ♡ decorative photo","mapT":"Map + top 5 nearest","appCafes":"Cafes","appAreas":"Areas","appSettings":"Settings","slotHint":"Slot ghumao, kismat cafe pick karegi 🎰","spin":"Spin karo","osHome":"Home screen","searchWidget":"Area search karo…","favAppP":"Tumhare saved cafes yahan rehte hain, sirf is device par."},"mr":{"skip":"कॅफे निकालांकडे जा","eyebrow":"★ खरे कॅफे · Sunset Gradient","h1a":"तुमचा पुढचा","h1b":"आवडता कॅफे शोधा","heroP":"कोणत्याही परिसराभोवती OpenStreetMap मधून खरे कॅफे — अंतरानुसार क्रमाने, एका टॅपमध्ये दिशा. खोटी रेटिंग नाही, बनावट जागा नाही.","doodle":"खारघरपासून सुरुवात करा, किंवा तुमचा परिसर शोधा ↓","areaLbl":"परिसर शोधा","areaPh":"उदा. खारघर, वांद्रे, कोरेगाव पार्क","search":"शोधा","nearMe":"माझे लोकेशन वापरा","radius":"शोधाची त्रिज्या","install":"अ‍ॅप इंस्टॉल करा","mapNote":"नकाशा © OpenStreetMap योगदानकर्ते. पिन तुमचे शोध केंद्र दाखवते — अचूक मार्गासाठी कोणत्याही कॅफेवर Directions दाबा.","results":"तुमच्या जवळचे कॅफे","filterLbl":"हे निकाल गाळा","filterPh":"कॅफेचे नाव लिहा…","chipAll":"सर्व","chipFav":"♥ आवडते","chipOutdoor":"बाहेर बसण्याची जागा","chipTakeaway":"टेकअवे","honestT":"प्रामाणिक डेटा टीप ♡","honestP":"कॅफे, वेळा आणि माहिती OpenStreetMap मधून लाइव्ह येते, त्यामुळे प्रत्येक परिसरात कव्हरेज वेगळे असते आणि काही माहिती गहाळ किंवा जुनी असू शकते. आवडते आणि भाषा फक्त या डिव्हाइसवर जतन होतात — काहीही अपलोड होत नाही, खातेही लागत नाही.","installNote":"टीप: ब्राउझरच्या “Add to Home Screen” ने BrewOS अ‍ॅपसारखे ठेवा.","madeBy":"खारघरमध्ये प्रेमाने बनवले —","dataBy":"कॅफे डेटा © OpenStreetMap योगदानकर्ते","directions":"Directions","share":"शेअर / कॉपी","fav":"आवडते","details":"तपशील","away":"दूर","unnamed":"नाव नसलेला कॅफे","hours":"उघडण्याची वेळ (OpenStreetMap नुसार)","address":"पत्ता","noAddress":"OpenStreetMap वर पत्ता नाही — Directions पिन अचूक आहे.","phone":"फोन","website":"वेबसाइट","cuisine":"खाद्यप्रकार","loading":"खरे कॅफे शोधत आहोत —","found":"कॅफे मिळाले —","within":"त्रिज्येत","none":"इथे अजून कॅफे मिळाला नाही","noneP":"या त्रिज्येत OpenStreetMap वर कॅफे नोंदवलेला नाही. मोठी त्रिज्या किंवा जवळच्या परिसराचे नाव वापरून पहा — कव्हरेज जागेनुसार बदलते.","bigger":"10 km वापरून पहा","error":"आत्ता कॅफे लोड झाले नाहीत","errorP":"नकाशा डेटा सेवने उत्तर दिले नाही. कनेक्शन तपासून थोड्या वेळाने पुन्हा प्रयत्न करा.","retry":"पुन्हा प्रयत्न करा","noMatch":"या गाळणीशी काही जुळत नाही","noMatchP":"गाळणी काढा किंवा “सर्व” निवडा म्हणजे प्रत्येक कॅफे पुन्हा दिसेल.","favEmpty":"या यादीत अजून आवडते नाहीत","favEmptyP":"कोणत्याही कॅफेवर ♥ दाबून इथे जतन करा. आवडते फक्त या डिव्हाइसवर राहतात.","saved":"आवडत्यांमध्ये जतन झाले ♥","removed":"आवडत्यांमधून काढले","copied":"कॉपी झाले — कुठेही पेस्ट करा ✓","shareFail":"इथे शेअर किंवा कॉपी झाले नाही.","locating":"तुमचे लोकेशन घेत आहोत…","myLoc":"माझे लोकेशन","locFail":"लोकेशन मिळाले नाही. परिसराचे नाव शोधून पहा.","areaFail":"तो परिसर सापडला नाही. शहर जोडून पहा, उदा. “Kharghar, Navi Mumbai”.","typeArea":"आधी परिसराचे नाव लिहा.","slowDown":"एक सेकंद — शोध खूप जलद होत आहे.","cachedFrom":"जतन केलेली यादी —","wifi":"Wi-Fi","outdoor":"बाहेर बसण्याची जागा","takeaway":"टेकअवे","veg":"शाकाहारी पर्याय","wheelchair":"व्हीलचेअर सुविधा","savedList":"खरी कॅफे यादी जतन — 23 Dec 2026","refreshing":"लाइव्ह रिफ्रेश होत आहे…","liveNow":"लाइव्ह यादी आत्ताच अपडेट झाली","savedOnly":"लाइव्ह रिफ्रेशला उत्तर मिळाले नाही — जतन केलेली खरी यादी दाखवत आहोत (23 Dec 2026)","mapOsm":"OpenStreetMap","mapGoogle":"Google Maps","googleMapNote":"Google Maps दृश्य — तुमच्या शोध केंद्राजवळचे कॅफे. अचूक मार्गासाठी कोणत्याही कॅफेवर Directions दाबा.","gmapsSearch":"Google Maps वर कॅफे शोधा","savedNote":"नवी मुंबईचे कॅफे पेजमध्येही जतन आहेत (खरी OpenStreetMap यादी, 23 Dec 2026), त्यामुळे लाइव्ह सेवा बंद असली तरी कॅफे लगेच दिसतात; शक्य असल्यास यादी मागे लाइव्ह रिफ्रेश होते।","dark":"डार्क","light":"लाइट","switchDark":"डार्क थीम चालू करा","switchLight":"लाइट थीम चालू करा","quickAreas":"झटपट परिसर:","surprise":"सरप्राइझ द्या","copyFavs":"आवडते कॉपी करा","statShown":"कॅफे दिसत आहेत","statNearest":"सर्वात जवळचा कॅफे","statFavs":"आवडते जतन","cafeDay":"आजचा कॅफे","viewCafe":"कॅफे पहा","surpriseT":"ठरवता येत नाही?","surpriseP":"BrewOS तुमच्या यादीतून एक कॅफे निवडू द्या.","sortLbl":"क्रम","sortNear":"सर्वात जवळ आधी","sortAz":"नाव A–Z","sortOpen":"आत्ता उघडे आधी","viewLbl":"दृश्य","viewGrid":"ग्रिड","viewList":"यादी","chipOpen":"आत्ता उघडे","chipWheel":"व्हीलचेअर सुविधा","chipPhone":"फोन उपलब्ध","recentT":"अलीकडे पाहिलेले","deviceOnly":"फक्त या डिव्हाइसवर जतन — काहीही अपलोड होत नाही.","openNote":"“आत्ता उघडे” फक्त साध्या नोंदवलेल्या वेळेवरून काढले जाते; वेळ गहाळ किंवा अस्पष्ट असल्यास कॅफे तसेच सांगतो, अंदाज लावत नाही.","dirWalk":"चालत दिशा","dirDrive":"गाडीने दिशा","copyAddr":"पत्ता कॉपी करा","walkApprox":"मिनिटे चालत अंदाजे","openNow":"आत्ता उघडे","closedNow":"आत्ता बंद","hoursUnknown":"वेळ नोंदवलेली नाही","favCopied":"आवडत्यांची यादी कॉपी झाली ✓","noFavsCopy":"अजून आवडते नाहीत — आधी कोणत्याही कॅफेवर ♥ दाबा.","addrCopied":"पत्ता कॉपी झाला ✓","noAddrCopy":"कॉपी करण्यासाठी पत्ता नोंदवलेला नाही.","surprisePick":"तुमच्यासाठी सरप्राइझ 🎲","cafeDayPick":"जतन केलेल्या खऱ्या यादीतून आजची निवड.","navHome":"होम","navSurprise":"सरप्राइझ","navFavs":"आवडते","navMap":"नकाशा","top5T":"सर्वात जवळचे 5","vibeCaption":"कॅफे वाइब ♡ सजावटी फोटो","mapT":"नकाशा + सर्वात जवळचे पाच","appCafes":"कॅफे","appAreas":"परिसर","appSettings":"सेटिंग्ज","slotHint":"स्लॉट फिरवा आणि नशिबाला कॅफे निवडू द्या 🎰","spin":"फिरवा","osHome":"होम स्क्रीन","searchWidget":"परिसर शोधा…","favAppP":"तुमचे जतन केलेले कॅफे इथे राहतात, फक्त या डिव्हाइसवर।"}};
let lang=localStorage.getItem("cafeFinderLang")||"en";
if(!I18N[lang])lang="en";
const t=k=>(I18N[lang]&&I18N[lang][k])||I18N.en[k]||k;
let center={lat:19.033,lon:73.065,label:"Kharghar, Navi Mumbai"};
let radius=5000,cafes=[],filters=new Set(),filterText="",current=null,lastSearchAt=0,mapMode="osm",loadSeq=0,statusState=null;
let sortMode=localStorage.getItem("cafeFinderSort")||"near";
if(!["near","az","open"].includes(sortMode))sortMode="near";
let viewMode=localStorage.getItem("cafeFinderView")||"grid";
if(!["grid","list"].includes(viewMode))viewMode="grid";
let theme="light";
try{if(localStorage.getItem("brewOSThemeV8Migrated")!=="1"){theme="light";localStorage.setItem("brewOSThemeV8","sunset");localStorage.setItem("brewOSThemeV8Migrated","1")}else if(localStorage.getItem("brewOSThemeV8")==="night")theme="dark"}catch(e){theme="light"}
let favs={},recent=[];
try{favs=JSON.parse(localStorage.getItem("cafeFinderFavsV1")||"{}")||{}}catch(e){favs={}}
try{recent=JSON.parse(localStorage.getItem("cafeFinderRecentV1")||"[]")||[]}catch(e){recent=[]}
if(!Array.isArray(recent))recent=[];
const saveFavs=()=>{try{localStorage.setItem("cafeFinderFavsV1",JSON.stringify(favs))}catch(e){}};
const saveRecent=()=>{try{localStorage.setItem("cafeFinderRecentV1",JSON.stringify(recent.slice(0,6)))}catch(e){}};
const PRESETS={
 "Kharghar":{lat:19.033,lon:73.065,label:"Kharghar, Navi Mumbai"},
 "Belapur":{lat:19.018,lon:73.038,label:"CBD Belapur, Navi Mumbai"},
 "Nerul":{lat:19.033,lon:73.019,label:"Nerul, Navi Mumbai"},
 "Seawoods":{lat:19.022,lon:73.028,label:"Seawoods, Navi Mumbai"},
 "Kamothe":{lat:19.018,lon:73.093,label:"Kamothe, Navi Mumbai"},
 "Panvel":{lat:18.989,lon:73.117,label:"Panvel, Navi Mumbai"}
};
let toastTimer=null;
function toast(msg){const el=$("#toast");el.textContent=msg;el.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove("show"),2600)}
function applyTheme(){
 document.documentElement.dataset.theme=theme;
 const nextLabel=t(theme==="dark"?"switchLight":"switchDark");
 const cc=$("#ccDark");
 if(cc){cc.setAttribute("aria-pressed",String(theme==="dark"));const cl=$("#ccDarkLabel");if(cl)cl.textContent=nextLabel;const ci=cc.querySelector(".ccic");if(ci)ci.textContent=theme==="dark"?"☀️":"🌙"}
 const b2=$("#themeBtn2");
 if(b2){b2.textContent=(theme==="dark"?"☀️ ":"🌙 ")+nextLabel;b2.setAttribute("aria-pressed",String(theme==="dark"))}
 const meta=document.querySelector('meta[name="theme-color"]');
 if(meta)meta.setAttribute("content",theme==="dark"?"#2a1545":"#ff8a5c");
}
function applyLang(){
 document.documentElement.lang=lang==="hing"?"en":lang;
 document.querySelectorAll("[data-i18n]").forEach(el=>{el.textContent=t(el.dataset.i18n)});
 document.querySelectorAll("[data-i18n-ph]").forEach(el=>{el.placeholder=t(el.dataset.i18nPh)});
 document.querySelectorAll("[data-lang]").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.lang===lang)));
 const mn=$("#mapNoteText");if(mn)mn.textContent=t(mapMode==="google"?"googleMapNote":"mapNote");
 applyTheme();renderCafeDay();renderRecent();render();paintStatus();
}
document.querySelectorAll("[data-lang]").forEach(b=>b.addEventListener("click",()=>{
 lang=b.dataset.lang;try{localStorage.setItem("cafeFinderLang",lang)}catch(e){}applyLang();
}));
function toggleTheme(){
 theme=theme==="dark"?"light":"dark";
 try{localStorage.setItem("brewOSThemeV8",theme==="dark"?"night":"sunset");localStorage.setItem("brewOSThemeV8Migrated","1")}catch(e){}
 applyTheme();
}

const themeBtn2=$("#themeBtn2");if(themeBtn2)themeBtn2.addEventListener("click",toggleTheme);
function haversine(a,b,c,d){const R=6371000,p=Math.PI/180;const x=(c-a)*p,y=(d-b)*p;const h=Math.sin(x/2)**2+Math.cos(a*p)*Math.cos(c*p)*Math.sin(y/2)**2;return 2*R*Math.asin(Math.sqrt(h))}
function fmtDist(m){return m<1000?Math.round(m/10)*10+" m":(m/1000).toFixed(m<10000?1:0)+" km"}
function walkMins(m){return Math.max(1,Math.round(m/83.3))}
function clean(v,max){return typeof v==="string"?v.slice(0,max||160):""}
function addressOf(tags){
 const parts=[tags["addr:housenumber"],tags["addr:street"],tags["addr:suburb"],tags["addr:city"],tags["addr:postcode"]].filter(Boolean).map(v=>clean(v,80));
 return parts.join(", ");
}
/* Open-now: only simple, reliable OSM opening_hours formats.
   Returns true/false, or null when missing/unclear — never guessed. */
function openState(hours,now){
 if(!hours||typeof hours!=="string")return null;
 const h=hours.trim();
 if(h==="24/7")return true;
 now=now||new Date();
 const days=["Su","Mo","Tu","We","Th","Fr","Sa"];
 const today=days[now.getDay()];
 const mins=now.getHours()*60+now.getMinutes();
 let sawParseable=false;
 for(const rawSeg of h.split(";")){
  const seg=rawSeg.trim();
  if(!seg)continue;
  if(/^PH\b/i.test(seg))continue;
  const m=seg.match(/^(?:(Mo|Tu|We|Th|Fr|Sa|Su)(?:\s*[-,]\s*(Mo|Tu|We|Th|Fr|Sa|Su))*\s+)?(\d{1,2}):(\d{2})\s*-\s*(\d{1,2}):(\d{2})\+?$/);
  if(!m)continue;
  sawParseable=true;
  let dayOk=true;
  if(m[1]){
   const dayPart=seg.slice(0,seg.search(/\d/)).trim();
   if(dayPart.includes("-")){
    const [a,b]=dayPart.split("-").map(s=>s.trim());
    const ai=days.indexOf(a),bi=days.indexOf(b),ti=now.getDay();
    if(ai<0||bi<0)continue;
    dayOk=ai<=bi?(ti>=ai&&ti<=bi):(ti>=ai||ti<=bi);
   }else{
    dayOk=dayPart.split(",").map(s=>s.trim()).includes(today);
   }
  }
  if(!dayOk)continue;
  const start=(+m[3])*60+(+m[4]);let end=(+m[5])*60+(+m[6]);
  if(end===0)end=1440;
  if(end>start){if(mins>=start&&mins<end)return true}
  else{if(mins>=start||mins<end)return true}
 }
 return sawParseable?false:null;
}
function tagChips(tags){
 const out=[];
 if(tags.cuisine)out.push(clean(String(tags.cuisine).replace(/_/g," "),40));
 if(tags.internet_access==="wlan"||tags.internet_access==="yes")out.push(t("wifi"));
 if(tags.outdoor_seating==="yes")out.push(t("outdoor"));
 if(tags.takeaway==="yes"||tags.takeaway==="only")out.push(t("takeaway"));
 if(tags["diet:vegetarian"]==="yes")out.push(t("veg"));
 if(tags.wheelchair==="yes")out.push(t("wheelchair"));
 return out.slice(0,4);
}
function directionsUrl(c,mode){
 return "https://www.google.com/maps/dir/?api=1&destination="+encodeURIComponent(c.lat+","+c.lon)+(mode?"&travelmode="+mode:"");
}
function updateMap(){
 const frame=$("#mapFrame");
 let nextSrc;
 if(mapMode==="google"){
  frame.title="Google Maps";
  nextSrc="https://maps.google.com/maps?q="+encodeURIComponent("cafes near "+center.lat+","+center.lon)+"&output=embed";
 }else{
  frame.title="OpenStreetMap";
  /* Frame the centre at street level, widening gently with the search
     radius. A full diameter bbox made the embed look zoomed-out. */
  const viewRadius=Math.min(3000,Math.max(700,radius*0.45));
  const dLat=viewRadius/111320;
  const dLon=viewRadius/(111320*Math.max(0.2,Math.cos(center.lat*Math.PI/180)));
  const bbox=[center.lon-dLon,center.lat-dLat,center.lon+dLon,center.lat+dLat].map(n=>n.toFixed(5)).join(",");
  nextSrc="https://www.openstreetmap.org/export/embed.html?bbox="+encodeURIComponent(bbox)+"&layer=mapnik&marker="+encodeURIComponent(center.lat+","+center.lon);
 }
 if(frame.src!==nextSrc)frame.src=nextSrc;
 const mn=$("#mapNoteText");if(mn)mn.textContent=t(mapMode==="google"?"googleMapNote":"mapNote");
}
function gmapsSearchUrl(){return "https://www.google.com/maps/search/?api=1&query="+encodeURIComponent("cafes near "+center.lat+","+center.lon)}
function embeddedAll(){
 const data=window.CAFE_DATA;
 if(!data||!Array.isArray(data.cafes))return [];
 const out=[];
 for(const c of data.cafes){
  if(typeof c.lat!=="number"||typeof c.lon!=="number")continue;
  out.push({id:clean(c.id,40),name:clean(c.name,120),lat:c.lat,lon:c.lon,
   address:clean(c.address,200),hours:clean(c.hours,120),phone:clean(c.phone,30),
   website:clean(c.website,200),cuisine:clean(c.cuisine,60),
   tags:(c.tags&&typeof c.tags==="object")?c.tags:{},
   dist:haversine(center.lat,center.lon,c.lat,c.lon)});
 }
 return out;
}
function embeddedCafes(){
 const out=embeddedAll().filter(c=>c.dist<=radius);
 out.sort((a,b)=>a.dist-b.dist);
 return out;
}
function fetchWithTimeout(url,opts,ms){
 const ctrl=new AbortController();const timer=setTimeout(()=>ctrl.abort(),ms);
 return fetch(url,Object.assign({},opts,{signal:ctrl.signal})).finally(()=>clearTimeout(timer));
}
async function fetchCafes(){
 /* Same-origin validated proxy only — browser never talks to Overpass. */
 const res=await fetchWithTimeout("/api/cafes?lat="+center.lat+"&lon="+center.lon+"&radius="+radius,{headers:{"Accept":"application/json"}},18000);
 if(!res.ok)throw new Error("HTTP "+res.status);
 const data=await res.json();
 if(!data||!Array.isArray(data.elements))throw new Error("bad data");
 return data.elements;
}
function cacheKey(){return center.lat.toFixed(3)+","+center.lon.toFixed(3)+","+radius}
function saveCache(els){
 try{localStorage.setItem("cafeFinderCacheV1",JSON.stringify({key:cacheKey(),ts:Date.now(),elements:els}))}catch(e){}
}
function readCache(){
 try{
  const c=JSON.parse(localStorage.getItem("cafeFinderCacheV1")||"null");
  if(c&&c.key===cacheKey()&&Array.isArray(c.elements)&&c.elements.length)return c;
 }catch(e){}
 return null;
}
function toCafe(el){
 const tags=el.tags||{};
 const lat=typeof el.lat==="number"?el.lat:(el.center&&el.center.lat);
 const lon=typeof el.lon==="number"?el.lon:(el.center&&el.center.lon);
 if(typeof lat!=="number"||typeof lon!=="number")return null;
 const c={id:el.type+"/"+el.id,name:clean(tags.name||tags.brand||"",120),lat,lon,
  address:addressOf(tags),hours:clean(tags.opening_hours||"",120),
  phone:clean(tags.phone||tags["contact:phone"]||"",30),
  website:clean(tags.website||tags["contact:website"]||"",200),
  cuisine:clean((tags.cuisine||"").replace(/_/g," "),60),tags};
 c.dist=haversine(center.lat,center.lon,lat,lon);
 return c;
}
function setStatus(html){const s=$("#status");s.textContent="";if(html)s.appendChild(html)}
function statusText(main,strong){
 const frag=document.createDocumentFragment();
 frag.appendChild(document.createTextNode(main+" "));
 const b=document.createElement("strong");b.textContent=strong;frag.appendChild(b);
 return frag;
}
function setStatusState(type,extra){statusState={type,extra:extra||""};paintStatus();const sp=$("#refreshSpin");if(sp)sp.hidden=!(type==="saved-refreshing"||type==="loading")}
function paintStatus(){
 if(!statusState)return;
 const type=statusState.type;
 if(type==="loading")setStatus(statusText(t("loading"),center.label+"…"));
 else if(type==="saved-refreshing")setStatus(statusText(cafes.length+" "+t("found"),center.label+" · "+t("savedList")+" · "+t("refreshing")));
 else if(type==="live")setStatus(statusText(cafes.length+" "+t("found"),center.label+" · "+t("within")+" "+(radius/1000)+" km · "+t("liveNow")));
 else if(type==="saved")setStatus(statusText(cafes.length+" "+t("found"),center.label+" · "+t("savedOnly")));
 else if(type==="cached")setStatus(statusText(cafes.length+" "+t("found"),center.label+" · "+t("cachedFrom")+" "+statusState.extra));
 else if(type==="msg")setStatus(statusText(t(statusState.extra),""));
}
async function load(){
 const seq=++loadSeq;
 updateMap();
 /* Instant render from the embedded real list — no network needed.
    A working list is NEVER replaced by an error box. */
 const emb=embeddedCafes();
 if(emb.length){cafes=emb;render();setStatusState("saved-refreshing")}
 else{
  cafes=[];const list=$("#list");list.textContent="";$("#emptyBox").textContent="";
  for(let i=0;i<3;i++){const d=document.createElement("div");d.className="skel";d.setAttribute("aria-hidden","true");list.appendChild(d)}
  renderStats();
  setStatusState("loading");
 }
 try{
  const els=await fetchCafes();
  if(seq!==loadSeq)return;
  const seen=new Set();const live=[];
  for(const el of els){const c=toCafe(el);if(c&&c.dist<=radius+50&&!seen.has(c.id)){seen.add(c.id);live.push(c)}}
  live.sort((a,b)=>a.dist-b.dist);
  if(live.length&&!(emb.length>=10&&live.length<emb.length*0.5)){cafes=live;saveCache(els);render();setStatusState("live")}
  else if(emb.length){setStatusState("saved")} /* partial upstream list never replaces the fuller saved real list */
  else{cafes=[];render()}
 }catch(e){
  if(seq!==loadSeq)return;
  if(emb.length){setStatusState("saved");return}
  const cached=readCache();
  if(cached){
   const seen=new Set();cafes=[];
   for(const el of cached.elements){const c=toCafe(el);if(c&&!seen.has(c.id)){seen.add(c.id);cafes.push(c)}}
   cafes.sort((a,b)=>a.dist-b.dist);
   render();
   setStatusState("cached",new Date(cached.ts).toLocaleTimeString([],{hour:"numeric",minute:"2-digit"}));
   return;
  }
  cafes=[];$("#list").textContent="";renderStats();
  setStatusState("msg","error");
  showEmpty("⚠️",t("error"),t("errorP"),t("retry"),()=>load(),t("gmapsSearch"),gmapsSearchUrl());
 }
}
function showEmpty(icon,title,text,btnLabel,onBtn,linkLabel,linkHref){
 const box=$("#emptyBox");box.textContent="";
 const d=document.createElement("div");d.className="empty";
 const big=document.createElement("div");big.className="big";big.textContent=icon;d.appendChild(big);
 const h=document.createElement("h3");h.textContent=title;d.appendChild(h);
 const p=document.createElement("p");p.textContent=text;d.appendChild(p);
 if(btnLabel&&onBtn){const b=document.createElement("button");b.type="button";b.className="btn primary";b.textContent=btnLabel;b.addEventListener("click",onBtn);d.appendChild(b)}
 if(linkLabel&&linkHref){const a=document.createElement("a");a.className="btn";a.href=linkHref;a.target="_blank";a.rel="noopener";a.textContent="📍 "+linkLabel;a.style.marginLeft="10px";d.appendChild(a)}
 box.appendChild(d);
}
function passesFilters(c){
 for(const f of filters){
  if(f==="fav"&&!favs[c.id])return false;
  if(f==="wifi"&&!(c.tags.internet_access==="wlan"||c.tags.internet_access==="yes"))return false;
  if(f==="outdoor"&&c.tags.outdoor_seating!=="yes")return false;
  if(f==="takeaway"&&!(c.tags.takeaway==="yes"||c.tags.takeaway==="only"))return false;
  if(f==="wheelchair"&&c.tags.wheelchair!=="yes")return false;
  if(f==="phone"&&!c.phone)return false;
  if(f==="open"&&openState(c.hours)!==true)return false;
 }
 return true;
}
function visibleCafes(){
 let out=cafes.filter(passesFilters);
 if(filterText){const q=filterText.toLowerCase();out=out.filter(c=>(c.name+" "+c.address+" "+c.cuisine).toLowerCase().includes(q))}
 if(sortMode==="az")out.sort((a,b)=>(a.name||"").localeCompare(b.name||"")||a.dist-b.dist);
 else if(sortMode==="open")out.sort((a,b)=>{
  const rank=c=>{const s=openState(c.hours);return s===true?0:(s===false?2:1)};
  return rank(a)-rank(b)||a.dist-b.dist;
 });
 else out.sort((a,b)=>a.dist-b.dist);
 return out;
}
function renderStats(vis){
 const shown=vis?vis.length:cafes.length;
 const ss=$("#statShown");if(ss)ss.textContent=String(shown);
 const badge=$("#cafesBadge");if(badge)badge.textContent=String(shown);
 const nearest=cafes.length?Math.min.apply(null,cafes.map(c=>c.dist)):null;
 const sn=$("#statNearest");if(sn)sn.textContent=nearest===null?"–":fmtDist(nearest);
 const fc=Object.keys(favs).length;
 const sf=$("#statFavs");if(sf)sf.textContent=String(fc);
 $("#favCount").textContent=String(fc);
 const nf=$("#navFavCount");if(nf)nf.textContent=String(fc);
}
function renderSuggestions(){
 const dl=$("#cafeSuggestions");if(!dl)return;dl.textContent="";
 const names=[...new Set(cafes.map(c=>c.name).filter(Boolean))].sort().slice(0,60);
 for(const n of names){const o=document.createElement("option");o.value=n;dl.appendChild(o)}
}
function favButton(c){
 const b=document.createElement("button");b.type="button";b.className="fav";
 const on=Boolean(favs[c.id]);
 b.textContent=on?"♥":"♡";b.setAttribute("aria-pressed",String(on));
 b.setAttribute("aria-label",(c.name||t("unnamed"))+" — "+t("fav"));
 b.addEventListener("click",()=>{
  if(!favs[c.id])heartBurst(b);
  toggleFav(c);
 });
 return b;
}
function snapshot(c){return{id:c.id,name:c.name,lat:c.lat,lon:c.lon,address:c.address,hours:c.hours,phone:c.phone,website:c.website,cuisine:c.cuisine,tags:c.tags||{}}}
function toggleFav(c){
 if(favs[c.id]){delete favs[c.id];toast(t("removed"))}
 else{favs[c.id]=snapshot(c);toast(t("saved"))}
 saveFavs();render();syncDetailFav();
}
function openBadge(c){
 const s=openState(c.hours);
 const b=document.createElement("span");
 b.className="openbadge "+(s===true?"yes":(s===false?"no":"unk"));
 b.textContent=s===true?"🟢 "+t("openNow"):(s===false?"🔴 "+t("closedNow"):"🕐 "+t("hoursUnknown"));
 return b;
}
function hueClass(c){
 let h=0;const s=c.id||c.name||"";
 for(let i=0;i<s.length;i++)h=(h*31+s.charCodeAt(i))%997;
 return "h"+(h%6);
}
function heartBurst(btn){
 try{
  if(window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches)return;
  const r=btn.getBoundingClientRect();
  for(let i=0;i<8;i++){
   const s=document.createElement("span");s.className="burst";s.textContent="♥";
   s.style.left=(r.left+r.width/2)+"px";s.style.top=(r.top+r.height/2)+"px";
   const ang=(Math.PI*2*i)/8+Math.random()*0.5,dist=34+Math.random()*26;
   s.style.setProperty("--bx",Math.cos(ang)*dist+"px");
   s.style.setProperty("--by",Math.sin(ang)*dist-14+"px");
   document.body.appendChild(s);
   setTimeout(()=>s.remove(),720);
  }
 }catch(e){}
}
let revealObs=null;
function observeReveal(el){
 if(!("IntersectionObserver" in window)){el.classList.add("in");return}
 if(!revealObs)revealObs=new IntersectionObserver(entries=>{
  for(const en of entries)if(en.isIntersecting){en.target.classList.add("in");revealObs.unobserve(en.target)}
 },{threshold:0.08,rootMargin:"0px 0px -4% 0px"});
 revealObs.observe(el);setTimeout(()=>el.classList.add("in"),900);
}
function renderTop5(){
 const box=$("#top5List");if(!box)return;
 box.textContent="";
 const top=[...cafes].sort((a,b)=>a.dist-b.dist).slice(0,5);
 if(!top.length){const p=document.createElement("p");p.className="meta";p.textContent=t("none");box.appendChild(p);return}
 top.forEach((c,i)=>{
  const b=document.createElement("button");b.type="button";b.className="top5row";
  const rank=document.createElement("span");rank.className="rank";rank.textContent=String(i+1);b.appendChild(rank);
  const nm=document.createElement("span");nm.className="top5name";nm.textContent=c.name||t("unnamed");b.appendChild(nm);
  const d=document.createElement("span");d.className="dist";d.textContent=fmtDist(c.dist);b.appendChild(d);
  b.addEventListener("click",()=>openDetail(c));
  box.appendChild(b);
 });
}
function renderFavs(){
 const box=$("#favList");if(!box)return;
 box.textContent="";
 const list=Object.values(favs);
 if(!list.length){const p=document.createElement("p");p.className="meta";p.textContent=t("favEmptyP");box.appendChild(p);return}
 for(const r of list){
  const c=Object.assign({},r,{tags:r.tags||{},dist:haversine(center.lat,center.lon,r.lat,r.lon)});
  const b=document.createElement("button");b.type="button";b.className="top5row";
  const heart=document.createElement("span");heart.className="rank";heart.textContent="♥";b.appendChild(heart);
  const nm=document.createElement("span");nm.className="top5name";nm.textContent=c.name||t("unnamed");b.appendChild(nm);
  const d=document.createElement("span");d.className="dist";d.textContent=fmtDist(c.dist);b.appendChild(d);
  b.addEventListener("click",()=>openDetail(c));
  box.appendChild(b);
 }
}
function render(){
 const list=$("#list");if(!list)return;list.textContent="";$("#emptyBox").textContent="";
 list.className="grid"+(viewMode==="list"?" listview":"");
 document.querySelectorAll("[data-view]").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.view===viewMode)));
 const vis=visibleCafes();
 renderStats(vis);renderSuggestions();renderTop5();renderFavs();
 list.style.opacity="0.35";requestAnimationFrame(()=>{list.style.opacity="1"});
 if(!vis.length){
  if(filters.has("fav")&&filters.size===1&&!filterText)showEmpty("♥",t("favEmpty"),t("favEmptyP"),null,null);
  else if(filterText||filters.size)showEmpty("🔎",t("noMatch"),t("noMatchP"),null,null);
  else if(cafes.length===0)showEmpty("☕",t("none"),t("noneP"),radius<10000?t("bigger"):null,radius<10000?()=>setRadius(10000):null,t("gmapsSearch"),gmapsSearchUrl());
  return;
 }
 vis.forEach((c,i)=>{
  const card=document.createElement("article");
  card.className="card"+(viewMode==="grid"&&i===0?" featured":(viewMode==="grid"&&(i%7===3||i%7===4)?" wide":""));
  card.style.transitionDelay=Math.min(i*40,400)+"ms";
  const head=document.createElement("div");head.className="cardhead "+hueClass(c);
  const ini=document.createElement("span");ini.className="initial";ini.textContent=(c.name||"?").trim().charAt(0).toUpperCase()||"?";head.appendChild(ini);
  const cup=document.createElement("span");cup.className="cupicon";cup.textContent="🍵";cup.setAttribute("aria-hidden","true");head.appendChild(cup);
  card.appendChild(head);
  const body=document.createElement("div");body.className="cardbody";
  const h=document.createElement("h3");h.textContent=c.name||t("unnamed");body.appendChild(h);
  const drow=document.createElement("div");drow.className="distrow";
  const dist=document.createElement("span");dist.className="dist";dist.textContent="📍 "+fmtDist(c.dist)+" "+t("away");drow.appendChild(dist);
  const walk=document.createElement("span");walk.className="walk";walk.textContent="🚶 ~"+walkMins(c.dist)+" "+t("walkApprox");drow.appendChild(walk);
  drow.appendChild(openBadge(c));
  body.appendChild(drow);
  if(c.address){const p=document.createElement("p");p.className="meta";p.textContent="🏠 "+c.address;body.appendChild(p)}
  if(c.hours){const p=document.createElement("p");p.className="meta";const b=document.createElement("b");b.textContent="🕐 ";p.appendChild(b);p.appendChild(document.createTextNode(c.hours));body.appendChild(p)}
  const chips=tagChips(c.tags);
  if(chips.length){const row=document.createElement("div");row.className="tags";for(const x of chips){const s=document.createElement("span");s.className="tag";s.textContent=x;row.appendChild(s)}body.appendChild(row)}
  const actions=document.createElement("div");actions.className="actions";
  const dir=document.createElement("a");dir.className="btn primary";dir.href=directionsUrl(c,"walking");dir.target="_blank";dir.rel="noopener";dir.textContent="🧭 "+t("directions");actions.appendChild(dir);
  const det=document.createElement("button");det.type="button";det.className="btn";det.textContent=t("details");det.addEventListener("click",()=>openDetail(c));actions.appendChild(det);
  body.appendChild(actions);
  card.appendChild(body);
  card.appendChild(favButton(c));
  list.appendChild(card);
  observeReveal(card);
 });
}
function detailRow(label,value,isLink,href){
 const row=document.createElement("div");row.className="row";
 const b=document.createElement("b");b.textContent=label;row.appendChild(b);
 if(isLink&&href){const a=document.createElement("a");a.href=href;a.textContent=value;a.target="_blank";a.rel="noopener";row.appendChild(a)}
 else row.appendChild(document.createTextNode(value));
 return row;
}
function safeWeb(u){try{const x=new URL(u);return(x.protocol==="https:"||x.protocol==="http:")?x.href:null}catch(e){return null}}
function safePhone(p){
 const digits=String(p||"").replace(/[^+0-9]/g,"");
 return /^\+?\d{6,15}$/.test(digits)?digits:null;
}
function pushRecent(c){
 recent=recent.filter(r=>r.id!==c.id);
 recent.unshift(snapshot(c));
 recent=recent.slice(0,6);
 saveRecent();renderRecent();
}
function renderRecent(){
 const box=$("#recentBox"),list=$("#recentList");
 if(!box||!list)return;
 list.textContent="";
 const emptyEl=$("#recentEmpty");
 if(!recent.length){box.hidden=true;if(emptyEl)emptyEl.hidden=false;return}
 box.hidden=false;if(emptyEl)emptyEl.hidden=true;
 for(const r of recent){
  const b=document.createElement("button");b.type="button";b.className="chip";
  b.textContent="☕ "+(r.name||t("unnamed"));
  b.addEventListener("click",()=>{
   const c=Object.assign({},r,{tags:r.tags||{},dist:haversine(center.lat,center.lon,r.lat,r.lon)});
   openDetail(c);
  });
  list.appendChild(b);
 }
}
function openDetail(c){
 current=c;
 pushRecent(c);
 $("#dName").textContent=c.name||t("unnamed");
 $("#dDist").textContent="📍 "+fmtDist(c.dist)+" "+t("away")+" · "+center.label;
 $("#dWalk").textContent="🚶 ~"+walkMins(c.dist)+" "+t("walkApprox");
 const ob=$("#dOpen");const s=openState(c.hours);
 ob.className="openbadge "+(s===true?"yes":(s===false?"no":"unk"));
 ob.textContent=s===true?"🟢 "+t("openNow"):(s===false?"🔴 "+t("closedNow"):"🕐 "+t("hoursUnknown"));
 const body=$("#dBody");body.textContent="";
 body.appendChild(detailRow(t("address"),c.address||t("noAddress")));
 if(c.hours)body.appendChild(detailRow(t("hours"),c.hours));
 if(c.cuisine)body.appendChild(detailRow(t("cuisine"),c.cuisine));
 const chips=tagChips(c.tags||{});
 if(chips.length){const row=document.createElement("div");row.className="tags";for(const x of chips){const sp=document.createElement("span");sp.className="tag";sp.textContent=x;row.appendChild(sp)}body.appendChild(row)}
 const ph=safePhone(c.phone);
 if(ph)body.appendChild(detailRow(t("phone"),c.phone,true,"tel:"+ph));
 const web=safeWeb(c.website);
 if(web)body.appendChild(detailRow(t("website"),web.replace(/^https?:\/\//,""),true,web));
 $("#dWalkDir").href=directionsUrl(c,"walking");
 $("#dDriveDir").href=directionsUrl(c,"driving");
 syncDetailFav();
 const dlg=$("#detailDialog");
 if(typeof dlg.showModal==="function"&&!dlg.open)dlg.showModal();else dlg.setAttribute("open","");
}
function syncDetailFav(){
 if(!current)return;
 const on=Boolean(favs[current.id]);
 $("#dFav").setAttribute("aria-pressed",String(on));
 $("#dFav").textContent=(on?"♥ ":"♡ ")+t("fav");
}
$("#dClose").addEventListener("click",()=>$("#detailDialog").close());
$("#detailDialog").addEventListener("click",e=>{if(e.target.id==="detailDialog")e.target.close()});
$("#dFav").addEventListener("click",()=>{if(current)toggleFav(current)});
async function copyText(text,okMsg){
 try{await navigator.clipboard.writeText(text);toast(okMsg);return true}
 catch(e){toast(t("shareFail"));return false}
}
$("#dCopyAddr").addEventListener("click",()=>{
 if(!current)return;
 if(!current.address){toast(t("noAddrCopy"));return}
 copyText((current.name||t("unnamed"))+" — "+current.address,t("addrCopied"));
});
$("#dShare").addEventListener("click",async()=>{
 if(!current)return;
 const text=(current.name||t("unnamed"))+" — "+fmtDist(current.dist)+" "+t("away")+(current.address?" · "+current.address:"");
 const url=directionsUrl(current,"walking");
 try{
  if(navigator.share){await navigator.share({title:current.name||"BrewOS",text,url});return}
  throw new Error("no share");
 }catch(e){
  if(e&&e.name==="AbortError")return;
  copyText(text+"\n"+url,t("copied"));
 }
});
$("#copyFavsBtn").addEventListener("click",()=>{
 const list=Object.values(favs);
 if(!list.length){toast(t("noFavsCopy"));return}
 const lines=list.map((c,i)=>(i+1)+". "+(c.name||t("unnamed"))+(c.address?" — "+c.address:"")+"\n"+directionsUrl(c,"walking"));
 copyText("♥ BrewOS favourites\n"+lines.join("\n"),t("favCopied"));
});
function surprise(){
 const vis=visibleCafes();
 const pool=vis.length?vis:cafes;
 if(!pool.length){toast(t("none"));return}
 const pick=pool[Math.floor(Math.random()*pool.length)];
 toast(t("surprisePick"));
 openDetail(pick);
}
let slotTimer=null;
function slotSpin(){
 const vis=visibleCafes();const pool=vis.length?vis:cafes;
 const slot=$("#slotName");
 if(!pool.length){toast(t("none"));return}
 const pick=pool[Math.floor(Math.random()*pool.length)];
 if(!slot){openDetail(pick);return}
 clearInterval(slotTimer);
 let n=0;
 slot.classList.add("spinning");
 slotTimer=setInterval(()=>{
  slot.textContent="🎰 "+(pool[Math.floor(Math.random()*pool.length)].name||t("unnamed"));
  if(++n>=14){
   clearInterval(slotTimer);slot.classList.remove("spinning");
   slot.textContent="✨ "+(pick.name||t("unnamed"))+" ✨";
   toast(t("surprisePick"));
   setTimeout(()=>openDetail(pick),450);
  }
 },75);
}
$("#surpriseBtn").addEventListener("click",slotSpin);
function goFavs(){openApp("favs")}
const navFav=$("#navFavBtn");if(navFav)navFav.addEventListener("click",goFavs);
function cafeOfDay(){
 const all=embeddedAll();
 if(!all.length)return null;
 const d=new Date();
 const key=d.getFullYear()+"-"+(d.getMonth()+1)+"-"+d.getDate();
 let h=0;for(let i=0;i<key.length;i++)h=(h*31+key.charCodeAt(i))%1000003;
 return all[h%all.length];
}
function renderCafeDay(){
 const c=cafeOfDay();
 const el=$("#cafeDayText");if(!el)return;
 el.textContent=c?((c.name||t("unnamed"))+" · 📍 "+fmtDist(c.dist)+" "+t("away")+" — "+t("cafeDayPick")):"…";
}
$("#cafeDayBtn").addEventListener("click",()=>{
 const c=cafeOfDay();if(c)openDetail(c);
});
function setRadius(r){
 radius=r;
 document.querySelectorAll("[data-radius]").forEach(b=>b.setAttribute("aria-pressed",String(Number(b.dataset.radius)===r)));
 load();
}
document.querySelectorAll("[data-radius]").forEach(b=>b.addEventListener("click",()=>setRadius(Number(b.dataset.radius))));
document.querySelectorAll("[data-chip]").forEach(b=>b.addEventListener("click",()=>{
 const chip=b.dataset.chip;
 if(chip==="all")filters.clear();
 else if(filters.has(chip))filters.delete(chip);
 else filters.add(chip);
 document.querySelectorAll("[data-chip]").forEach(x=>{
  const on=x.dataset.chip==="all"?filters.size===0:filters.has(x.dataset.chip);
  x.setAttribute("aria-pressed",String(on));
 });
 render();
}));
document.querySelectorAll("[data-view]").forEach(b=>b.addEventListener("click",()=>{
 viewMode=b.dataset.view;
 try{localStorage.setItem("cafeFinderView",viewMode)}catch(e){}
 render();
}));
$("#sortSel").value=sortMode;
$("#sortSel").addEventListener("change",e=>{
 sortMode=e.target.value;
 try{localStorage.setItem("cafeFinderSort",sortMode)}catch(err){}
 render();
});
document.querySelectorAll("[data-area]").forEach(b=>b.addEventListener("click",()=>{
 const p=PRESETS[b.dataset.area];
 if(!p)return;
 center={lat:p.lat,lon:p.lon,label:p.label};
 $("#areaInput").value=b.dataset.area;
 openApp("cafes");
 load();
}));
let filterTimer=null;
$("#filterInput").addEventListener("input",e=>{
 clearTimeout(filterTimer);
 filterTimer=setTimeout(()=>{filterText=e.target.value.trim().slice(0,60);render()},180);
});
$("#searchForm").addEventListener("submit",async e=>{
 e.preventDefault();
 const q=$("#areaInput").value.trim().replace(/\s+/g," ");
 if(!q){toast(t("typeArea"));return}
 if(q.length>80||/[<>{}[\]\\]/.test(q)){toast(t("areaFail"));return}
 const preset=Object.keys(PRESETS).find(k=>k.toLowerCase()===q.toLowerCase());
 if(preset){const p=PRESETS[preset];center={lat:p.lat,lon:p.lon,label:p.label};load();return}
 const now=Date.now();
 if(now-lastSearchAt<1200){toast(t("slowDown"));return}
 lastSearchAt=now;
 $("#searchBtn").disabled=true;
 setStatusState("loading");
 try{
  /* Same-origin validated geocode proxy — browser never calls Nominatim. */
  const res=await fetchWithTimeout("/api/geocode?q="+encodeURIComponent(q),{headers:{"Accept":"application/json"}},12000);
  if(res.status===404){toast(t("areaFail"));setStatusState("msg","areaFail");return}
  if(!res.ok)throw new Error("HTTP "+res.status);
  const data=await res.json();
  const lat=Number(data.lat),lon=Number(data.lon);
  if(!isFinite(lat)||!isFinite(lon)||Math.abs(lat)>90||Math.abs(lon)>180)throw new Error("bad coords");
  center={lat,lon,label:clean(data.label||q,90)};
  load();
 }catch(err){toast(t("error"));setStatusState("msg","error")}
 finally{$("#searchBtn").disabled=false}
});
$("#locateBtn").addEventListener("click",()=>{
 if(!navigator.geolocation){toast(t("locFail"));return}
 setStatusState("msg","locating");
 navigator.geolocation.getCurrentPosition(pos=>{
  center={lat:pos.coords.latitude,lon:pos.coords.longitude,label:t("myLoc")};
  load();
 },()=>{toast(t("locFail"));setStatusState("msg","locFail")},{timeout:10000,maximumAge:60000});
});
let deferredInstall=null;
window.addEventListener("beforeinstallprompt",e=>{e.preventDefault();deferredInstall=e;$("#installBtn").hidden=false});
$("#installBtn").addEventListener("click",async()=>{
 if(!deferredInstall)return;
 deferredInstall.prompt();
 try{await deferredInstall.userChoice}catch(e){}
 deferredInstall=null;$("#installBtn").hidden=true;
});
document.querySelectorAll("[data-map]").forEach(b=>b.addEventListener("click",()=>{
 mapMode=b.dataset.map;
 document.querySelectorAll("[data-map]").forEach(x=>x.setAttribute("aria-pressed",String(x===b)));
 updateMap();
}));
/* Desktop card tilt (transform-only, pointer-fine devices) */
(function(){
 const listEl=$("#list");
 if(!listEl||!(window.matchMedia&&matchMedia("(hover:hover) and (pointer:fine)").matches))return;
 if(matchMedia("(prefers-reduced-motion: reduce)").matches)return;
 listEl.addEventListener("mousemove",e=>{
  const card=e.target.closest?e.target.closest(".card"):null;
  if(!card)return;
  const r=card.getBoundingClientRect();
  const px=(e.clientX-r.left)/r.width-0.5,py=(e.clientY-r.top)/r.height-0.5;
  card.style.setProperty("--ry",(px*5).toFixed(2)+"deg");
  card.style.setProperty("--rx",(-py*5).toFixed(2)+"deg");
 });
 listEl.addEventListener("mouseout",e=>{
  const card=e.target.closest?e.target.closest(".card"):null;
  if(card&&!card.contains(e.relatedTarget)){card.style.setProperty("--rx","0deg");card.style.setProperty("--ry","0deg")}
 });
 /* Subtle hero photo parallax */
 const img=$("#wallImg");let ticking=false;
 if(img)window.addEventListener("scroll",()=>{
  if(ticking)return;ticking=true;
  requestAnimationFrame(()=>{img.style.transform="translateY("+Math.min(18,window.scrollY*0.04)+"px) scale(1.12)";ticking=false});
 },{passive:true});
})();
/* ---------- Tablet OS window manager ---------- */
let zTop=30,focusedApp=null;
function winEl(app){return document.querySelector('.window[data-app="'+app+'"]')}
function focusWin(app){
 focusedApp=app;
 document.querySelectorAll(".window").forEach(w=>w.classList.toggle("focused",w.dataset.app===app));
 const w=winEl(app);if(w)w.style.zIndex=String(++zTop);
}
function openApp(app){
 const w=winEl(app);if(!w)return;
 const wasHidden=w.hidden||w.classList.contains("minimised");
 w.hidden=false;w.classList.remove("minimised","closing");
 if(wasHidden){w.classList.remove("opening");void w.offsetWidth;w.classList.add("opening")}
 focusWin(app);
 document.querySelectorAll("[data-dock]").forEach(d=>{
  if(d.dataset.dock===app)d.classList.add("running");
 });
 try{
  if(w.style.top){
   const r=w.getBoundingClientRect(),dockTop=window.innerHeight-118;
   if(r.bottom>dockTop)w.style.top=Math.max(56,parseFloat(w.style.top)-(r.bottom-dockTop))+"px";
  }
 }catch(e){}
 if(app==="surprise")setTimeout(slotSpin,350);
 if(app==="cafes"){const inp=$("#areaInput");if(inp&&window.innerWidth>680)inp.focus({preventScroll:true})}
}
function closeApp(app){
 const w=winEl(app);if(!w)return;
 w.classList.add("closing");
 setTimeout(()=>{w.hidden=true;w.classList.remove("closing","maximised")},220);
 document.querySelectorAll("[data-dock]").forEach(d=>{
  if(d.dataset.dock===app)d.classList.remove("running");
 });
}
function minimiseApp(app){
 const w=winEl(app);if(!w)return;
 try{
  const dockBtn=document.querySelector('[data-dock="'+app+'"]');
  if(dockBtn){
   const wr=w.getBoundingClientRect(),dr=dockBtn.getBoundingClientRect();
   w.style.setProperty("--min-x",Math.round((dr.left+dr.width/2)-(wr.left+wr.width/2))+"px");
   w.style.setProperty("--min-y",Math.round((dr.top+dr.height/2)-(wr.top+wr.height/2))+"px");
  }
 }catch(e){}
 w.classList.add("minimised");
 setTimeout(()=>{if(w.classList.contains("minimised"))w.hidden=true},390);
}
function maximiseApp(app){
 const w=winEl(app);if(!w)return;
 w.classList.toggle("maximised");focusWin(app);
}
document.querySelectorAll("[data-open]").forEach(b=>b.addEventListener("click",()=>{
 b.classList.remove("bounce");void b.offsetWidth;b.classList.add("bounce");
 openApp(b.dataset.open);
}));
document.querySelectorAll(".window").forEach(w=>{
 const app=w.dataset.app;
 w.addEventListener("pointerdown",()=>focusWin(app));
 w.querySelectorAll("[data-win]").forEach(btn=>btn.addEventListener("click",e=>{
  e.stopPropagation();
  const act=btn.dataset.win;
  if(act==="close")closeApp(app);
  else if(act==="min")minimiseApp(app);
  else if(act==="max")maximiseApp(app);
 }));
 /* drag by title bar (wide screens, not maximised) */
 const bar=w.querySelector(".titlebar");
 if(bar)bar.addEventListener("pointerdown",e=>{
  if(window.innerWidth<=680||w.classList.contains("maximised"))return;
  if(e.target.closest("button"))return;
  const r=w.getBoundingClientRect();
  const dx=e.clientX-r.left,dy=e.clientY-r.top;
  w.style.left=r.left+"px";w.style.top=r.top+"px";w.style.right="auto";w.style.margin="0";
  function move(ev){
   const nx=Math.min(Math.max(ev.clientX-dx,-r.width+120),window.innerWidth-90);
   const ny=Math.min(Math.max(ev.clientY-dy,56),Math.max(56,window.innerHeight-118-r.height));
   w.style.left=nx+"px";w.style.top=ny+"px";
  }
  function up(){window.removeEventListener("pointermove",move);window.removeEventListener("pointerup",up)}
  window.addEventListener("pointermove",move);
  window.addEventListener("pointerup",up);
 });
});
document.addEventListener("keydown",e=>{
 if(e.key==="Escape"&&focusedApp){
  const dlg=$("#detailDialog");
  if(dlg&&dlg.open){dlg.close();return}
  closeApp(focusedApp);
 }
});
const searchWidget=$("#searchWidget");
/* live status-bar clock (real time) */
function tickClock(){
 const now=new Date();
 const time=now.toLocaleTimeString([],{hour:"numeric",minute:"2-digit"});
 const date=now.toLocaleDateString([],{weekday:"short",day:"numeric",month:"short"});
 const c=$("#osClock");if(c)c.textContent=time;
 const dEl=$("#osDate");if(dEl)dEl.textContent=date;
 const big=$("#homeClock");if(big)big.textContent=now.toLocaleTimeString([],{hour:"numeric",minute:"2-digit"});
 const bigD=$("#homeDate");if(bigD)bigD.textContent=now.toLocaleDateString([],{weekday:"long",day:"numeric",month:"long"});
}
tickClock();setInterval(tickClock,1000);
document.querySelectorAll("img[data-photo]").forEach(img=>{
 const src=window.CAFE_PHOTOS&&window.CAFE_PHOTOS[img.dataset.photo];
 if(src)img.src=src;
});
cafes=embeddedCafes();
statusState={type:"saved-refreshing",extra:""};
applyLang();
load();



/* ---------- v4.1 OS: boot splash, Spotlight, Control Centre ---------- */
(function(){
 const reduced=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches;
 const boot=$("#bootSplash");
 if(boot){
  let bootDone=false;
  const hideBoot=()=>{if(bootDone)return;bootDone=true;boot.classList.add("done");document.body.classList.add("booted");setTimeout(()=>{boot.hidden=true},400)};
  boot.addEventListener("click",hideBoot);
  window.addEventListener("keydown",hideBoot,{once:true});
  if(reduced)hideBoot();else setTimeout(hideBoot,900);
 }
 const spot=$("#spotlight"),spotInput=$("#spotInput"),spotList=$("#spotList");
 const APPS=[["cafes","🍵","appCafes"],["map","🗺️","navMap"],["favs","♥","navFavs"],["surprise","🎲","navSurprise"],["areas","📍","appAreas"],["recent","🕐","recentT"],["settings","⚙️","appSettings"]];
 let spotSel=0;
 const SPOT_ICON={cafes:"ic-cafes",map:"ic-map",favs:"ic-favs",surprise:"ic-surprise",areas:"ic-areas",recent:"ic-recent",settings:"ic-settings"};
 function spotRow(icon,label,sub,onClick,iconCls){
  const b=document.createElement("button");b.type="button";b.className="spotrow";b.setAttribute("role","option");
  const i=document.createElement("span");i.className="spic "+(iconCls||"ic-cafes");i.textContent=icon;b.appendChild(i);
  const s=document.createElement("span");s.className="splabel";s.textContent=label;b.appendChild(s);
  if(sub){const m=document.createElement("span");m.className="sub";m.textContent=sub;b.appendChild(m)}
  b.addEventListener("click",onClick);
  b.addEventListener("mousemove",()=>{const rows=[...spotList.querySelectorAll(".spotrow")];spotSel=rows.indexOf(b);paintSpotSel()});
  return b;
 }
 function paintSpotSel(){
  if(!spotList)return;
  const rows=[...spotList.querySelectorAll(".spotrow")];
  if(spotSel>=rows.length)spotSel=Math.max(0,rows.length-1);
  rows.forEach((r,i)=>{r.classList.toggle("sel",i===spotSel);r.setAttribute("aria-selected",String(i===spotSel))});
  if(rows[spotSel])rows[spotSel].scrollIntoView({block:"nearest"});
 }
 function renderSpot(){
  if(!spotList)return;spotList.textContent="";spotSel=0;
  const q=(spotInput?spotInput.value:"").trim().toLowerCase();
  let shown=0;
  for(const pair of APPS){
   const app=pair[0],label=t(pair[2]);
   if(q&&!(label.toLowerCase().includes(q)||app.includes(q)))continue;
   spotList.appendChild(spotRow(pair[1],label,"App",()=>{closeSpot();openApp(app)},SPOT_ICON[app]));shown++;
  }
  const pool=(cafes||[]).filter(c=>!q||(c.name||"").toLowerCase().includes(q)).slice(0,q?8:5);
  for(const c of pool){
   spotList.appendChild(spotRow("☕",c.name||t("unnamed"),fmtDist(c.dist)+" "+t("away"),()=>{closeSpot();openDetail(c)},"ic-cafes"));shown++;
  }
  if(!shown){
   const d=document.createElement("div");d.className="spotempty";d.textContent=t("noMatch");spotList.appendChild(d);
  }
  paintSpotSel();
 }
 function openSpot(){
  if(!spot)return;spot.hidden=false;
  if(spotInput){spotInput.value="";spotInput.placeholder="Spotlight Search"}
  renderSpot();
  if(spotInput)setTimeout(()=>spotInput.focus({preventScroll:true}),40);
 }
 function closeSpot(){if(spot)spot.hidden=true}
 if(spotInput)spotInput.addEventListener("keydown",e=>{
  const rows=spotList?[...spotList.querySelectorAll(".spotrow")]:[];
  if(e.key==="ArrowDown"){e.preventDefault();spotSel=Math.min(rows.length-1,spotSel+1);paintSpotSel()}
  else if(e.key==="ArrowUp"){e.preventDefault();spotSel=Math.max(0,spotSel-1);paintSpotSel()}
  else if(e.key==="Enter"){e.preventDefault();if(rows[spotSel])rows[spotSel].click()}
 });
 if(searchWidget)searchWidget.addEventListener("click",openSpot);
 const dockSearch=$("#dockSearch");if(dockSearch)dockSearch.addEventListener("click",openSpot);
 if(spotInput)spotInput.addEventListener("input",renderSpot);
 if(spot)spot.addEventListener("click",e=>{if(e.target===spot)closeSpot()});
 const cc=$("#controlCentre"),ccBtn=$("#ccBtn");
 function closeCC(){if(cc)cc.hidden=true;if(ccBtn)ccBtn.setAttribute("aria-expanded","false")}
 if(ccBtn)ccBtn.addEventListener("click",e=>{
  e.stopPropagation();
  if(!cc)return;cc.hidden=!cc.hidden;
  ccBtn.setAttribute("aria-expanded",String(!cc.hidden));
 });
 if(cc)cc.addEventListener("click",e=>e.stopPropagation());
 document.addEventListener("click",()=>{if(cc&&!cc.hidden)closeCC()});
 const ccDark=$("#ccDark");if(ccDark)ccDark.addEventListener("click",()=>{toggleTheme()});
 const ccSurprise=$("#ccSurprise");if(ccSurprise)ccSurprise.addEventListener("click",()=>{closeCC();openApp("surprise")});
 const ccMap=$("#ccMap");if(ccMap)ccMap.addEventListener("click",()=>{closeCC();openApp("map")});
 const ccFavs=$("#ccFavs");if(ccFavs)ccFavs.addEventListener("click",()=>{closeCC();openApp("favs")});
 document.addEventListener("keydown",e=>{
  if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==="k"){e.preventDefault();openSpot();return}
  if(e.key==="Escape"){
   if(spot&&!spot.hidden){e.stopPropagation();closeSpot();return}
   if(cc&&!cc.hidden){e.stopPropagation();closeCC()}
  }
 },true);
})();

/* v5: collapsible filter panel (collapsed by default) */
(function(){
 const btn=$("#filtersBtn"),panel=$("#filterPanel");
 if(btn&&panel)btn.addEventListener("click",()=>{
  panel.hidden=!panel.hidden;
  btn.setAttribute("aria-expanded",String(!panel.hidden));
 });
})();

/* ---------- v7 macOS-style chrome ---------- */
(function(){
 const NAMES={cafes:"Cafes",map:"Map",favs:"Favourites",surprise:"Surprise",areas:"Areas",recent:"Recently Viewed",settings:"Settings"};
 const appName=$("#menuAppName");
 const _open=openApp;
 openApp=function(app){_open(app);if(appName)appName.textContent=NAMES[app]||"Finder";const lp=$("#launchpad");if(lp)lp.hidden=true;};
 const _close=closeApp;
 closeApp=function(app){_close(app);if(appName&&focusedApp===app)appName.textContent="Finder";};
 function closeMenus(){document.querySelectorAll(".menudrop").forEach(d=>d.hidden=true);document.querySelectorAll("[data-menu]").forEach(b=>{b.classList.remove("open");b.setAttribute("aria-expanded","false")})}
 document.querySelectorAll("[data-menu]").forEach(btn=>{
  btn.addEventListener("click",e=>{e.stopPropagation();const drop=document.querySelector('[data-drop="'+btn.dataset.menu+'"]');const was=drop&&!drop.hidden;closeMenus();if(drop&&!was){drop.hidden=false;btn.classList.add("open");btn.setAttribute("aria-expanded","true")}});
  btn.addEventListener("mouseenter",()=>{if(document.querySelector(".menudrop:not([hidden])"))btn.click()});
 });
 document.addEventListener("click",closeMenus);
 function act(a){
  closeMenus();
  if(a.startsWith("open:"))openApp(a.slice(5));
  else if(a==="about"||a==="settings")openApp("settings");
  else if(a==="spotlight"){const b=$("#dockSearch");if(b)b.click()}
  else if(a==="launchpad"){const lp=$("#launchpad");if(lp)lp.hidden=false}
  else if(a==="sleep"){const v=$("#sleepVeil");if(v)v.hidden=false}
  else if(a==="restart")location.reload();
  else if(a==="theme")toggleTheme();
  else if(a.startsWith("view:")){openApp("cafes");const b=document.querySelector('[data-view="'+a.slice(5)+'"]');if(b)b.click()}
  else if(a.startsWith("win:")&&focusedApp){const w=a.slice(4);if(w==="min")minimiseApp(focusedApp);else if(w==="max")maximiseApp(focusedApp);else if(w==="close")closeApp(focusedApp)}
 }
 document.querySelectorAll("[data-act]").forEach(b=>b.addEventListener("click",e=>{e.stopPropagation();act(b.dataset.act)}));
 const lp=$("#launchpad");
 if(lp)lp.addEventListener("click",e=>{if(e.target===lp)lp.hidden=true});
 const dl=$("#dockLaunch");if(dl)dl.addEventListener("click",()=>{if(lp)lp.hidden=!lp.hidden});
 const lps=$("#lpSpot");if(lps)lps.addEventListener("click",()=>{if(lp)lp.hidden=true;const b=$("#dockSearch");if(b)b.click()});
 const trash=$("#dockTrash");if(trash)trash.addEventListener("click",()=>toast("Trash is empty ☕"));
 const veil=$("#sleepVeil");if(veil)veil.addEventListener("click",()=>{veil.hidden=true});
 const wifi=$("#ccWifi");
 if(wifi)wifi.addEventListener("click",()=>{const on=wifi.getAttribute("aria-pressed")!=="true";wifi.setAttribute("aria-pressed",String(on));const l=$("#ccWifiLabel");if(l)l.textContent=on?"Wi-Fi On":"Wi-Fi Off";toast(on?"Wi-Fi on 📶":"Wi-Fi off (just for fun — cafes still saved)")});
 document.querySelectorAll("[data-side]").forEach(b=>b.addEventListener("click",()=>openApp(b.dataset.side)));
 document.querySelectorAll("[data-sidearea]").forEach(b=>b.addEventListener("click",()=>{const chip=document.querySelector('.quickrow [data-area="'+b.dataset.sidearea+'"]');if(chip)chip.click()}));
 /* menu clock: Wed 23 Dec 8:04 PM */
 function menuTick(){const el=$("#menuClock");if(!el)return;const n=new Date();const D=["Sun","Mon","Tue","Wed","Thu","Fri","Sat"],M=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];let h=n.getHours();const ap=h>=12?"PM":"AM";h=h%12||12;el.textContent=D[n.getDay()]+" "+n.getDate()+" "+M[n.getMonth()]+" "+h+":"+String(n.getMinutes()).padStart(2,"0")+" "+ap}
 menuTick();setInterval(menuTick,1000);
 setInterval(()=>{const a=$("#cafesBadge"),b=$("#cafesBadgeDesk");if(a&&b)b.textContent=a.textContent},800);
 /* dock magnification */
 const dock=$("#dock"),reduced=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches;
 if(dock&&!reduced){
  const btns=[...dock.querySelectorAll("button")];
  dock.addEventListener("pointermove",e=>{btns.forEach(b=>{const r=b.getBoundingClientRect();const d=Math.abs(e.clientX-(r.left+r.width/2));const s=Math.max(1,1.55-d/130);b.style.transform="scale("+s.toFixed(3)+") translateY("+(-(s-1)*10).toFixed(1)+"px)"})});
  dock.addEventListener("pointerleave",()=>btns.forEach(b=>b.style.transform=""));
 }
 /* window resize handles */
 document.querySelectorAll(".window").forEach(w=>{
  const h=document.createElement("span");h.className="resizehandle";h.setAttribute("aria-hidden","true");w.appendChild(h);
  h.addEventListener("pointerdown",e=>{
   if(window.innerWidth<=680||w.classList.contains("maximised"))return;
   e.preventDefault();e.stopPropagation();
   const r=w.getBoundingClientRect();w.style.left=r.left+"px";w.style.top=r.top+"px";w.style.right="auto";w.style.margin="0";
   function move(ev){w.style.width=Math.min(Math.max(340,ev.clientX-r.left),window.innerWidth-r.left-8)+"px";w.style.height=Math.min(Math.max(260,ev.clientY-r.top),window.innerHeight-r.top-96)+"px"}
   function up(){window.removeEventListener("pointermove",move);window.removeEventListener("pointerup",up)}
   window.addEventListener("pointermove",move);window.addEventListener("pointerup",up);
  });
 });
 document.addEventListener("keydown",e=>{
  if((e.metaKey||e.ctrlKey)&&["1","2","3"].includes(e.key)){e.preventDefault();openApp(["cafes","map","favs"][Number(e.key)-1])}
  if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==="m"&&focusedApp){e.preventDefault();minimiseApp(focusedApp)}
  if(e.key==="Escape"&&document.querySelector(".menudrop:not([hidden])")){e.stopPropagation();closeMenus();return}
  if(e.key==="Escape"&&lp&&!lp.hidden){e.stopPropagation();lp.hidden=true}
 },true);
})();
