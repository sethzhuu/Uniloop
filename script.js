    const fleetData = [
      ["UL001","Fiat 500e","White","Compact",4,"Automatic","Electric",12,0],["UL002","Mini Cooper","Red","Compact",2,"Manual","Petrol",14,0],["UL003","Toyota Yaris","Blue","Compact",5,"Automatic","Hybrid",13,0],["UL004","Opel Corsa","Silver","Compact",5,"Manual","Petrol",11,0],["UL005","Hyundai i10","Green","Compact",4,"Manual","Petrol",9,0],["UL006","Peugeot 208","Black","Compact",5,"Automatic","Petrol",12,0],["UL007","Renault Clio","White","Compact",5,"Manual","Petrol",10,0],["UL008","Volkswagen Polo","Silver","Medium",5,"Manual","Petrol",13,0],["UL009","SEAT Ibiza","Blue","Medium",5,"Automatic","Petrol",13,0],["UL010","Nissan Micra","Red","Compact",5,"Manual","Petrol",10,0],
      ["UL011","Kia Rio","Green","Medium",5,"Automatic","Hybrid",15,0],["UL012","Skoda Fabia","Black","Medium",5,"Manual","Petrol",12,0],["UL013","Citroen C3","White","Compact",5,"Automatic","Petrol",12,0],["UL014","Toyota Corolla","Silver","Medium",5,"Automatic","Hybrid",16,0],["UL015","Ford Fiesta","Blue","Compact",5,"Manual","Petrol",11,0],["UL016","Dacia Sandero","Red","Compact",5,"Manual","Petrol",9,0],["UL017","Dacia Duster","Silver","Large/SUV",5,"Manual","Petrol",16,0],["UL018","Toyota Corolla Cross","Green","Large/SUV",5,"Automatic","Hybrid",19,0],["UL019","Skoda Kodiaq","Black","Large/SUV",7,"Automatic","Petrol",24,0],["UL020","Peugeot 5008","Blue","Large/SUV",7,"Automatic","Hybrid",22,0],
      ["UL021","Renault Zoe","Green","Compact",4,"Automatic","Electric",14,0],["UL022","MG4 Electric","Red","Medium",5,"Automatic","Electric",18,20],["UL023","Volkswagen Golf","White","Medium",5,"Automatic","Hybrid",17,20],["UL024","BMW 1 Series","Black","Medium",5,"Automatic","Petrol",20,20],["UL025","Hyundai Kona","Silver","Large/SUV",5,"Automatic","Electric",21,35],["UL026","Volvo XC40","White","Large/SUV",5,"Automatic","Hybrid",27,35],["UL027","Audi A3","Blue","Medium",5,"Automatic","Petrol",23,35],["UL028","Mercedes-Benz A-Class","Red","Medium",5,"Automatic","Petrol",25,35],["UL029","Nissan Leaf","Green","Medium",5,"Automatic","Electric",18,35],["UL030","Tesla Model 3","White","Medium",5,"Automatic","Electric",30,50],
      ["UL031","BMW iX1","Black","Large/SUV",5,"Automatic","Electric",32,50],["UL032","Mercedes-Benz GLA","Silver","Large/SUV",5,"Automatic","Hybrid",29,50],["UL033","Audi Q5","Blue","Large/SUV",5,"Automatic","Hybrid",31,50],["UL034","Kia EV6","Red","Large/SUV",5,"Automatic","Electric",28,50],["UL035","Ford Kuga","Green","Large/SUV",5,"Automatic","Hybrid",27,50],["UL036","Tesla Model Y","Black","Large/SUV",5,"Automatic","Electric",34,70],["UL037","BMW X3","White","Large/SUV",5,"Automatic","Petrol",33,70],["UL038","Audi Q7","Silver","Large/SUV",7,"Automatic","Hybrid",38,70],["UL039","Volvo XC90","Blue","Large/SUV",7,"Automatic","Hybrid",36,70],["UL040","Mercedes-Benz EQE SUV","Red","Large/SUV",5,"Automatic","Electric",40,70]
    ];
    const markerPositions = [[12,18],[22,30],[32,42],[42,54],[52,66],[62,78],[72,20],[82,32],[18,58],[28,70],[38,82],[48,24],[58,36],[68,48],[78,60],[88,72],[15,88],[25,14],[35,26],[45,38],[55,50],[65,62],[75,74],[85,86],[10,45],[20,57],[30,69],[40,81],[50,15],[60,27],[70,39],[80,51],[90,63],[14,76],[24,88],[34,10],[44,22],[54,34],[64,46],[74,58]];
    const places = ["Είσοδος Πατησίων ΟΠΑ","Σταθμός μετρό Βικτώρια","Πεδίον του Άρεως","Οδός Ευελπίδων","Εθνικό Μουσείο","Οδός Αβέρωφ"];
    const vehicles = fleetData.map(([id,name,color,size,seats,transmission,fuelType,hourlyPrice,unlockStars], index) => {
      const [x,y] = markerPositions[index];
      const placeName = places[index % places.length];
      return { id, name, unlockStars, color, size, seats, transmission, fuelType, hourlyPrice, price: hourlyPrice / 60,
        type: { en: `${fuelType} · ${transmission.toLowerCase()} · ${seats} seats`, el: `${fuelType} · ${transmission} · ${seats} θέσεις` },
        battery: 55 + (index * 7 % 46), fuelLevel: 60 + (index * 13 % 36), distance: 250 + index * 23, range: 80 + (index * 19 % 480), x, y,
        place: { en: placeName, el: placeName }, electric: fuelType === "Electric", city: size === "Compact" };
    });
    const messages = {
      en: {
        pageTitle: "UniLoop · Campus Car Sharing in Athens", brandHome: "UniLoop map home", campusOptions: "Campus options", campusName: "Athens University of Economics and Business", campusSubtitle: "Patission campus · Athens",
        searchLabel: "Search the campus or vehicles", searchPlaceholder: "Search places or cars...", languageLabel: "Language", ridePoints: "Stars", profileOpen: "Open profile",
        mapLabel: "Athens campus vehicle map", mapMainBuilding: "Main building", mapVictoria: "Victoria", mapEvelpidon: "Evelpidon", mapMuseum: "National Museum", mapPedion: "Pedion tou Areos", mapAverof: "Averof",
        dashboardGreeting: "WELCOME TO UNILOOP", dashboardTitle: "A simpler way to get around", dashboardHighlight: "starts here.", dashboardSubtitle: "Discover available cars near the Patission campus.", dashboardAvailable: "Available near you", mapCaptionMuseum: "National Archaeological Museum", mapCaptionSquare: "Victoria Square", mapPreview: "Illustrative map of the Patission campus", mapPreviewText: "Map preview · Patission campus", filterLabel: "Filter vehicles", filterAll: "All cars", filterElectric: "Electric", filterAvailable: "Available", markerLabel: "Available vehicle locations", yourLocation: "Your location", mapControls: "Map controls", zoomIn: "Zoom in", zoomOut: "Zoom out", locate: "Centre on my location", navigation: "Main navigation", navFindCar: "Find a car", navRewards: "Stars", navGarage: "Garage", navProfile: "Profile",
        nearbyLabel: "Nearby vehicles", nearbyEyebrow: "NEARBY VEHICLES", nearbyTitle: "Cars nearby", carsAvailable: "available", pricingLabel: "Demo pricing", pricingDisclosure: "Illustrative rates · no live billing",
        accountEyebrow: "YOUR ACCOUNT", accountTitle: "Your account", profileLabel: "Your profile", profileName: "Alex", profileSubtitle: "Athens · UniLoop demo account", statTrips: "Trips", statDistance: "Distance", statPoints: "Stars", accountServices: "ACCOUNT & SERVICE", identityLabel: "Student verification", identityValue: "Demo only · not connected", billingLabel: "Billing", billingValue: "Illustrative rates", supportLabel: "Local requirements", supportValue: "No real vehicle or payment service", recentTrips: "RECENT TRIPS", emptyHistory: "No trips yet.",
        vehicleAvailable: "Available now", closeVehicle: "Close vehicle details", minute: "min", batteryLabel: "Battery", walkDistance: "Walk away", rangeLabel: "Est. range", reservationNotice: "Reserve for up to 10 minutes. Your demo trip starts when you unlock the car.", reserveVehicle: "Reserve car", browseCars: "Browse other cars", closeReservation: "Close reservation", reservationTitle: "Car reserved for you", reservationDescription: "Head to the car and start your trip within 10 minutes.", unlockCar: "Unlock and start trip", cancelReservation: "Cancel reservation", prototypeNotice: "Prototype only. This will not unlock a real vehicle.", batteryTooLow: "Battery too low to reserve",
        tripKicker: "YOUR TRIP", tripTitle: "Trip in progress", tripStatus: "Car unlocked · Drive safely", tripDuration: "Duration", startTemporaryParking: "Start temporary parking", resumeDriving: "Resume driving", temporaryParkingUsed: "Parking time used", temporaryParkingRemaining: "Temporary parking remaining", temporaryParkingTimeExhausted: "Temporary parking limit reached", temporaryParkingStatus: "Temporarily parked · vehicle remains locked and assigned to you; billing continues", temporaryParkingLimitReached: "Temporary parking limit reached · vehicle remains assigned to you; billing continues", returnVehicle: "Return car", parkingNotice: "Return the car to an approved UniLoop parking area. No real vehicle is connected.",
        parkingForbiddenWarning: "⚠ Private garages, underground or enclosed parking, and gated or access-restricted areas are prohibited.",
        returnKicker: "RETURN VEHICLE", returnTitle: "Return your car", returnLocationLabel: "Choose a return location", returnLocationPlaceholder: "Select parking type", parkingPublicStreet: "Legal, accessible public street parking in an allowed zone", parkingPrivateGarage: "Private garage", parkingEnclosedLot: "Underground or enclosed parking", parkingRestrictedArea: "Gated or access-restricted area", parkingOutsideZone: "Outside an allowed zone", parkingStatusPrompt: "Choose a location to continue. Live location checks are not available in this demo.", parkingStatusAllowed: "Selected as legal public street parking in an allowed zone. This is not GPS-verified.", parkingStatusInvalid: "Not an allowed return location. Move the car to legal public street parking in an allowed zone before continuing.", rewardPointLabel: "Optional reward point", rewardNone: "No reward point", rewardPointA: "Demo reward point A · +10 stars · 250 m extra walk", rewardPointB: "Demo reward point B · +10 stars · 400 m extra walk", returnLocationDisclosure: "Location selection is a demo attestation, not a GPS or parking-space verification.", continueToPhoto: "Continue to photo →", returnPhotoLabel: "Take a return photo", returnPhotoAria: "Take a clear return photo showing the license plate and surroundings", returnPhotoPreview: "Selected return photo preview", returnPhotoInstructions: "Use the camera to clearly show the license plate and the parking position with its surroundings.", returnPhotoRequired: "A photo is required before continuing.", returnPhotoInvalid: "Select an image file to continue.", returnPhotoSelected: "Photo selected. Continue when ready.", returnPhotoDisclosure: "This demo only checks that an image was selected; it does not upload or verify the photo.", continueToChecklist: "Continue →", backToLocation: "Back", belongingsCheck: "I have removed all my personal belongings from the car.", lockDisclosure: "The lock action below is simulated; no real vehicle is connected.", lockVehicle: "Lock car", lockSimulated: "Demo lock confirmed. No real vehicle was locked.", lockRequired: "Confirm the demo lock before ending the rental.", confirmReturn: "Confirm return and end rental", backToPhoto: "Back to photo", backToTrip: "Back to trip", returnPolicyNotice: "Confirmed violations may cancel stars and temporarily block bookings during review; relocation fees follow published rates, and serious or repeated cases may lead to longer suspension. Users must see the reason and recovery conditions and be able to appeal. GPS alone is not proof. This demo does not enforce these policies.",
        summaryTitle: "Trip complete", summaryDescription: "Demo receipt only. No real payment was processed.", tripFare: "Trip fare", pointsEarned: "stars", receiptVehicle: "Vehicle", receiptParking: "Return location", receiptReward: "Reward point", receiptNoReward: "None", returnCompletedNotice: "The car is available again. A later trip requires a new reservation.", backToMap: "Back to map", emptyResults: "No cars match your search. Try another place or filter.", campusToast: "Only the Athens campus is shown in this demo.", locationToast: "Map centred on your location.",
        reservationExpired: "Reservation expired. The car is available again.", reservationCancelled: "Reservation cancelled. The car is available again.", tripAria: "{name}, {price} per minute, {distance} away", viewCarAria: "View {name} details", batteryAndWalk: "battery · {distance} walk", zoomToast: "Map zoom: {distance}"
      },
      el: {
        pageTitle: "UniLoop · Κοινόχρηστα αυτοκίνητα στην Αθήνα", brandHome: "Αρχική χάρτη UniLoop", campusOptions: "Επιλογές πανεπιστημιούπολης", campusName: "Οικονομικό Πανεπιστήμιο Αθηνών", campusSubtitle: "Πανεπιστημιούπολη Πατησίων · Αθήνα",
        searchLabel: "Αναζήτηση χώρων ή οχημάτων", searchPlaceholder: "Αναζήτηση χώρου ή αυτοκινήτου...", languageLabel: "Γλώσσα", ridePoints: "Αστέρια", profileOpen: "Άνοιγμα προφίλ",
        mapLabel: "Χάρτης οχημάτων στην Αθήνα", mapMainBuilding: "Κεντρικό κτίριο", mapVictoria: "Βικτώρια", mapEvelpidon: "Ευελπίδων", mapMuseum: "Εθνικό Μουσείο", mapPedion: "Πεδίον του Άρεως", mapAverof: "Αβέρωφ",
        dashboardGreeting: "ΚΑΛΩΣ ΗΡΘΕΣ ΣΤΟ UNILOOP", dashboardTitle: "Μια πιο εύκολη διαδρομή", dashboardHighlight: "ξεκινά εδώ.", dashboardSubtitle: "Ανακάλυψε τα διαθέσιμα οχήματα κοντά στην πανεπιστημιούπολη.", dashboardAvailable: "Κοντά σου τώρα", mapCaptionMuseum: "Εθνικό Αρχαιολογικό Μουσείο", mapCaptionSquare: "Πλατεία Βικτωρίας", mapPreview: "Ενδεικτικός χάρτης της πανεπιστημιούπολης Πατησίων", mapPreviewText: "Χάρτης · Πανεπιστημιούπολη Πατησίων", filterLabel: "Φίλτρα οχημάτων", filterAll: "Όλα", filterElectric: "Ηλεκτρικά", filterAvailable: "Διαθέσιμα", markerLabel: "Θέσεις διαθέσιμων οχημάτων", yourLocation: "Η τοποθεσία σας", mapControls: "Χειριστήρια χάρτη", zoomIn: "Μεγέθυνση χάρτη", zoomOut: "Σμίκρυνση χάρτη", locate: "Κεντράρισμα στην τοποθεσία μου", navigation: "Κύρια πλοήγηση", navFindCar: "Αυτοκίνητα", navRewards: "Αστέρια", navGarage: "Γκαράζ", navProfile: "Προφίλ",
        nearbyLabel: "Κοντινά οχήματα", nearbyEyebrow: "ΚΟΝΤΙΝΑ ΟΧΗΜΑΤΑ", nearbyTitle: "Οχήματα κοντά σας", carsAvailable: "διαθέσιμα", pricingLabel: "Τιμές επίδειξης", pricingDisclosure: "Ενδεικτικές τιμές · χωρίς χρέωση",
        accountEyebrow: "Ο ΛΟΓΑΡΙΑΣΜΟΣ ΣΑΣ", accountTitle: "Ο λογαριασμός σας", profileLabel: "Το προφίλ σας", profileName: "Αλέξης", profileSubtitle: "Αθήνα · δοκιμαστικός λογαριασμός UniLoop", statTrips: "Διαδρομές", statDistance: "Απόσταση", statPoints: "Αστέρια", accountServices: "ΛΟΓΑΡΙΑΣΜΟΣ & ΥΠΗΡΕΣΙΕΣ", identityLabel: "Φοιτητική ταυτοποίηση", identityValue: "Μόνο επίδειξη · χωρίς σύνδεση", billingLabel: "Χρέωση", billingValue: "Ενδεικτικές τιμές", supportLabel: "Τοπικές υπηρεσίες", supportValue: "Δεν συνδέεται όχημα ή πληρωμή", recentTrips: "ΠΡΟΣΦΑΤΕΣ ΔΙΑΔΡΟΜΕΣ", emptyHistory: "Δεν υπάρχουν διαδρομές ακόμη.",
        vehicleAvailable: "Διαθέσιμο τώρα", closeVehicle: "Κλείσιμο λεπτομερειών οχήματος", minute: "λεπτό", batteryLabel: "Μπαταρία", walkDistance: "Απόσταση με τα πόδια", rangeLabel: "Εκτιμώμενη αυτονομία", reservationNotice: "Κράτηση έως 10 λεπτά. Η δοκιμαστική διαδρομή ξεκινά με το ξεκλείδωμα.", reserveVehicle: "Κράτηση αυτοκινήτου", browseCars: "Δείτε άλλα αυτοκίνητα", closeReservation: "Κλείσιμο κράτησης", reservationTitle: "Το αυτοκίνητο κρατήθηκε για εσάς", reservationDescription: "Πηγαίνετε στο αυτοκίνητο και ξεκινήστε εντός 10 λεπτών.", unlockCar: "Ξεκλείδωμα και έναρξη", cancelReservation: "Ακύρωση κράτησης", prototypeNotice: "Μόνο για επίδειξη. Δεν ξεκλειδώνει πραγματικό όχημα.", batteryTooLow: "Ανεπαρκής μπαταρία για κράτηση",
        tripKicker: "Η ΔΙΑΔΡΟΜΗ ΣΑΣ", tripTitle: "Η διαδρομή βρίσκεται σε εξέλιξη", tripStatus: "Το αυτοκίνητο ξεκλειδώθηκε · Οδηγείτε με ασφάλεια", tripDuration: "Διάρκεια", startTemporaryParking: "Προσωρινή στάθμευση", resumeDriving: "Συνέχεια οδήγησης", temporaryParkingUsed: "Ο χρόνος στάθμευσης εξαντλήθηκε", temporaryParkingRemaining: "Υπόλοιπος χρόνος στάθμευσης", temporaryParkingTimeExhausted: "Το όριο προσωρινής στάθμευσης έληξε", temporaryParkingStatus: "Προσωρινή στάθμευση · το όχημα παραμένει κλειδωμένο και δεσμευμένο σε εσάς · η χρέωση συνεχίζεται", temporaryParkingLimitReached: "Έληξε το όριο στάθμευσης · το όχημα παραμένει δεσμευμένο σε εσάς · η χρέωση συνεχίζεται", returnVehicle: "Επιστροφή αυτοκινήτου", parkingNotice: "Επιστρέψτε το αυτοκίνητο σε εγκεκριμένο χώρο στάθμευσης UniLoop. Δεν είναι συνδεδεμένο πραγματικό όχημα.",
        parkingForbiddenWarning: "⚠ Απαγορεύονται τα ιδιωτικά γκαράζ, οι υπόγειοι ή κλειστοί χώροι στάθμευσης και οι χώροι με ελεγχόμενη πρόσβαση.",
        returnKicker: "ΕΠΙΣΤΡΟΦΗ ΟΧΗΜΑΤΟΣ", returnTitle: "Επιστρέψτε το αυτοκίνητο", returnLocationLabel: "Επιλέξτε τοποθεσία επιστροφής", returnLocationPlaceholder: "Επιλέξτε τύπο στάθμευσης", parkingPublicStreet: "Νόμιμη, ελεύθερα προσβάσιμη δημόσια θέση σε επιτρεπόμενη ζώνη", parkingPrivateGarage: "Ιδιωτικό γκαράζ", parkingEnclosedLot: "Υπόγειος ή κλειστός χώρος στάθμευσης", parkingRestrictedArea: "Χώρος με μπάρα ή περιορισμένη πρόσβαση", parkingOutsideZone: "Εκτός επιτρεπόμενης ζώνης", parkingStatusPrompt: "Επιλέξτε τοποθεσία για να συνεχίσετε. Δεν υπάρχει ζωντανός έλεγχος θέσης σε αυτή την επίδειξη.", parkingStatusAllowed: "Επιλέχθηκε νόμιμη δημόσια θέση σε επιτρεπόμενη ζώνη. Δεν έχει επαληθευτεί μέσω GPS.", parkingStatusInvalid: "Η τοποθεσία δεν επιτρέπεται. Μετακινήστε το αυτοκίνητο σε νόμιμη δημόσια θέση εντός επιτρεπόμενης ζώνης.", rewardPointLabel: "Προαιρετικό σημείο επιβράβευσης", rewardNone: "Χωρίς σημείο επιβράβευσης", rewardPointA: "Δοκιμαστικό σημείο επιβράβευσης A · +10 αστέρια · 250 μ. επιπλέον περπάτημα", rewardPointB: "Δοκιμαστικό σημείο επιβράβευσης B · +10 αστέρια · 400 μ. επιπλέον περπάτημα", returnLocationDisclosure: "Η επιλογή τοποθεσίας είναι δήλωση επίδειξης, όχι επαλήθευση GPS ή θέσης στάθμευσης.", continueToPhoto: "Συνέχεια στη φωτογραφία →", returnPhotoLabel: "Φωτογραφίστε το όχημα", returnPhotoAria: "Φωτογραφίστε καθαρά την πινακίδα και τον περιβάλλοντα χώρο στάθμευσης", returnPhotoPreview: "Προεπισκόπηση φωτογραφίας επιστροφής", returnPhotoInstructions: "Χρησιμοποιήστε την κάμερα ώστε να φαίνονται καθαρά η πινακίδα και η θέση στάθμευσης με τον περιβάλλοντα χώρο.", returnPhotoRequired: "Απαιτείται φωτογραφία για να συνεχίσετε.", returnPhotoInvalid: "Επιλέξτε αρχείο εικόνας για να συνεχίσετε.", returnPhotoSelected: "Η φωτογραφία επιλέχθηκε. Συνεχίστε όταν είστε έτοιμοι.", returnPhotoDisclosure: "Η επίδειξη ελέγχει μόνο ότι επιλέχθηκε εικόνα· δεν τη μεταφορτώνει ούτε την επαληθεύει.", continueToChecklist: "Συνέχεια →", backToLocation: "Πίσω", belongingsCheck: "Έχω πάρει όλα τα προσωπικά μου αντικείμενα από το αυτοκίνητο.", lockDisclosure: "Το κλείδωμα παρακάτω είναι προσομοίωση· δεν είναι συνδεδεμένο πραγματικό όχημα.", lockVehicle: "Κλείδωμα αυτοκινήτου", lockSimulated: "Επιβεβαιώθηκε το δοκιμαστικό κλείδωμα. Δεν κλειδώθηκε πραγματικό όχημα.", lockRequired: "Επιβεβαιώστε το δοκιμαστικό κλείδωμα πριν ολοκληρώσετε τη μίσθωση.", confirmReturn: "Επιβεβαίωση επιστροφής και λήξης", backToPhoto: "Πίσω στη φωτογραφία", backToTrip: "Επιστροφή στη διαδρομή", returnPolicyNotice: "Οι επιβεβαιωμένες παραβάσεις μπορεί να ακυρώσουν τα αστέρια και να εμποδίσουν προσωρινά νέες κρατήσεις κατά τον έλεγχο· τα έξοδα μετακίνησης ακολουθούν δημοσιευμένο τιμοκατάλογο, ενώ σοβαρές ή επαναλαμβανόμενες παραβάσεις μπορεί να οδηγήσουν σε μεγαλύτερη αναστολή. Ο χρήστης πρέπει να βλέπει τον λόγο και τους όρους επαναφοράς και να μπορεί να υποβάλει ένσταση. Το GPS μόνο του δεν αποτελεί απόδειξη. Η επίδειξη δεν εφαρμόζει αυτές τις πολιτικές.",
        summaryTitle: "Η διαδρομή ολοκληρώθηκε", summaryDescription: "Μόνο δοκιμαστική απόδειξη. Δεν έγινε πραγματική χρέωση.", tripFare: "Κόστος διαδρομής", pointsEarned: "αστέρια", receiptVehicle: "Όχημα", receiptParking: "Τοποθεσία επιστροφής", receiptReward: "Σημείο επιβράβευσης", receiptNoReward: "Κανένα", returnCompletedNotice: "Το αυτοκίνητο είναι ξανά διαθέσιμο. Για επόμενη διαδρομή απαιτείται νέα κράτηση.", backToMap: "Επιστροφή στον χάρτη", emptyResults: "Δεν βρέθηκαν αυτοκίνητα. Δοκιμάστε άλλη τοποθεσία ή φίλτρο.", campusToast: "Αυτή η επίδειξη περιλαμβάνει μόνο την πανεπιστημιούπολη της Αθήνας.", locationToast: "Ο χάρτης κεντραρίστηκε στην τοποθεσία σας.",
        reservationExpired: "Η κράτηση έληξε. Το αυτοκίνητο είναι ξανά διαθέσιμο.", reservationCancelled: "Η κράτηση ακυρώθηκε. Το αυτοκίνητο είναι ξανά διαθέσιμο.", tripAria: "{name}, {price} ανά λεπτό, σε απόσταση {distance}", viewCarAria: "Προβολή λεπτομερειών για {name}", batteryAndWalk: "μπαταρία · {distance} με τα πόδια", zoomToast: "Μεγέθυνση χάρτη: {distance}"
      }
    };
    const carIcon = '<svg viewBox="0 0 64 42" fill="none" aria-hidden="true"><path d="M7 25c1-5 4-8 9-9l7-2 7-8c1-2 3-3 6-3h12c3 0 5 1 7 4l5 8 3 2c2 1 3 3 3 6v7H6l1-5Z" fill="#e5eddb" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="m25 14 7-8h8v9H25Zm17-8h6c2 0 3 1 4 3l4 6H42V6Z" fill="#f8f9f4" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/><circle cx="17" cy="30" r="5" fill="#304137" stroke="#fff" stroke-width="1.5"/><circle cx="51" cy="30" r="5" fill="#304137" stroke="#fff" stroke-width="1.5"/></svg>';
    const mapMarkers = document.getElementById("map-markers");
    const vehicleList = document.getElementById("vehicle-list");
    const sheet = document.getElementById("vehicle-sheet");
    const scrim = document.getElementById("scrim");
    const overlays = {
      reservation: document.getElementById("reservation-overlay"),
      trip: document.getElementById("trip-overlay"),
      return: document.getElementById("return-overlay"),
      summary: document.getElementById("summary-overlay"),
      rules: document.getElementById("rules-overlay")
    };
    const savedState = readPersistedState();
    let activeVehicle = vehicles[0];
    let activeFilter = "all";
    let sortMode = "price";
    let mapZoom = 1;
    let searchQuery = "";
    const preferenceState = { color: "", size: "", seats: "", drive: "", trip: "Campus commute", budget: 20 };
    let recommendationsActive = false;
    let manualSortActive = false;
    let knnModel = null;
    let modelStatus = "loading";
    let modelScores = {};
    let modelLoadMessage = "Loading UniLoop model...";
    let reservationSeconds = 600;
    let reservationInterval = null;
    let tripInterval = null;
    let tripStartedAt = 0;
    let reservationEndAt = 0;
    const temporaryParkingLimitMs = 10 * 60 * 1000;
    let temporaryParkingStartedAt = 0;
    let temporaryParkingUsedMs = 0;
    let isTemporaryParking = false;
    let activeRideReturning = false;
    let restoredActiveRide = false;
    let returnPhotoUrl = null;
    let returnPhotoConfirmed = false;
    let isVehicleLocked = false;
    let tripCompleted = false;
    let returnRewardCredited = false;
    let totalTrips = savedState.totalTrips;
    let totalDistance = savedState.totalDistance;
    let starsBalance = savedState.stars;
    let pendingRideDiscount = 0;
    try {
      pendingRideDiscount = Number(localStorage.getItem("uniloop_pending_ride_discount") || 0) > 0 ? 2 : 0;
    } catch (error) {
      pendingRideDiscount = 0;
    }
    let selectedUniversity = savedState.university;
    let studentEmail = savedState.email;
    let loggedIn = savedState.loggedIn;
    let toastTimeout = null;
    const language = "el";
    const rideHistory = savedState.rideHistory;
    const tourSteps = [
      {
        id: "welcome",
        targets: [
          { selector: "#welcome-login", copy: "Καλώς ήρθατε στο UniLoop Athens! Αποκλειστικά για φοιτητές: συνδεθείτε με το ακαδημαϊκό σας email ή επιλέξτε δοκιμαστική πρόσβαση." },
          { selector: ".welcome-onboarding", copy: "Η πλήρης ροή έχει 4 βήματα: επιλογή οχήματος, κράτηση 10 λεπτών, οδήγηση με προσωρινή στάθμευση έως 10 λεπτά, και επιστροφή με φωτογραφία." },
          { selector: "#welcome-start", copy: "Κερδίστε αστέρια με επιλέξιμη επιστροφή. Συλλέξτε 50 αστέρια για έκπτωση €2 ή προτεραιότητα αναμονής 5 λεπτών σε ώρες αιχμής." }
        ]
      },
      {
        id: "home",
        targets: [
          { selector: "#dashboard-stats", copy: "Δείτε εδώ το υπόλοιπο των αστέρων, την κατάσταση φοιτητικής συμμετοχής και τις διαθέσιμες προωθήσεις." },
          { selector: "#map-view", copy: "Πατήστε οποιοδήποτε κοντινό αυτοκίνητο στον χάρτη ή στη λίστα για να δείτε λεπτομέρειες και να το κρατήσετε για 10 λεπτά." },
          { selector: "#nearby-panel", copy: "Η λίστα δείχνει μοντέλο, απόσταση και τιμή ανά λεπτό. Μπορείτε επίσης να ανοίξετε το «Βρες το ιδανικό όχημα» και να επιλέξετε προτιμήσεις για εξατομικευμένες συστάσεις. Επιλέξτε ένα για συνέχεια." }
        ]
      },
      {
        id: "vehicle",
        targets: [
          { selector: "#reserve-button", copy: "Όταν φτάσετε στο αυτοκίνητο, πατήστε εδώ για εικονικό ξεκλείδωμα, έλεγχο του οχήματος και έναρξη της διαδρομής σας." }
        ]
      },
      {
        id: "ride",
        targets: [
          { selector: "#trip-actions", copy: "Χρειάζεστε μια σύντομη στάση; χρησιμοποιήστε την Προσωρινή στάθμευση (έως 10 λεπτά συνολικά, η χρέωση συνεχίζεται). Για επιστροφή, πατήστε Επιστροφή αυτοκινήτου." }
        ]
      },
      {
        id: "return",
        targets: [
          { selector: "#return-step-location", copy: "Σταθμεύστε σε προτεινόμενο σημείο κοντά στον προορισμό σας για να κερδίσετε μπόνους +10 αστέρια." },
          { selector: "#return-step-photo", copy: "Υποχρεωτικό βήμα: τραβήξτε καθαρή φωτογραφία όπου φαίνονται η πινακίδα και η θέση στάθμευσης. Μην χρησιμοποιείτε ιδιωτικά γκαράζ ή χώρους με περιορισμένη πρόσβαση." }
        ]
      },
      {
        id: "rewards",
        targets: [
          { selector: "#profile-stars, #summary-points-earned", copy: "Το υπόλοιπό σας αυξάνεται με επιλέξιμα σημεία επιστροφής· κάθε επιλογή προσφέρει +10 αστέρια." },
          { selector: "#reward-center", copy: "Με 50 αστέρια μπορείτε να εξαργυρώσετε έκπτωση 2 € στη διαδρομή ή προτεραιότητα αναμονής 5 λεπτών σε ώρες αιχμής." }
        ]
      }
    ];
    const currencyFormatters = {
      el: new Intl.NumberFormat("el-GR", { style: "currency", currency: "EUR" })
    };
    let tourState = null;
    let welcomeStage = 0;
    let tourSeen = savedState.tourSeen;
    let tourSkipped = savedState.tourSkipped;

    function readPersistedState() {
      const defaults = {
        loggedIn: false,
        university: "aueb",
        email: "",
        stars: 0,
        totalTrips: 0,
        totalDistance: 0,
        rideHistory: [],
        tourSeen: [],
        tourSkipped: false
      };
      try {
        const stored = JSON.parse(localStorage.getItem("uniloop_v2_state") || "{}");
        const legacySeen = JSON.parse(localStorage.getItem("uniloop_seen_pages") || "[]");
        return {
          ...defaults,
          ...stored,
          loggedIn: stored.loggedIn === true,
          university: ["aueb", "nkua", "ntua", "uniwa"].includes(stored.university) ? stored.university : defaults.university,
          email: typeof stored.email === "string" ? stored.email : defaults.email,
          stars: Number.isFinite(stored.stars) ? Math.max(0, stored.stars) : defaults.stars,
          totalTrips: Number.isFinite(stored.totalTrips) ? Math.max(0, stored.totalTrips) : defaults.totalTrips,
          totalDistance: Number.isFinite(stored.totalDistance) ? Math.max(0, stored.totalDistance) : defaults.totalDistance,
          rideHistory: Array.isArray(stored.rideHistory) ? stored.rideHistory.slice(0, 20) : [],
          tourSeen: Array.isArray(stored.tourSeen) ? stored.tourSeen.filter((pageId) => typeof pageId === "string") : Array.isArray(legacySeen) ? legacySeen : [],
          tourSkipped: typeof stored.tourSkipped === "boolean"
            ? stored.tourSkipped
            : localStorage.getItem("uniloop_tour_skipped") === "true"
        };
      } catch (error) {
        console.warn("Could not read UniLoop demo data from localStorage.", error);
        return defaults;
      }
    }

    function persistState() {
      try {
        localStorage.setItem("uniloop_v2_state", JSON.stringify({
          loggedIn,
          university: selectedUniversity,
          email: studentEmail,
          stars: starsBalance,
          totalTrips,
          totalDistance,
          rideHistory,
          tourSeen,
          tourSkipped
        }));
      } catch (error) {
        console.warn("Could not save UniLoop demo data to localStorage.", error);
      }
    }

    function readTourSeen() {
      return tourSeen;
    }

    function markTourSeen(pageId) {
      if (!tourSeen.includes(pageId)) {
        tourSeen.push(pageId);
        persistState();
      }
    }

    function isTourSkipped() {
      return tourSkipped;
    }

    function maybeStartTour(pageId) {
      if (restoredActiveRide) return;
      if (isTourSkipped() || readTourSeen().includes(pageId)) return;
      startTour(pageId);
    }

    function getTourTarget(selector) {
      const selectors = selector.split(",").map((item) => item.trim());
      for (const item of selectors) {
        const element = document.querySelector(item);
        if (element && !element.closest(".hidden") && element.offsetParent !== null) return element;
      }
      return null;
    }

    function positionTourCard(target) {
      const card = document.getElementById("coach-mark");
      const cardRect = card.getBoundingClientRect();
      const viewportWidth = window.innerWidth;
      const viewportHeight = window.innerHeight;
      const gap = 14;
      let left;
      let top;

      if (!target) {
        left = Math.max(12, (viewportWidth - cardRect.width) / 2);
        top = Math.max(12, viewportHeight - cardRect.height - 18);
      } else {
        const rect = target.getBoundingClientRect();
        if (viewportWidth - rect.right - cardRect.width - gap >= 12) {
          left = rect.right + gap;
          top = Math.max(12, rect.top);
        } else if (rect.left - cardRect.width - gap >= 12) {
          left = rect.left - cardRect.width - gap;
          top = Math.max(12, rect.top);
        } else if (rect.bottom + cardRect.height + gap <= viewportHeight - 12) {
          left = Math.max(12, Math.min(viewportWidth - cardRect.width - 12, rect.left));
          top = rect.bottom + gap;
        } else if (rect.top - cardRect.height - gap >= 12) {
          left = Math.max(12, Math.min(viewportWidth - cardRect.width - 12, rect.left));
          top = rect.top - cardRect.height - gap;
        } else {
          left = Math.max(12, (viewportWidth - cardRect.width) / 2);
          top = viewportHeight - cardRect.height - 12;
        }
      }

      card.style.left = `${left}px`;
      card.style.top = `${top}px`;
    }

    function renderTourStep() {
      if (!tourState) return;
      const step = tourSteps[tourState.stepIndex];
      const targetConfig = step.targets[tourState.targetIndex];
      const target = getTourTarget(targetConfig.selector);
      const highlight = document.getElementById("tour-highlight");
      const card = document.getElementById("coach-mark");
      card.classList.remove("hidden");
      highlight.classList.toggle("hidden", !target);

      if (target) {
        const rect = target.getBoundingClientRect();
        const padding = 5;
        highlight.style.left = `${Math.max(6, rect.left - padding)}px`;
        highlight.style.top = `${Math.max(6, rect.top - padding)}px`;
        highlight.style.width = `${rect.width + padding * 2}px`;
        highlight.style.height = `${rect.height + padding * 2}px`;
        target.scrollIntoView({ behavior: "smooth", block: "center", inline: "nearest" });
      }

      document.getElementById("coach-progress").textContent = `Βήμα ${tourState.stepIndex + 1} από ${tourSteps.length}`;
      document.getElementById("coach-copy").textContent = targetConfig.copy;
      document.getElementById("coach-title").textContent = step.id === "welcome" ? "UniLoop Αθήνα"
        : step.id === "home" ? "Αρχική & Χάρτης"
        : step.id === "vehicle" ? "Λεπτομέρειες οχήματος"
        : step.id === "ride" ? "Ενεργή διαδρομή"
        : step.id === "return" ? "Έξυπνη επιστροφή"
        : "Ανταμοιβές";
      document.getElementById("coach-next-label").textContent =
        tourState.stepIndex === tourSteps.length - 1 && tourState.targetIndex === step.targets.length - 1
          ? "Κατανοητό ✓"
          : "Επόμενο →";

      window.requestAnimationFrame(() => positionTourCard(target));
    }

    function startTour(pageId) {
      const stepIndex = tourSteps.findIndex((step) => step.id === pageId);
      if (stepIndex < 0) return;
      tourState = { stepIndex, targetIndex: 0 };
      renderTourStep();
    }

    function closeTour(markSeen = true) {
      if (tourState && markSeen) markTourSeen(tourSteps[tourState.stepIndex].id);
      tourState = null;
      document.getElementById("coach-mark").classList.add("hidden");
      document.getElementById("tour-highlight").classList.add("hidden");
    }

    function skipTour() {
      tourSkipped = true;
      persistState();
      closeTour(false);
    }

    function replayCurrentTour() {
      tourSkipped = false;
      const currentSeen = readTourSeen();
      let pageId = "home";
      if (!document.body.classList.contains("welcome-active")) {
        if (document.getElementById("summary-overlay").classList.contains("open")) pageId = "rewards";
        else if (document.getElementById("return-overlay").classList.contains("open")) pageId = "return";
        else if (document.getElementById("trip-overlay").classList.contains("open")) pageId = "ride";
        else if (document.getElementById("vehicle-sheet").classList.contains("open")) pageId = "vehicle";
        else if (document.getElementById("profile-page").classList.contains("open")) pageId = "rewards";
      } else {
        pageId = "welcome";
      }
      const filtered = currentSeen.filter((id) => id !== pageId);
      tourSeen = filtered;
      persistState();
      startTour(pageId);
    }

    function t(key, values = {}) {
      let text = messages.el[key] || key;
      Object.entries(values).forEach(([name, value]) => {
        text = text.replaceAll(`{${name}}`, value);
      });
      return text;
    }

    function applyGreekTranslations() {
      document.documentElement.lang = "el";
      document.title = t("pageTitle");
      document.querySelectorAll("[data-i18n]").forEach((element) => {
        element.textContent = t(element.dataset.i18n);
      });
      document.querySelectorAll("[data-i18n-aria]").forEach((element) => {
        element.setAttribute("aria-label", t(element.dataset.i18nAria));
      });
      document.querySelectorAll("[data-i18n-placeholder]").forEach((element) => {
        element.setAttribute("placeholder", t(element.dataset.i18nPlaceholder));
      });
    }

    const displayLabels = {
      Any: "Όλα", White: "Λευκό", Black: "Μαύρο", Silver: "Ασημί", Red: "Κόκκινο", Blue: "Μπλε", Green: "Πράσινο",
      Compact: "Μικρό", Medium: "Μεσαίο", "Large/SUV": "Μεγάλο/SUV",
      Automatic: "Αυτόματο", Manual: "Χειροκίνητο", Electric: "Ηλεκτρικό", Hybrid: "Υβριδικό", Petrol: "Βενζίνη",
      "Campus commute": "Μετακίνηση στη σχολή", "Group outing": "Ομαδική έξοδος", "Errands/Shopping": "Δουλειές/Ψώνια", "Weekend trip": "Εκδρομή Σαββατοκύριακου"
    };

    function displayLabel(value) {
      return displayLabels[value] || value;
    }

    function normalizeSearchText(value) {
      return String(value).toLowerCase().normalize("NFD").replace(/\p{M}/gu, "");
    }

    function formatCurrency(amount) {
      return currencyFormatters[language].format(amount);
    }

    function formatNumber(value, maximumFractionDigits = 0) {
      return new Intl.NumberFormat("el-GR", { maximumFractionDigits }).format(value);
    }

    function formatDistance(meters) {
      if (meters < 1000) return `${formatNumber(meters)} μ.`;
      return `${formatNumber(meters / 1000, 1)} χλμ.`;
    }

    function hasPreferences() {
      return recommendationsActive;
    }

    function buildProfile() {
      return {
        preferred_color: preferenceState.color || "Any",
        preferred_size: preferenceState.size || "Any",
        preferred_seats: preferenceState.seats || "Any",
        preferred_drive_type: preferenceState.drive || "Any",
        typical_trip_purpose: preferenceState.trip || "Campus commute",
        hourly_budget_eur: Number(preferenceState.budget),
        stars_collected: Number(starsBalance)
      };
    }

    function recomputeModelScores() {
      if (!knnModel || !recommendationsActive) {
        modelScores = {};
        return;
      }
      modelScores = knnScores(knnModel, buildProfile(), vehicles.map((vehicle) => vehicle.id));
    }

    function matchedPreferenceLabels(vehicle) {
      const labels = [];
      if (preferenceState.color && vehicle.color === preferenceState.color) labels.push(displayLabel(preferenceState.color));
      if (preferenceState.size && vehicle.size === preferenceState.size) labels.push(displayLabel(preferenceState.size));
      if (preferenceState.seats && vehicle.seats === Number(preferenceState.seats)) labels.push(`${vehicle.seats} θέσεις`);
      if (preferenceState.drive && (preferenceState.drive === "Electric" ? vehicle.fuelType === "Electric" : vehicle.transmission === preferenceState.drive)) labels.push(displayLabel(preferenceState.drive));
      return labels;
    }

    function filteredVehicles() {
      const filtered = vehicles.filter((vehicle) => {
        const matchesFilter = activeFilter === "all"
          || (activeFilter === "electric" && vehicle.electric)
          || (activeFilter === "city" && vehicle.city);
        const searchableText = [
          vehicle.name,
          vehicle.place.en,
          vehicle.place.el,
          vehicle.color,
          displayLabel(vehicle.color),
          vehicle.size,
          displayLabel(vehicle.size),
          vehicle.transmission,
          displayLabel(vehicle.transmission),
          vehicle.fuelType,
          displayLabel(vehicle.fuelType)
        ].join(" ");
        return matchesFilter && normalizeSearchText(searchableText).includes(normalizeSearchText(searchQuery));
      });
      if (hasPreferences() && knnModel && !manualSortActive) {
        return filtered.sort((first, second) => {
          const unlockDifference = Number(first.unlockStars <= starsBalance) - Number(second.unlockStars <= starsBalance);
          if (unlockDifference !== 0) return -unlockDifference;
          const scoreDifference = (modelScores[second.id]?.score || 0) - (modelScores[first.id]?.score || 0);
          return scoreDifference !== 0 ? scoreDifference : first.price - second.price;
        });
      }
      return filtered.sort((first, second) => sortMode === "price"
        ? first.price - second.price
        : second.battery - first.battery);
    }

    function renderVehicles() {
      const visibleVehicles = filteredVehicles();
      const recommendationStatus = document.getElementById("recommendation-sort-status");
      if (recommendationsActive && !manualSortActive) {
        recommendationStatus.hidden = false;
        document.getElementById("sort-price").classList.remove("active");
        document.getElementById("sort-battery").classList.remove("active");
      } else {
        recommendationStatus.hidden = true;
      }
      mapMarkers.innerHTML = "";
      vehicleList.innerHTML = "";
      const availableVehicles = visibleVehicles.filter((vehicle) => vehicle.unlockStars <= starsBalance);
      document.getElementById("map-count").textContent = `${String(availableVehicles.length).padStart(2, "0")} οχήματα`;
      document.getElementById("list-count").textContent = availableVehicles.length;
      const selectedPreferencesMatch = (vehicle) => {
        return (!preferenceState.color || vehicle.color === preferenceState.color)
          && (!preferenceState.size || vehicle.size === preferenceState.size)
          && (!preferenceState.seats || vehicle.seats === Number(preferenceState.seats))
          && (!preferenceState.drive || (preferenceState.drive === "Electric" ? vehicle.fuelType === "Electric" : vehicle.transmission === preferenceState.drive));
      };
      const unlockedForClosest = visibleVehicles.filter((vehicle) => vehicle.unlockStars <= starsBalance);
      document.getElementById("closest-note").hidden = !hasPreferences() || unlockedForClosest.some(selectedPreferencesMatch);
      if (visibleVehicles.length === 0) {
        const empty = document.createElement("p");
        empty.className = "empty-state";
        empty.textContent = t("emptyResults");
        vehicleList.append(empty);
      }
      const mapUnlocked = visibleVehicles.filter((vehicle) => vehicle.unlockStars <= starsBalance);
      const mapCars = (recommendationsActive && knnModel
        ? [...mapUnlocked].sort((first, second) => (modelScores[second.id]?.score || 0) - (modelScores[first.id]?.score || 0) || first.price - second.price)
        : [...mapUnlocked].sort((a, b) => a.distance - b.distance)).slice(0, window.innerWidth <= 430 ? 6 : 12);
      const safeMarkerPositions = window.innerWidth <= 430
        ? [[14,24],[50,24],[86,24],[14,72],[50,72],[86,72]]
        : [[10,18],[36,18],[63,18],[80,18],[10,48],[36,48],[63,48],[80,48],[10,78],[36,78],[63,78],[80,78]];
      mapCars.forEach((vehicle, markerIndex) => {
        const marker = document.createElement("button");
        marker.type = "button";
        marker.className = `map-marker${activeVehicle.id === vehicle.id && sheet.classList.contains("open") ? " selected" : ""}`;
        const [markerX, markerY] = safeMarkerPositions[markerIndex];
        marker.style.left = `${markerX}%`;
        marker.style.top = `${markerY}%`;
        marker.setAttribute("aria-label", t("tripAria", { name: vehicle.name, price: formatCurrency(vehicle.price), distance: formatDistance(vehicle.distance) }));
        marker.innerHTML = `<span class="marker-icon">${carIcon}</span><span class="marker-copy"><strong>${vehicle.name}</strong><small>${formatDistance(vehicle.distance)}</small></span>`;
        marker.addEventListener("click", () => openVehicle(vehicle.id));
        mapMarkers.append(marker);
      });

      const unlocked = visibleVehicles.filter((vehicle) => vehicle.unlockStars <= starsBalance);
      const locked = visibleVehicles.filter((vehicle) => vehicle.unlockStars > starsBalance);
      const lockedJumpButton = document.getElementById("locked-jump-button");
      lockedJumpButton.hidden = locked.length === 0;
      lockedJumpButton.textContent = `🔒 ${locked.length} κλειδωμένα οχήματα`;
      if (unlocked.length) {
        const heading = document.createElement("h3");
        heading.className = "vehicle-section-heading";
        heading.textContent = "Διαθέσιμα οχήματα";
        vehicleList.append(heading);
      }
      const modelTopUnlocked = knnModel
        ? [...unlocked].sort((first, second) => (modelScores[second.id]?.score || 0) - (modelScores[first.id]?.score || 0) || first.price - second.price).slice(0, 3).map((vehicle) => vehicle.id)
        : [];
      unlocked.forEach((vehicle) => {
        const modelResult = modelScores[vehicle.id];
        const modelRank = modelTopUnlocked.indexOf(vehicle.id);
        const isTop = hasPreferences() && knnModel && modelRank === 0;
        const isRecommended = hasPreferences() && knnModel && modelRank > 0;
        const card = document.createElement("button");
        card.type = "button";
        card.className = `vehicle-card${isTop ? " top-match" : ""}`;
        card.setAttribute("aria-label", t("viewCarAria", { name: vehicle.name }));
        const reasonTags = matchedPreferenceLabels(vehicle).map((label) => `<span class="reason-tag">${label}</span>`).join("");
        card.innerHTML = `<span class="car-thumb">${carIcon}</span><span class="car-info">
          ${hasPreferences() && knnModel ? `<span class="match-row">${isTop ? '<b class="recommendation-badge">Κορυφαία επιλογή</b>' : (isRecommended ? '<b class="recommendation-badge">Προτείνεται</b>' : '')}<b class="match-score">${Math.round(modelResult.score * 100)}% πιθανότητα κράτησης</b></span>` : ""}
          <strong>${vehicle.name}</strong>
          <span class="vehicle-attributes"><i class="color-dot" style="--color-dot:${vehicleColor(vehicle.color)}"></i>${displayLabel(vehicle.color)} · ${displayLabel(vehicle.size)} · ${vehicle.seats} θέσεις</span>
          <span>${displayLabel(vehicle.transmission)} · ${displayLabel(vehicle.fuelType)}</span>
          ${reasonTags ? `<span class="reason-tags">Ταιριάζει σε: ${reasonTags}</span>` : ""}
          ${hasPreferences() && knnModel ? `<span>${modelResult.booked} από τους ${modelResult.voters} παρόμοιους φοιτητές έκλεισαν αυτό το όχημα</span>` : ""}
          ${vehicle.electric
            ? `<span><b>● ${vehicle.battery}%</b> ${t("batteryAndWalk", { distance: formatDistance(vehicle.distance) })}</span>`
            : `<span><b>● ${vehicle.fuelLevel}%</b> καύσιμο · ${formatDistance(vehicle.distance)} με τα πόδια</span>`}
          <span class="car-battery" role="progressbar" aria-label="${vehicle.electric ? vehicle.battery : vehicle.fuelLevel}%" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${vehicle.electric ? vehicle.battery : vehicle.fuelLevel}"><i style="width:${vehicle.electric ? vehicle.battery : vehicle.fuelLevel}%"></i></span>
        </span><span class="car-price">${formatCurrency(vehicle.hourlyPrice)}<small>/ώρα</small><br>${formatCurrency(vehicle.price)}<small>/λεπτό</small></span>`;
        card.addEventListener("click", () => openVehicle(vehicle.id));
        vehicleList.append(card);
      });
      if (locked.length) {
        const heading = document.createElement("h3");
        heading.id = "locked-section";
        heading.className = "vehicle-section-heading locked-heading locked-section-heading";
        heading.textContent = "Κλειδωμένα · κερδίστε περισσότερα αστέρια";
        vehicleList.append(heading);
      }
      locked.forEach((vehicle) => {
        const card = document.createElement("button");
        card.type = "button";
        card.className = "vehicle-card locked-card";
        card.innerHTML = `<span class="car-thumb">${carIcon}</span><span class="car-info">
          <strong>${vehicle.name}</strong>
          <span class="vehicle-attributes"><i class="color-dot" style="--color-dot:${vehicleColor(vehicle.color)}"></i>${displayLabel(vehicle.color)} · ${displayLabel(vehicle.size)} · ${vehicle.seats} θέσεις</span>
          <span>${displayLabel(vehicle.transmission)} · ${displayLabel(vehicle.fuelType)}</span>
          <span class="unlock-requirement">★ Απαιτούνται ${vehicle.unlockStars} αστέρια · κερδίστε ${Math.max(0, vehicle.unlockStars - starsBalance)} ακόμη για ξεκλείδωμα</span>
        </span><span class="car-price">${formatCurrency(vehicle.hourlyPrice)}<small>/ώρα</small><br>${formatCurrency(vehicle.price)}<small>/λεπτό</small></span>`;
        card.addEventListener("click", () => showToast(`Κερδίστε ${vehicle.unlockStars - starsBalance} ακόμη αστέρια για ξεκλείδωμα του ${vehicle.name}.`));
        vehicleList.append(card);
      });
      document.getElementById("dashboard-car-count").textContent = availableVehicles.length;
    }

    document.getElementById("locked-jump-button").addEventListener("click", () => {
      document.getElementById("locked-section")?.scrollIntoView({ behavior: "smooth", block: "start" });
    });

    function vehicleColor(color) {
      const colors = { White: "#ffffff", Black: "#252525", Silver: "#aeb4b7", Red: "#c94b4b", Blue: "#4e78a8", Green: "#6f995f", Yellow: "#dec64b", Orange: "#d98745" };
      return colors[color] || "#777";
    }

    function updateMapZoom() {
      document.getElementById("map-zoom-layer").style.transform = `scale(${mapZoom})`;
      document.getElementById("map-markers-layer").style.transform = `scale(${mapZoom})`;
      document.getElementById("map-scale").textContent = `${Math.round(200 / mapZoom)} μ.`;
    }

    function changeMapZoom(amount) {
      mapZoom = Math.min(1.8, Math.max(0.8, Number((mapZoom + amount).toFixed(2))));
      updateMapZoom();
    }

    function renderRewardBalance() {
      document.getElementById("credit-count").textContent = starsBalance;
      document.getElementById("dashboard-star-count").textContent = starsBalance;
      document.getElementById("profile-stars").textContent = starsBalance;
      document.getElementById("reward-balance").textContent = `${starsBalance} αστέρια`;
      document.getElementById("redeem-discount").disabled = starsBalance < 50;
      document.getElementById("redeem-discount").disabled = starsBalance < 50 || pendingRideDiscount > 0;
      document.getElementById("redeem-priority").disabled = starsBalance < 50;
      recomputeModelScores();
      if (typeof vehicleList !== "undefined" && vehicleList) renderVehicles();
    }

    function updateStudentProfile() {
      const university = document.getElementById("university-select").selectedOptions[0].textContent;
      document.getElementById("profile-university").textContent = loggedIn
        ? `${university} · ${studentEmail || "student demo"}`
        : "Δεν έχει συνδεθεί φοιτητικός λογαριασμός";
      document.getElementById("dashboard-membership").querySelector(".stat-copy strong").textContent = loggedIn
        ? `${university} · φοιτητής`
        : "Απαιτείται ακαδημαϊκό email";
    }

    function renderHistory() {
      const historyList = document.getElementById("history-list");
      historyList.replaceChildren();
      if (rideHistory.length === 0) {
        const empty = document.createElement("p");
        empty.className = "empty-state";
        empty.textContent = t("emptyHistory");
        historyList.append(empty);
        return;
      }
      rideHistory.forEach((ride) => {
        const row = document.createElement("div");
        row.className = "profile-row";
        const detail = document.createElement("span");
        detail.textContent = `${ride.vehicle} · ${ride.date}`;
        const fare = document.createElement("span");
        fare.textContent = `${formatCurrency(ride.cost)}${ride.discount ? " · εφαρμόστηκε έκπτωση €2" : ""} · +${ride.stars} ★`;
        row.append(detail, fare);
        historyList.append(row);
      });
    }

    function openVehicle(vehicleId) {
      const vehicle = vehicles.find((item) => item.id === vehicleId);
      if (!vehicle) return;
      if (vehicle.unlockStars > starsBalance) {
        showToast(`Earn ${vehicle.unlockStars - starsBalance} more stars to unlock ${vehicle.name}.`);
        return;
      }
      activeVehicle = vehicle;
      document.getElementById("sheet-title").textContent = vehicle.name;
      document.getElementById("sheet-subtitle").textContent = `${displayLabel(vehicle.fuelType)} · ${displayLabel(vehicle.transmission)} · ${vehicle.seats} θέσεις`;
      document.getElementById("sheet-price").textContent = formatCurrency(vehicle.price);
      document.getElementById("sheet-battery").textContent = `${vehicle.battery}%`;
      document.getElementById("sheet-battery-progress").style.width = `${vehicle.battery}%`;
      const fuelLabel = document.getElementById("sheet-fuel-label");
      if (vehicle.electric) {
        fuelLabel.textContent = language === "el" ? "Μπαταρία" : "Battery";
        document.getElementById("sheet-battery").textContent = `${vehicle.battery}%`;
        document.getElementById("sheet-battery-progress").style.width = `${vehicle.battery}%`;
      } else {
        fuelLabel.textContent = language === "el" ? "Καύσιμο" : "Fuel";
        document.getElementById("sheet-battery").textContent = `${vehicle.fuelLevel}%`;
        document.getElementById("sheet-battery-progress").style.width = `${vehicle.fuelLevel}%`;
      }
      document.getElementById("sheet-distance").textContent = formatDistance(vehicle.distance);
      document.getElementById("sheet-range").textContent = `${formatNumber(vehicle.range)} χλμ.`;
      document.getElementById("reservation-car").textContent = `${vehicle.name} · ${vehicle.place.el}`;
      document.getElementById("reserve-button").disabled = vehicle.battery < 20;
      document.getElementById("reserve-button").textContent = vehicle.battery < 20 ? t("batteryTooLow") : `${t("reserveVehicle")} →`;
      sheet.classList.add("open");
      scrim.classList.add("visible");
      renderVehicles();
      window.setTimeout(() => maybeStartTour("vehicle"), 220);
    }

    function closeSheet() {
      sheet.classList.remove("open");
      scrim.classList.remove("visible");
      renderVehicles();
    }

    function showOverlay(name) {
      Object.values(overlays).forEach((overlay) => overlay.classList.remove("open"));
      overlays[name].classList.add("open");
      window.setTimeout(() => {
        if (name === "trip") maybeStartTour("ride");
        if (name === "return") maybeStartTour("return");
        if (name === "summary") maybeStartTour("rewards");
      }, 180);
    }

    function hideOverlays() {
      Object.values(overlays).forEach((overlay) => overlay.classList.remove("open"));
    }

    function showToast(message) {
      const toast = document.getElementById("toast");
      toast.textContent = message;
      toast.classList.add("visible");
      window.clearTimeout(toastTimeout);
      toastTimeout = window.setTimeout(() => toast.classList.remove("visible"), 2400);
    }

    function formatTime(totalSeconds) {
      const seconds = Math.max(0, Math.floor(totalSeconds));
      const minutes = Math.floor(seconds / 60);
      return `${String(minutes).padStart(2, "0")}:${String(seconds % 60).padStart(2, "0")}`;
    }

    function persistActiveRide() {
      try {
        if (!activeVehicle || (!reservationEndAt && !tripStartedAt)) {
          localStorage.removeItem("uniloop_active_ride");
          return;
        }
        const state = {
          phase: tripStartedAt ? "trip" : "reservation",
          vehicleId: activeVehicle.id,
          reservationEndAt,
          tripStartedAt,
          temporaryParkingUsedMs,
          temporaryParkingStartedAt: isTemporaryParking ? temporaryParkingStartedAt : 0,
          isTemporaryParking,
          returnRewardCredited,
          returning: activeRideReturning
        };
        localStorage.setItem("uniloop_active_ride", JSON.stringify(state));
      } catch (error) {
        console.warn("Could not save the active UniLoop ride.", error);
      }
    }

    function clearActiveRide() {
      reservationEndAt = 0;
      tripStartedAt = 0;
      temporaryParkingStartedAt = 0;
      temporaryParkingUsedMs = 0;
      isTemporaryParking = false;
      activeRideReturning = false;
      try { localStorage.removeItem("uniloop_active_ride"); } catch (error) {}
    }

    function startReservation() {
      if (!loggedIn) {
        showWelcome();
        showToast("Συνδεθείτε με ακαδημαϊκό email πανεπιστημίου για να κρατήσετε όχημα.");
        return;
      }
      closeSheet();
      reservationSeconds = 600;
      reservationEndAt = Date.now() + reservationSeconds * 1000;
      tripStartedAt = 0;
      persistActiveRide();
      document.getElementById("agree-parking-rules").checked = false;
      document.getElementById("start-trip").disabled = true;
      document.getElementById("res-timer").textContent = formatTime(reservationSeconds);
      showOverlay("reservation");
      window.clearInterval(reservationInterval);
      reservationInterval = window.setInterval(() => {
        reservationSeconds = Math.max(0, Math.ceil((reservationEndAt - Date.now()) / 1000));
        document.getElementById("res-timer").textContent = formatTime(reservationSeconds);
        if (reservationSeconds <= 0) cancelReservation(true);
      }, 1000);
    }

    function cancelReservation(expired = false) {
      window.clearInterval(reservationInterval);
      reservationInterval = null;
      hideOverlays();
      clearActiveRide();
      if (expired) showToast(t("reservationExpired"));
      else showToast(t("reservationCancelled"));
    }

    function startTrip() {
      if (!loggedIn) {
        showToast("Συνδεθείτε με ακαδημαϊκό email πανεπιστημίου πριν ξεκινήσετε διαδρομή.");
        return;
      }
      if (!document.getElementById("agree-parking-rules").checked) {
        showToast("Διαβάστε και αποδεχτείτε τους κανόνες στάθμευσης πριν το ξεκλείδωμα.");
        return;
      }
      window.clearInterval(reservationInterval);
      reservationInterval = null;
      resetReturnFlow();
      tripStartedAt = Date.now();
      reservationEndAt = 0;
      temporaryParkingStartedAt = 0;
      temporaryParkingUsedMs = 0;
      isTemporaryParking = false;
      tripCompleted = false;
      returnRewardCredited = false;
      activeRideReturning = false;
      persistActiveRide();
      document.getElementById("trip-car-name").textContent = activeVehicle.name;
      document.getElementById("trip-rate").textContent = formatCurrency(activeVehicle.price);
      document.getElementById("trip-status").innerHTML = `<i></i>${t("tripStatus")}`;
      document.getElementById("temporary-parking").disabled = false;
      document.getElementById("temporary-parking-countdown").hidden = true;
      showOverlay("trip");
      updateTripUI();
      window.clearInterval(tripInterval);
      tripInterval = window.setInterval(updateTripUI, 1000);
    }

    function tripElapsedSeconds() {
      return Math.max(0, Math.floor((Date.now() - tripStartedAt) / 1000));
    }

    function updateTripUI() {
      const now = Date.now();
      if (isTemporaryParking && temporaryParkingUsedMs + now - temporaryParkingStartedAt >= temporaryParkingLimitMs) {
        temporaryParkingUsedMs = temporaryParkingLimitMs;
        temporaryParkingStartedAt = 0;
        isTemporaryParking = false;
        persistActiveRide();
      }

      const elapsed = tripElapsedSeconds();
      const cost = elapsed / 60 * activeVehicle.price;
      document.getElementById("trip-cost").textContent = formatCurrency(cost);
      document.getElementById("trip-duration").textContent = formatTime(elapsed);
      const parkingLimitReached = temporaryParkingUsedMs >= temporaryParkingLimitMs;
      const parkingUsedMs = temporaryParkingUsedMs + (isTemporaryParking ? now - temporaryParkingStartedAt : 0);
      const parkingRemainingSeconds = Math.ceil(Math.max(0, temporaryParkingLimitMs - parkingUsedMs) / 1000);
      const parkingCountdown = document.getElementById("temporary-parking-countdown");
      const parkingButton = document.getElementById("temporary-parking");
      const status = document.getElementById("trip-status");
      parkingCountdown.hidden = !isTemporaryParking && !parkingLimitReached;
      document.getElementById("temporary-parking-label").textContent = t(parkingLimitReached ? "temporaryParkingTimeExhausted" : "temporaryParkingRemaining");
      document.getElementById("temporary-parking-time").textContent = formatTime(parkingRemainingSeconds);
      parkingButton.disabled = parkingLimitReached;
      parkingButton.innerHTML = `${isTemporaryParking ? "▶" : "Ⅱ"} <span>${t(parkingLimitReached ? "temporaryParkingUsed" : isTemporaryParking ? "resumeDriving" : "startTemporaryParking")}</span>`;
      status.innerHTML = `<i${isTemporaryParking || parkingLimitReached ? ' style="background:#d8aa54"' : ""}></i>${t(isTemporaryParking ? "temporaryParkingStatus" : parkingLimitReached ? "temporaryParkingLimitReached" : "tripStatus")}`;
    }

    function toggleTemporaryParking() {
      if (isTemporaryParking) {
        temporaryParkingUsedMs = Math.min(temporaryParkingLimitMs, temporaryParkingUsedMs + Date.now() - temporaryParkingStartedAt);
        temporaryParkingStartedAt = 0;
        isTemporaryParking = false;
      } else if (temporaryParkingUsedMs < temporaryParkingLimitMs) {
        temporaryParkingStartedAt = Date.now();
        isTemporaryParking = true;
      }
      persistActiveRide();
      updateTripUI();
    }

    function beginReturn() {
      if (isTemporaryParking) {
        temporaryParkingUsedMs = Math.min(temporaryParkingLimitMs, temporaryParkingUsedMs + Date.now() - temporaryParkingStartedAt);
        temporaryParkingStartedAt = 0;
        isTemporaryParking = false;
        updateTripUI();
      }
      activeRideReturning = true;
      persistActiveRide();
      document.getElementById("return-car-name").textContent = `${activeVehicle.name} · ${activeVehicle.place.el}`;
      showOverlay("return");
    }

    function setReturnStep(step) {
      const stepName = ["", "location", "photo", "lock"][step];
      document.querySelectorAll(".return-step").forEach((section) => {
        section.classList.toggle("active", section.id === `return-step-${stepName}`);
      });
      document.getElementById("return-step-count").textContent = `${step} / 3`;
    }

    function updateReturnRequirements() {
      const parkingSelection = document.getElementById("return-parking").value;
      const restrictedZone = document.getElementById("parking-zone-toggle").checked;
      const locationAllowed = parkingSelection === "public-street" && !restrictedZone;
      const hasPhoto = Boolean(returnPhotoUrl);
      const photoConfirmed = returnPhotoConfirmed;
      const belongingsConfirmed = document.getElementById("confirm-belongings").checked;
      const locationFeedback = document.getElementById("return-location-feedback");
      const zoneVerification = document.getElementById("zone-verification");
      const invalidLocation = restrictedZone || (parkingSelection && parkingSelection !== "public-street");
      locationFeedback.textContent = !parkingSelection
        ? t("parkingStatusPrompt")
        : locationAllowed ? t("parkingStatusAllowed") : t("parkingStatusInvalid");
      locationFeedback.classList.toggle("warning", Boolean(invalidLocation));
      locationFeedback.setAttribute("role", invalidLocation ? "alert" : "status");
      zoneVerification.textContent = locationAllowed
        ? "✓ Έγκυρη δημόσια θέση · προτεινόμενο σημείο: +10 ★"
        : "⚠ Ανιχνεύθηκε περιορισμένη ζώνη (κλειστός/ιδιωτικός χώρος) · Μετακινήστε το όχημα πριν ολοκληρώσετε.";
      zoneVerification.classList.toggle("valid", locationAllowed);
      zoneVerification.classList.toggle("warning", !locationAllowed);
      document.getElementById("ai-bonus-preview").hidden = !locationAllowed;
      document.getElementById("continue-to-photo").disabled = !locationAllowed;
      document.getElementById("continue-to-checklist").disabled = !(locationAllowed && hasPhoto);
      document.getElementById("lock-vehicle").disabled = !(locationAllowed && photoConfirmed && belongingsConfirmed) || isVehicleLocked;
      document.getElementById("confirm-return").disabled = !(isVehicleLocked && photoConfirmed && locationAllowed);
    }

    function resetReturnFlow() {
      if (returnPhotoUrl) URL.revokeObjectURL(returnPhotoUrl);
      returnPhotoUrl = null;
      returnPhotoConfirmed = false;
      returnRewardCredited = false;
      isVehicleLocked = false;
      document.getElementById("return-parking").value = "public-street";
      document.getElementById("parking-zone-toggle").checked = false;
      document.getElementById("return-photo").value = "";
      document.getElementById("return-photo-preview").removeAttribute("src");
      document.getElementById("return-photo-preview").classList.remove("visible");
      document.getElementById("retake-photo").hidden = true;
      document.getElementById("return-photo-feedback").textContent = t("returnPhotoRequired");
      document.getElementById("confirm-belongings").checked = false;
      document.getElementById("return-lock-status").classList.add("hidden");
      document.getElementById("stars-receipt").hidden = true;
      if (document.getElementById("discount-receipt")) document.getElementById("discount-receipt").hidden = true;
      document.getElementById("return-stars-receipt").hidden = true;
      setReturnStep(1);
      updateReturnRequirements();
    }

    function selectReturnPhoto() {
      if (returnPhotoUrl) URL.revokeObjectURL(returnPhotoUrl);
      returnPhotoUrl = null;
      const file = document.getElementById("return-photo").files[0];
      const feedback = document.getElementById("return-photo-feedback");
      const preview = document.getElementById("return-photo-preview");
      preview.removeAttribute("src");
      preview.classList.remove("visible");
      if (file && file.type.startsWith("image/")) {
        returnPhotoUrl = URL.createObjectURL(file);
        preview.src = returnPhotoUrl;
        preview.classList.add("visible");
        document.getElementById("retake-photo").hidden = false;
        feedback.textContent = t("returnPhotoSelected");
      } else {
        feedback.textContent = file ? t("returnPhotoInvalid") : t("returnPhotoRequired");
      }
      returnPhotoConfirmed = false;
      updateReturnRequirements();
    }

    function retakeReturnPhoto() {
      if (returnPhotoUrl) URL.revokeObjectURL(returnPhotoUrl);
      returnPhotoUrl = null;
      document.getElementById("return-photo").value = "";
      document.getElementById("return-photo-preview").removeAttribute("src");
      document.getElementById("return-photo-preview").classList.remove("visible");
      document.getElementById("retake-photo").hidden = true;
      returnPhotoConfirmed = false;
      document.getElementById("return-photo-feedback").textContent = t("returnPhotoRequired");
      updateReturnRequirements();
    }

    function confirmReturnPhoto() {
      if (document.getElementById("continue-to-checklist").disabled) return;
      returnPhotoConfirmed = true;
      if (!returnRewardCredited) {
        returnRewardCredited = true;
        starsBalance += 10;
        persistState();
        persistActiveRide();
        renderRewardBalance();
        const receipt = document.getElementById("return-stars-receipt");
        receipt.hidden = false;
        receipt.classList.remove("celebrate");
        void receipt.offsetWidth;
        receipt.classList.add("celebrate");
        showToast("+10 ★ προστέθηκαν!");
      }
      persistActiveRide();
      updateReturnRequirements();
      setReturnStep(3);
    }

    function lockVehicle() {
      if (document.getElementById("lock-vehicle").disabled) return;
      isVehicleLocked = true;
      document.getElementById("return-lock-status").classList.remove("hidden");
      updateReturnRequirements();
    }

    function leaveReturnFlow() {
      isVehicleLocked = false;
      activeRideReturning = false;
      persistActiveRide();
      document.getElementById("return-lock-status").classList.add("hidden");
      updateReturnRequirements();
      showOverlay("trip");
    }

    function completeTrip() {
      if (tripCompleted) return;
      if (!isVehicleLocked || !returnPhotoConfirmed
          || document.getElementById("parking-zone-toggle").checked
          || document.getElementById("return-parking").value !== "public-street") {
        showToast(t("lockRequired"));
        return;
      }
      tripCompleted = true;
      updateTripUI();
      const elapsed = tripElapsedSeconds();
      const undiscountedCost = elapsed / 60 * activeVehicle.price;
      const discountApplied = pendingRideDiscount > 0 ? Math.min(pendingRideDiscount, undiscountedCost) : 0;
      const cost = Math.max(0, undiscountedCost - discountApplied);
      const starsEarned = returnRewardCredited ? 10 : 0;
      window.clearInterval(tripInterval);
      tripInterval = null;
      totalTrips += 1;
      totalDistance += Math.max(.4, Math.round(elapsed / 90 * 10) / 10);
      document.getElementById("summary-cost").textContent = formatCurrency(Number(cost));
      document.getElementById("summary-duration").textContent = formatTime(elapsed);
      document.getElementById("summary-points-earned").textContent = `+${starsEarned}`;
      document.getElementById("summary-vehicle").textContent = activeVehicle.name;
      document.getElementById("summary-parking").textContent = document.getElementById("return-parking").selectedOptions[0].textContent;
      document.getElementById("summary-reward").textContent = starsEarned ? "Προτεινόμενο σημείο επιστροφής" : t("receiptNoReward");
      document.getElementById("stars-receipt").hidden = !starsEarned;
      document.getElementById("discount-receipt").hidden = discountApplied <= 0;
      if (discountApplied > 0) document.getElementById("discount-receipt").textContent = `Εφαρμόστηκε έκπτωση διαδρομής ${formatCurrency(discountApplied).replace(/\u00a0/g, " ")}!`;
      document.getElementById("profile-trips").textContent = totalTrips;
      document.getElementById("profile-distance").textContent = `${formatNumber(totalDistance, 1)} χλμ.`;
      const date = new Intl.DateTimeFormat("el-GR", { month: "numeric", day: "numeric", hour: "2-digit", minute: "2-digit" }).format(new Date());
      rideHistory.unshift({ vehicle: activeVehicle.name, date, cost: Number(cost.toFixed(2)), stars: starsEarned, discount: discountApplied });
      rideHistory.splice(20);
      if (discountApplied > 0) {
        pendingRideDiscount = 0;
        try { localStorage.removeItem("uniloop_pending_ride_discount"); } catch (error) {}
      }
      clearActiveRide();
      persistState();
      renderRewardBalance();
      renderHistory();
      hideOverlays();
      showOverlay("summary");
      if (returnPhotoUrl) URL.revokeObjectURL(returnPhotoUrl);
      returnPhotoUrl = null;
    }

    function renderPage(page) {
      const profilePage = document.getElementById("profile-page");
      const pages = ["map", "rewards", "garage", "profile"];
      const activePage = pages.includes(page) ? page : "map";
      document.body.classList.toggle("garage-open", activePage === "garage");
      document.getElementById("workspace").classList.toggle("dashboard-hidden", activePage !== "map");
      profilePage.classList.toggle("open", activePage === "profile" || activePage === "rewards");
      pages.forEach((name) => {
        const button = document.getElementById(`nav-${name}`);
        button.classList.toggle("active", name === activePage);
        if (name === activePage) button.setAttribute("aria-current", "page");
        else button.removeAttribute("aria-current");
      });
      if (activePage === "rewards") {
        requestAnimationFrame(() => document.querySelector(".profile-stats").scrollIntoView({ behavior: "smooth", block: "center" }));
        window.setTimeout(() => maybeStartTour("rewards"), 220);
      }
    }

    function navigateTo(page) {
      if (page === window.history.state?.uniloopPage) return;
      window.history.pushState({ uniloopPage: page }, "", `#${page}`);
      renderPage(page);
    }

    function setWelcomeStage(index) {
      welcomeStage = Math.max(0, Math.min(3, index));
      document.querySelectorAll(".welcome-stage").forEach((stage) => {
        stage.classList.toggle("active", Number(stage.dataset.stage) === welcomeStage);
      });
      document.querySelectorAll(".welcome-dot").forEach((dot) => {
        dot.classList.toggle("active", Number(dot.dataset.dot) === welcomeStage);
      });
      document.getElementById("welcome-start-label").textContent =
        welcomeStage === 3 ? "Βρείτε αυτοκίνητο →" : "Επόμενο →";
    }

    function enterApp() {
      if (!loggedIn) {
        showToast("Το UniLoop απευθύνεται σε φοιτητές. Συνδεθείτε με ακαδημαϊκό email ή επιλέξτε δοκιμαστική πρόσβαση.");
        document.getElementById("student-email").focus();
        return;
      }
      const welcome = document.getElementById("welcome-screen");
      const rules = document.getElementById("welcome-rules");
      rules.classList.remove("open");
      document.body.classList.remove("welcome-active");
      welcome.classList.add("hidden");
      window.history.pushState({ uniloopPage: "map" }, "", "#map");
      renderPage("map");
      renderRewardBalance();
      window.setTimeout(() => maybeStartTour("home"), 340);
      window.setTimeout(() => welcome.setAttribute("hidden", ""), 300);
    }

    function completeStudentSignIn(email) {
      const university = document.getElementById("university-select").value;
      const domains = {
        aueb: ["aueb.gr"],
        nkua: ["uoa.gr", "nkua.gr"],
        ntua: ["ntua.gr"],
        uniwa: ["uniwa.gr"]
      };
      const emailDomain = email.trim().toLowerCase().split("@").pop();
      const isAcademicEmail = domains[university]?.some((domain) => emailDomain === domain || emailDomain.endsWith(`.${domain}`));
      if (!isAcademicEmail) {
        showToast("Χρησιμοποιήστε ακαδημαϊκό email για το επιλεγμένο πανεπιστήμιο.");
        document.getElementById("student-email").focus();
        return;
      }
      selectedUniversity = university;
      studentEmail = email.trim();
      loggedIn = true;
      persistState();
      updateStudentProfile();
      enterApp();
    }

    function grantDemoAccess() {
      const university = document.getElementById("university-select").value;
      const demoDomains = { aueb: "aueb.gr", nkua: "uoa.gr", ntua: "ntua.gr", uniwa: "uniwa.gr" };
      document.getElementById("student-email").value = `demo.student@${demoDomains[university]}`;
      completeStudentSignIn(document.getElementById("student-email").value);
    }

    function openRules() {
      closeTour(true);
      showOverlay("rules");
    }

    function redeemReward(rewardId) {
      if (starsBalance < 50) {
        showToast("Χρειάζεστε 50 ★ για εξαργύρωση.");
        return;
      }
      if (rewardId === "ride-discount" && pendingRideDiscount > 0) {
        showToast("Μια έκπτωση διαδρομής €2 είναι ήδη σε ισχύ.");
        return;
      }
      starsBalance -= 50;
      if (rewardId === "ride-discount") {
        pendingRideDiscount = 2;
        try { localStorage.setItem("uniloop_pending_ride_discount", "2"); } catch (error) {}
      }
      const label = rewardId === "ride-discount" ? "Έκπτωση διαδρομής €2" : "Προτεραιότητα αναμονής 5 λεπτών";
      persistState();
      renderRewardBalance();
      showToast(`${label} εξαργυρώθηκε με 50 ★.`);
    }

    function resetDemoData() {
      window.clearInterval(reservationInterval);
      window.clearInterval(tripInterval);
      reservationInterval = null;
      tripInterval = null;
      clearActiveRide();
      closeSheet();
      resetReturnFlow();
      hideOverlays();
      tourState = null;
      tourSeen = [];
      tourSkipped = false;
      loggedIn = false;
      selectedUniversity = "aueb";
      studentEmail = "";
      starsBalance = 0;
      pendingRideDiscount = 0;
      try { localStorage.removeItem("uniloop_pending_ride_discount"); } catch (error) {}
      totalTrips = 0;
      totalDistance = 0;
      rideHistory.splice(0);
      document.getElementById("university-select").value = selectedUniversity;
      document.getElementById("student-email").value = "";
      document.getElementById("profile-trips").textContent = "0";
      document.getElementById("profile-distance").textContent = "0 χλμ.";
      document.getElementById("welcome-rules").classList.remove("open");
      document.getElementById("coach-mark").classList.add("hidden");
      document.getElementById("tour-highlight").classList.add("hidden");
      document.body.classList.remove("garage-open");
      document.getElementById("workspace").classList.remove("dashboard-hidden");
      renderRewardBalance();
      renderHistory();
      updateStudentProfile();
      persistState();
      showWelcome();
      setWelcomeStage(0);
      window.history.replaceState({ uniloopPage: "welcome" }, "", "#welcome");
      showToast("Τα δεδομένα επίδειξης επανήλθαν.");
    }

    function showWelcome() {
      const welcome = document.getElementById("welcome-screen");
      welcome.removeAttribute("hidden");
      welcome.classList.remove("hidden");
      document.body.classList.add("welcome-active");
    }

    function restoreActiveRide() {
      if (!loggedIn) return;
      let saved;
      try {
        saved = JSON.parse(localStorage.getItem("uniloop_active_ride") || "null");
      } catch (error) {
        clearActiveRide();
        return;
      }
      if (!saved || typeof saved !== "object" || !vehicles.some((vehicle) => vehicle.id === saved.vehicleId)) {
        clearActiveRide();
        return;
      }
      const vehicle = vehicles.find((item) => item.id === saved.vehicleId);
      if (!vehicle) {
        clearActiveRide();
        return;
      }
      activeVehicle = vehicle;
      if (saved.phase === "reservation") {
        const endAt = Number(saved.reservationEndAt);
        if (!Number.isFinite(endAt) || endAt <= 0) {
          clearActiveRide();
          return;
        }
        reservationSeconds = Math.max(0, Math.ceil((endAt - Date.now()) / 1000));
        if (reservationSeconds <= 0) {
          clearActiveRide();
          showToast(t("reservationExpired"));
          return;
        }
        reservationEndAt = endAt;
        tripStartedAt = 0;
        document.getElementById("agree-parking-rules").checked = false;
        document.getElementById("start-trip").disabled = true;
        document.getElementById("res-timer").textContent = formatTime(reservationSeconds);
        document.getElementById("reservation-car").textContent = `${vehicle.name} · ${vehicle.place.el}`;
        restoredActiveRide = true;
        showOverlay("reservation");
        window.clearInterval(reservationInterval);
        reservationInterval = window.setInterval(() => {
          reservationSeconds = Math.max(0, Math.ceil((reservationEndAt - Date.now()) / 1000));
          document.getElementById("res-timer").textContent = formatTime(reservationSeconds);
          if (reservationSeconds <= 0) cancelReservation(true);
        }, 1000);
      } else if (saved.phase === "trip") {
        const startedAt = Number(saved.tripStartedAt);
        if (!Number.isFinite(startedAt) || startedAt <= 0) {
          clearActiveRide();
          return;
        }
        tripStartedAt = startedAt;
        reservationEndAt = 0;
        temporaryParkingUsedMs = Number.isFinite(Number(saved.temporaryParkingUsedMs))
          ? Math.min(temporaryParkingLimitMs, Math.max(0, Number(saved.temporaryParkingUsedMs))) : 0;
        temporaryParkingStartedAt = saved.isTemporaryParking ? Number(saved.temporaryParkingStartedAt) : 0;
        isTemporaryParking = saved.isTemporaryParking === true && Number.isFinite(temporaryParkingStartedAt) && temporaryParkingStartedAt > 0;
        if (!isTemporaryParking) temporaryParkingStartedAt = 0;
        returnRewardCredited = saved.returnRewardCredited === true;
        activeRideReturning = false;
        tripCompleted = false;
        resetReturnFlow();
        returnRewardCredited = saved.returnRewardCredited === true;
        document.getElementById("trip-car-name").textContent = activeVehicle.name;
        document.getElementById("trip-rate").textContent = formatCurrency(activeVehicle.price);
        document.getElementById("trip-status").innerHTML = `<i></i>${t("tripStatus")}`;
        document.getElementById("temporary-parking").disabled = false;
        restoredActiveRide = true;
        showOverlay("trip");
        updateTripUI();
        window.clearInterval(tripInterval);
        tripInterval = window.setInterval(updateTripUI, 1000);
        persistActiveRide();
      } else {
        clearActiveRide();
      }
    }

    function openProfile() {
      closeSheet();
      navigateTo("profile");
    }

    function showMap() {
      renderPage("map");
      window.history.replaceState({ uniloopPage: "map" }, "", "#map");
    }

    document.getElementById("reserve-button").addEventListener("click", startReservation);
    document.getElementById("close-sheet").addEventListener("click", closeSheet);
    document.getElementById("cancel-sheet").addEventListener("click", closeSheet);
    scrim.addEventListener("click", closeSheet);
    document.getElementById("start-trip").addEventListener("click", startTrip);
    document.getElementById("agree-parking-rules").addEventListener("change", (event) => {
      document.getElementById("start-trip").disabled = !event.currentTarget.checked;
    });
    document.getElementById("cancel-reservation").addEventListener("click", () => cancelReservation());
    document.getElementById("temporary-parking").addEventListener("click", toggleTemporaryParking);
    document.getElementById("return-vehicle").addEventListener("click", beginReturn);
    document.getElementById("return-parking").addEventListener("change", updateReturnRequirements);
    document.getElementById("parking-zone-toggle").addEventListener("change", updateReturnRequirements);
    document.getElementById("continue-to-photo").addEventListener("click", () => {
      if (!document.getElementById("continue-to-photo").disabled) setReturnStep(2);
    });
    document.getElementById("return-photo").addEventListener("change", selectReturnPhoto);
    document.getElementById("retake-photo").addEventListener("click", retakeReturnPhoto);
    document.getElementById("continue-to-checklist").addEventListener("click", confirmReturnPhoto);
    document.getElementById("back-to-location").addEventListener("click", () => setReturnStep(1));
    document.getElementById("confirm-belongings").addEventListener("change", updateReturnRequirements);
    document.getElementById("lock-vehicle").addEventListener("click", lockVehicle);
    document.getElementById("confirm-return").addEventListener("click", completeTrip);
    document.getElementById("back-to-photo").addEventListener("click", () => {
      isVehicleLocked = false;
      document.getElementById("return-lock-status").classList.add("hidden");
      setReturnStep(2);
      updateReturnRequirements();
    });
    document.getElementById("back-to-trip").addEventListener("click", leaveReturnFlow);
    document.getElementById("back-to-map").addEventListener("click", () => { hideOverlays(); showMap(); });
    document.querySelectorAll("[data-close=reservation]").forEach((button) => button.addEventListener("click", () => cancelReservation()));
    document.getElementById("profile-button").addEventListener("click", openProfile);
    document.getElementById("nav-profile").addEventListener("click", openProfile);
    document.getElementById("nav-rewards").addEventListener("click", () => navigateTo("rewards"));
    document.getElementById("nav-garage").addEventListener("click", () => navigateTo("garage"));
    document.getElementById("nav-map").addEventListener("click", () => navigateTo("map"));
    document.getElementById("nav-rules").addEventListener("click", openRules);
    document.getElementById("nav-rules-desktop").addEventListener("click", openRules);
    document.getElementById("rules-close").addEventListener("click", hideOverlays);
    document.getElementById("rules-done").addEventListener("click", hideOverlays);
    overlays.rules.addEventListener("click", (event) => {
      if (event.target === overlays.rules) hideOverlays();
    });
    document.getElementById("help-tour").addEventListener("click", replayCurrentTour);
    document.getElementById("coach-skip").addEventListener("click", skipTour);
    document.getElementById("coach-next").addEventListener("click", () => {
      if (!tourState) return;
      const step = tourSteps[tourState.stepIndex];
      if (tourState.targetIndex < step.targets.length - 1) {
        tourState.targetIndex += 1;
        renderTourStep();
        return;
      }
      const finishedPage = step.id;
      closeTour(true);
      if (finishedPage === "welcome") enterApp();
    });
    document.getElementById("dashboard-stars").addEventListener("click", () => navigateTo("rewards"));
    document.getElementById("dashboard-membership").addEventListener("click", openProfile);
    document.getElementById("dashboard-vehicles").addEventListener("click", () => navigateTo("garage"));
    document.getElementById("welcome-start").addEventListener("click", () => {
      if (welcomeStage < 3) setWelcomeStage(welcomeStage + 1);
      else enterApp();
    });
    document.querySelectorAll(".welcome-dot").forEach((dot) => {
      dot.addEventListener("click", () => setWelcomeStage(Number(dot.dataset.dot)));
    });
    document.getElementById("welcome-skip").addEventListener("click", () => {
      skipTour();
      if (loggedIn) enterApp();
    });
    document.getElementById("student-registration").addEventListener("submit", (event) => {
      event.preventDefault();
      completeStudentSignIn(document.getElementById("student-email").value);
    });
    document.getElementById("demo-access").addEventListener("click", grantDemoAccess);
    document.getElementById("university-select").addEventListener("change", (event) => {
      selectedUniversity = event.currentTarget.value;
      persistState();
      updateStudentProfile();
    });
    document.getElementById("sort-price").addEventListener("click", () => {
      sortMode = "price";
      manualSortActive = true;
      document.getElementById("sort-price").classList.add("active");
      document.getElementById("sort-battery").classList.remove("active");
      document.getElementById("recommendation-sort-status").hidden = true;
      renderVehicles();
    });
    document.getElementById("sort-battery").addEventListener("click", () => {
      sortMode = "battery";
      manualSortActive = true;
      document.getElementById("sort-battery").classList.add("active");
      document.getElementById("sort-price").classList.remove("active");
      document.getElementById("recommendation-sort-status").hidden = true;
      renderVehicles();
    });
    document.querySelectorAll("[data-preference]").forEach((button) => {
      button.addEventListener("click", () => {
        const key = button.dataset.preference;
        preferenceState[key] = button.dataset.value;
        document.querySelectorAll(`[data-preference="${key}"]`).forEach((chip) => chip.classList.toggle("active", chip === button));
        recommendationsActive = true;
        manualSortActive = false;
        document.getElementById("sort-price").classList.remove("active");
        document.getElementById("sort-battery").classList.remove("active");
        recomputeModelScores();
        renderVehicles();
      });
    });
    document.getElementById("budget-slider").addEventListener("input", (event) => {
      preferenceState.budget = Number(event.target.value);
      document.getElementById("budget-value").textContent = event.target.value;
      recommendationsActive = true;
      manualSortActive = false;
      document.getElementById("sort-price").classList.remove("active");
      document.getElementById("sort-battery").classList.remove("active");
      recomputeModelScores();
      renderVehicles();
    });
    document.getElementById("clear-preferences").addEventListener("click", () => {
      Object.assign(preferenceState, { color: "", size: "", seats: "", drive: "", trip: "Campus commute", budget: 20 });
      document.getElementById("budget-slider").value = "20";
      document.getElementById("budget-value").textContent = "20";
      recommendationsActive = false;
      manualSortActive = false;
      modelScores = {};
      document.getElementById("sort-price").classList.toggle("active", sortMode === "price");
      document.getElementById("sort-battery").classList.toggle("active", sortMode === "battery");
      document.getElementById("recommendation-sort-status").hidden = true;
      document.querySelectorAll("[data-preference]").forEach((chip) => {
        chip.classList.toggle("active", chip.dataset.preference === "trip"
          ? chip.dataset.value === "Campus commute"
          : chip.dataset.value === "");
      });
      renderVehicles();
    });
    document.getElementById("redeem-discount").addEventListener("click", () => redeemReward("ride-discount"));
    document.getElementById("redeem-priority").addEventListener("click", () => redeemReward("waitlist-priority"));
    document.getElementById("reset-demo").addEventListener("click", resetDemoData);
    document.getElementById("welcome-rules-open").addEventListener("click", () => document.getElementById("welcome-rules").classList.add("open"));
    document.getElementById("welcome-rules-close").addEventListener("click", () => document.getElementById("welcome-rules").classList.remove("open"));
    document.getElementById("welcome-rules").addEventListener("click", (event) => {
      if (event.target === event.currentTarget) event.currentTarget.classList.remove("open");
    });
    document.getElementById("home-button").addEventListener("click", showMap);
    document.getElementById("campus-button").addEventListener("click", () => showToast(t("campusToast")));
    document.getElementById("locate-button").addEventListener("click", () => showToast(t("locationToast")));
    document.getElementById("zoom-in").addEventListener("click", () => changeMapZoom(.15));
    document.getElementById("zoom-out").addEventListener("click", () => changeMapZoom(-.15));
    document.getElementById("search-input").addEventListener("input", (event) => {
      searchQuery = event.target.value.trim();
      renderVehicles();
    });
    document.querySelectorAll(".filter-button").forEach((button) => {
      button.addEventListener("click", () => {
        activeFilter = button.dataset.filter;
        document.querySelectorAll(".filter-button").forEach((filterButton) => filterButton.classList.toggle("active", filterButton === button));
        renderVehicles();
      });
    });
    document.addEventListener("keydown", (event) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        document.getElementById("search-input").focus();
      }
      if (event.key === "Escape") {
        if (document.getElementById("welcome-rules").classList.contains("open")) {
          document.getElementById("welcome-rules").classList.remove("open");
        } else if (overlays.rules.classList.contains("open")) {
          hideOverlays();
        } else if (overlays.reservation.classList.contains("open")) cancelReservation();
        else if (sheet.classList.contains("open")) closeSheet();
        else if (document.getElementById("profile-page").classList.contains("open") || document.body.classList.contains("garage-open")) showMap();
      }
    });
    if (loggedIn) {
      document.body.classList.remove("welcome-active");
      document.getElementById("welcome-screen").setAttribute("hidden", "");
      window.history.replaceState({ uniloopPage: "map" }, "", "#map");
    } else {
      window.history.replaceState({ uniloopPage: "welcome" }, "", "#welcome");
    }
    window.addEventListener("popstate", (event) => {
      if (event.state?.uniloopPage === "welcome") showWelcome();
      else renderPage(event.state?.uniloopPage || "map");
    });
    window.addEventListener("resize", () => {
      if (tourState) renderTourStep();
    });
    applyGreekTranslations();
    document.getElementById("university-select").value = selectedUniversity;
    document.getElementById("profile-trips").textContent = totalTrips;
    document.getElementById("profile-distance").textContent = `${formatNumber(totalDistance, 1)} χλμ.`;
    renderRewardBalance();
    renderHistory();
    updateStudentProfile();
    updateMapZoom();
    restoreActiveRide();
    window.setTimeout(() => maybeStartTour(loggedIn ? "home" : "welcome"), 500);
    renderVehicles();

    fetch("model/uniloop_knn.json")
      .then((response) => {
        if (!response.ok) throw new Error(`Model request failed (${response.status})`);
        return response.json();
      })
      .then((model) => {
        knnModel = model;
        modelStatus = "ready";
        document.getElementById("model-status").textContent = "";
        document.getElementById("model-status").classList.add("loaded");
        recomputeModelScores();
        const vehicleIds = vehicles.map((vehicle) => vehicle.id);
        let allExamplesPassed = true;
        (model.example_new_profiles || []).forEach((example) => {
          const recomputed = knnScores(model, example.profile, vehicleIds);
          Object.entries(example.expected_scores || {}).forEach(([vehicleId, expected]) => {
            if (!recomputed[vehicleId] || Math.abs(recomputed[vehicleId].score - expected) > 1e-6) allExamplesPassed = false;
          });
        });
        if (allExamplesPassed) console.log("UniLoop model check passed");
        else console.error("UniLoop model check failed");
        renderVehicles();
      })
      .catch((error) => {
        knnModel = null;
        modelStatus = "error";
        modelScores = {};
        document.getElementById("model-status").classList.remove("loaded");
        document.getElementById("model-status").textContent = `Σφάλμα μοντέλου: ${error.message}. Οι συστάσεις δεν είναι διαθέσιμες· ενεργή είναι η κανονική ταξινόμηση τιμών.`;
        console.error("UniLoop model failed to load", error);
        renderVehicles();
      });
