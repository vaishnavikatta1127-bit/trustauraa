// Local Storage Database Module
const DB = {
  ircsBloodBanks: [
    // Andhra Pradesh
    {state:'Andhra Pradesh',name:'Ananthpur',contact:'Dr.E.Shankar Goud',phone:'08554-246344, 9666629797',email:'ircsbloodbank.anantapur@gmail.com',address:'IRCS Blood Centre, Govt. G Hospital Compound, Opp. Chenakesava Temple, TadipatriBus stand, Old Town Ananthapuram -515005'},
    {state:'Andhra Pradesh',name:'Bhimavaram',contact:'Dr. E.Naveen',phone:'9666771911',email:'ircsbvrmbloodcentre@gmail.com',address:'#6/94/5, Near Punchyath Office, Rayalam, Bhimavaram, West Godavari District 534208'},
    {state:'Andhra Pradesh',name:'Chittoor',contact:'Dr.S.N.Jaya Sankar',phone:'8374908091, 8500201828',email:'Ircschittoor@gmail.com',address:'District Govt. Head quarters, Hospital Campus, Chittoor'},
    {state:'Andhra Pradesh',name:'Eluru',contact:'Dr.R.S.R.K.Vara Prasad',phone:'9440189333',email:'redcrosseluru@gmail.com',address:'Government Hospital Compound, Eluru, AP'},
    {state:'Andhra Pradesh',name:'Guntur',contact:'S.Chalapathi',phone:'9505540341',email:'redcrossguntur@yahoo.co.in',address:'RedCross Blood Bank, IRCS, Zillapartishath Compound, Guntur'},
    {state:'Andhra Pradesh',name:'Kakinada',contact:'Dr.P.Durga Raju',phone:'9848424389',email:'redcrossbloodbank@yahoo.com',address:'Red Cross Building, Red Cross Street, Gandhi Nager, Kakinada'},
    {state:'Andhra Pradesh',name:'Vijayawada',contact:'Dr.G.Samaram',phone:'8977008540',email:'Ircskrishna@gmail.com',address:'IRCS Blood Bank-Vijayawada, Gandhi Nagar, G.S Raju Street D.No:#26-5-5, Red Cross Building, Vijayawada-520003'},
    {state:'Andhra Pradesh',name:'Visakhapatnam',contact:'Mr. P.Ravi Kumar',phone:'8331018934',email:'secretaryvspredcross@gmail.com',address:'Red Cross Building, Near Zillparishath Office, Maharanipet Visakhapatnam-530002'},
    // Bihar
    {state:'Bihar',name:'Bhojpur',contact:'Sr. Bibha Kumari',phone:'9934041541',email:'ircsbhojpur14@rediffmail.com',address:'District Branch, Red Cross Bhawan, South Ramana Road, Bhojpur, (Ara) – 802301'},
    {state:'Bihar',name:'Motihari',contact:'Shri Shriprakash Chaudhary',phone:'9431233403',email:'shreeprakash.chowdhary@gmail.com',address:'Indian Red Cross Society, District Branch East Champaran, Red Cross Bhawan Hospital Road Motihari – 845401'},
    {state:'Bihar',name:'Patna',contact:'Dr. S.K Srivastava',phone:'9431089524',email:'biharircs@gmail.com',address:'Red Cross Blood Bank, Indian Red Cross Society, Bihar State Branch, Red Cross Bhawan, North of Gandhi Maidan, Patna – 800001'},
    // Chhattisgarh
    {state:'Chhattisgarh',name:'Durg',contact:'Dr. Gigyasha Kand',phone:'8103071304',email:'',address:'Indian Red Cross Blood Bank, District Hospital Premises Durg, Chhattisgarh - 491001'},
    {state:'Chhattisgarh',name:'Raipur',contact:'DR. SATYANARAYAN PANDEY',phone:'9755549529, 07712880111',email:'redcrossbloodbank2008@gmail.com',address:'DKS SUPER SPECIALITY HOSPITAL PREMISES, NEAR SHASTRI CHOWK, G.E. ROAD RAIPUR CG 492201'},
    // Delhi
    {state:'Delhi',name:'NHQ',contact:'Dr. Vanshree Singh',phone:'011-23711551, 011-23359338',email:'vanshrees@indianredcross.org',address:'1 Red Cross Road Delhi-110001'},
    // Gujarat
    {state:'Gujarat',name:'Ahmedabad',contact:'Dr. Vishvas Amin, Dr. Jhalak Patel',phone:'9099917781, 9727745507',email:'redcross.ahmedabad@gmail.com',address:'Kiran Chudgar Ahmedabad Red Cross Shatabdi Bhavan, Vrundavam Park, Sherdil Red Cross Marg, Ahmedabad-380009'},
    {state:'Gujarat',name:'Vadodara',contact:'Dr. Doly Gohel',phone:'7874595553',email:'ircsvadodara@gmail.com',address:'Red Cross Blood Centre, First Floor, Behind Railway Station, Alkapuri, Vadodara'},
    {state:'Gujarat',name:'Rajkot',contact:'Dr Dipak Narola',phone:'8866871717',email:'rajkot_ircs@yahoo.co.in',address:'Red Cross Blood Bank, Red Cross Building, 1st Floor, Suchak road, Kundaliya College, Rajkot'},
    // Haryana
    {state:'Haryana',name:'Panipat',contact:'Dr. Pooja Singal',phone:'9034009006',email:'rcbbpnp21@gmail.com',address:'Red Cross Bhawan, G.T. Road, Panipat'},
    // Jharkhand
    {state:'Jharkhand',name:'Ranchi',contact:'Dr Sushil',phone:'9661487725, 9431352561',email:'drsushilkumar123@gmail.com',address:'The Head of Department Blood Bank Red Cross Society, Sadar Hospital, Morabadi, Ranchi-834008, Jharkhand'},
    // Karnataka
    {state:'Karnataka',name:'Bengaluru',contact:'Dr. Sunil V. Nayak',phone:'9035068435, 9902859859',email:'ircakarnataka@yahoo.in',address:'No.26, Red Cross Bhavan, 1st Floor, Race Course Road, Bengaluru 560001'},
    {state:'Karnataka',name:'Mangalore',contact:'Dr Sukesh Maria Arathi soans',phone:'9902310329, 9743984986',email:'bbircsdkd@gmail.com',address:'Govt. Lady Goschen Hospital Premises, Mangalore'},
    {state:'Karnataka',name:'Shimoga',contact:'Dr. S. Dinakar',phone:'9448337607',email:'rcsbb.shimoga@gmail.com',address:'Red Cross Sanjeevini blood center J P N Road 1st Cross Shimoga 577201'},
    // Madhya Pradesh
    {state:'Madhya Pradesh',name:'Bhopal',contact:'Dr.O.P.Shrivastava',phone:'9303132652',email:'mpredcrossbhopal@gmail.com',address:'Red Cross Blood Bank, Red Cross Hospital Campus, Shivaji Nagar, Bhopal'},
    {state:'Madhya Pradesh',name:'Indore',contact:'Dr.Radhika Rathi',phone:'9993636700',email:'dr.radhikaredcross01@gmail.com',address:'Indian Red Cross Society, Blood Bank, Chawani Hatt Maidan, Near Agarwal Kanya Vidhyalaya, Indore'},
    {state:'Madhya Pradesh',name:'Gwalior',contact:'Dr.Ravi Shanker Gupta',phone:'9893458696',email:'indianredcross.4@gmail.com',address:'Red Cross Bhawan, Near Dr.Kaul Hospital, Kampoo, Gwalior'},
    // Maharashtra
    {state:'Maharashtra',name:'Mumbai',contact:'Dr. N. K. Naidu',phone:'9819424404',email:'narinder.naidu@yahoo.com',address:'141, S. B. S. Road, Town Hall Compound, Mumbai-400001'},
    {state:'Maharashtra',name:'Pune',contact:'',phone:'',email:'',address:'IRCS Blood Bank Pune'},
    {state:'Maharashtra',name:'Kolhapur',contact:'Dr. Akshata Ravindra Pawar',phone:'9923138264',email:'rsbbkop@gmail.com',address:'Collector Office Road, Nagala Park, Kolhapur'},
    // Odisha
    {state:'Odisha',name:'Bhubaneswar',contact:'Dr Raghunath Behura',phone:'9437014070',email:'ircsosb@gmail.com',address:'Red Cross Regional blood centre Red Cross Bhawan, Bhubaneswar'},
    {state:'Odisha',name:'Cuttack',contact:'Dr. Chandrika Prasad Das',phone:'9437016151',email:'crcbb.ctc@gmail.com',address:'Near BOSE (Engineering School), Po: Mangalabag, Dist: Cuttack – 753007'},
    // Punjab
    {state:'Punjab',name:'Ludhiana',contact:'Dr Manvi Gupta',phone:'0161-2441257',email:'rcbbldh@gmail.com',address:'Red cross bhawan, The mall, Ludhiana. Pin 141001'},
    // Tamil Nadu
    {state:'Tamil Nadu',name:'Chennai',contact:'Dr.P.Yogeshwaran',phone:'9444441898',email:'bloodcentre@ircstnb.org',address:'Blood Centre, Indian Red Cross Society, TN Branch, No.32/50, Red Cross Road, Egmore, Chennai – 600008'},
    {state:'Tamil Nadu',name:'Thanjavur',contact:'Dr. V. Varadarajan',phone:'9489278333',email:'ircsbb.thanjavur@gmail.com',address:'43, Medical College Road, Thanjavur – 613007'},
    // Telangana
    {state:'Telangana',name:'Hyderabad-Vidyanagar',contact:'Dr.K.PITCHI REDDY',phone:'7032888001, 040-27633087',email:'redcross_bloodbank@yahoo.com',address:'Red Cross Blood Center, #1-9-310, Vidyanagar, street no:14, Achyuthreddy marg, Hyderabad, Telangana-500044'},
    {state:'Telangana',name:'Warangal',contact:'Dr. J. Kishan Rao',phone:'82473 14427, 0870-2456765',email:'ircshnk@gmail.com',address:'#2-7-941, Opposite: District Collectorate, Subedari, Hanumakonda District Telangana-506001'},
    {state:'Telangana',name:'Karimnagar',contact:'Dr. M. Laxminarsimha Reddy',phone:'9949518963, 0878-2970077',email:'redcrossknr2007@gmail.com',address:'IRCS Blood Centre #4-1-22, Near SBI Main Branch, Osmanpura Karimnagar'}
  ],
  
  init() {
    let stored = localStorage.getItem('thalCareDB');
    if (!stored) {
      localStorage.setItem('thalCareDB', JSON.stringify({
        donors: this.ircsBloodBanks,
        medicines: [],
        transfusions: [],
        hemoglobin: [],
        appointments: [],
        reports: []
      }));
    } else {
      const data = JSON.parse(stored);
      if (!data.donors || data.donors.length === 0) {
        data.donors = this.ircsBloodBanks;
      }
      data.medicines = data.medicines || [];
      data.transfusions = data.transfusions || [];
      data.hemoglobin = data.hemoglobin || [];
      data.appointments = data.appointments || [];
      data.reports = data.reports || [];
      localStorage.setItem('thalCareDB', JSON.stringify(data));
    }
  },
  
  getData() {
    return JSON.parse(localStorage.getItem('thalCareDB') || '{}');
  },
  
  saveData(data) {
    localStorage.setItem('thalCareDB', JSON.stringify(data));
  },
  
  getDonors(state) {
    const db = this.getData();
    const donors = db.donors || this.ircsBloodBanks || [];
    if (!state) return donors;
    return donors.filter(d => d.state === state);
  },
  
  addMedicine(med) {
    const db = this.getData();
    med.id = Date.now();
    db.medicines.push(med);
    this.saveData(db);
    return med;
  },
  
  getMedicines() {
    const db = this.getData();
    return db.medicines;
  },
  
  addTransfusion(tx) {
    const db = this.getData();
    tx.id = Date.now();
    db.transfusions.push(tx);
    this.saveData(db);
    return tx;
  },
  
  getTransfusions() {
    const db = this.getData();
    return db.transfusions;
  },
  
  addHemoglobin(hb) {
    const db = this.getData();
    hb.id = Date.now();
    db.hemoglobin.push(hb);
    this.saveData(db);
    return hb;
  },
  
  getHemoglobin() {
    const db = this.getData();
    return db.hemoglobin.sort((a, b) => new Date(b.date_recorded) - new Date(a.date_recorded));
  },
  
  addAppointment(appt) {
    const db = this.getData();
    appt.id = Date.now();
    db.appointments.push(appt);
    this.saveData(db);
    return appt;
  },
  
  getAppointments() {
    const db = this.getData();
    return db.appointments.sort((a, b) => new Date(a.appointment_date) - new Date(b.appointment_date));
  },

  addReport(report) {
    const db = this.getData();
    report.id = Date.now();
    db.reports = db.reports || [];
    db.reports.push(report);
    this.saveData(db);
    return report;
  },

  getReports() {
    const db = this.getData();
    return (db.reports || []).sort((a, b) => new Date(b.uploaded_at) - new Date(a.uploaded_at));
  }
};

//Initialize database
DB.init();
