import type { Word } from '../types'

const common = [
  'the','cat','dog','sun','run','car','bus','sky','sea','key',
  'book','tree','time','home','road','food','milk','fire','rain','snow',
  'apple','house','water','music','world','school','friend','river','ocean','cloud',
  'bread','butter','sugar','salt','coffee','cheese','meat','fish','fruit','lemon',
  'orange','banana','cherry','grape','melon','peach','plum','berry','nut','seed',
  'phone','table','chair','window','door','floor','wall','roof','garden','street',
  'family','mother','father','brother','sister','uncle','aunt','cousin','son','daughter',
  'morning','evening','night','noon','midnight','sunrise','sunset','today','tomorrow','yesterday',
  'happy','sad','angry','calm','brave','smart','kind','funny','quiet','loud',
  'sport','football','hockey','tennis','swimming','running','jumping','game','team','player',
  'nature','forest','field','meadow','mountain','hill','lake','pond','beach','island',
  'spring','summer','autumn','winter','weather','storm','wind','thunder','lightning','fog',
  'apartment','room','kitchen','bedroom','hallway','balcony','stairs','ceiling','corner','closet',
  'shop','market','pharmacy','hospital','library','museum','theater','cinema','station','airport',
  'train','plane','ship','bicycle','subway','taxi','ticket','travel','journey','trip',
]

const programming = [
  'bug','code','loop','array','class','method','object','module','file','server',
  'client','request','response','token','key','login','session','string','number','buffer',
  'cache','stream','process','socket','port','domain','browser','engine','build','package',
  'version','release','deploy','update','patch','error','debug','test','check','compiler',
  'runtime','parser','lexer','function','argument','parameter','return','call','recursion','iterator',
  'generator','closure','context','component','template','style','markup','layout','animation','transition',
  'event','handler','listener','algorithm','structure','list','stack','queue','tree','graph',
  'table','index','hash','database','data','record','field','row','column','relation',
  'schema','migration','query','select','filter','sort','group','join','transaction','lock',
  'interface','library','framework','platform','service','microservice','container','orchestrator','cluster','node',
  'protocol','network','route','gateway','proxy','balancer','storage','bus','queue','channel',
  'security','encryption','hashing','authentication','authorization','certificate','signature','vulnerability','attack','defense',
  'performance','optimization','profiling','load','scaling','resilience','redundancy','monitoring','logging','metric',
  'developer','programmer','architect','tester','analyst','manager','team','sprint','backlog','release',
  'frontend','backend','fullstack','devops','pipeline','repository','commit','branch','merge','conflict',
  'microsoft','google','amazon','facebook','netflix','spotify','twitter','github','gitlab','docker',
]

const medical = [
  'blood','heart','lungs','liver','kidney','brain','nerve','bone','muscle','skin',
  'virus','bacteria','microbe','fungus','infection','immunity','antibody','vaccine','serum','shot',
  'pharmacy','pill','capsule','mixture','solution','ointment','cream','injection','dropper','bandage',
  'doctor','nurse','patient','sick','diagnosis','exam','test','screening','treatment','therapy',
  'hospital','clinic','lab','operating','ward','reception','ambulance','inpatient','sanatorium','dispensary',
  'pressure','pulse','temperature','breathing','heartbeat','reflex','reaction','symptom','syndrome','crisis',
  'operation','anesthesia','suture','scar','fracture','dislocation','bruise','burn','frostbite','wound',
  'cardiac','vascular','nervous','muscular','skeletal','dermal','pulmonary','hepatic','renal','cerebral',
  'therapist','surgeon','cardiologist','neurologist','oculist','dentist','pediatrician','gynecologist','urologist','oncologist',
  'allergy','asthma','angina','bronchitis','gastritis','diabetes','stroke','infarction','tumor','inflammation',
  'vitamin','mineral','protein','fat','carbohydrate','calorie','diet','nutrition','metabolism','digestion',
  'skeleton','joint','ligament','tendon','vertebra','rib','skull','pelvis','shoulder','knee',
  'vision','hearing','smell','touch','taste','balance','coordination','memory','attention','consciousness',
  'hygiene','sterilization','disinfection','quarantine','epidemic','pandemic','statistics','prevention','rehabilitation','clinic',
  'electrocardiogram','xray','ultrasound','tomography','endoscopy','biopsy','screening','monitoring','diagnostics','prognosis',
]


const car = [
  'tank','shaft','body','wheel','tire','rim','motor','hood','bumper','lights',
  'door','wing','sill','salon','seat','belts','panel','gauge','speedometer','tachometer',
  'pedal','clutch','brake','gas','gearbox','gear','coupling','differential','drive','driveshaft',
  'suspension','shock','spring','lever','bushing','balljoint','hub','bearing','cvjoint','boot',
  'engine','cylinder','piston','rod','crankshaft','camshaft','valve','injector','spark','coil',
  'radiator','fan','thermostat','pump','hose','coolant','antifreeze','oil','filter','fuelpump',
  'carburetor','injector','throttle','manifold','muffler','catalyst','resonator','exhaust','pipe','flange',
  'battery','alternator','starter','wire','terminal','fuse','relay','sensor','coil','ignition',
  'glass','windshield','side','rear','vent','mirror','wiper','washer','antenna','spoiler',
  'trunk','spare','jack','wrench','cable','hook','hitch','trailer','luggage','mount',
  'gasoline','diesel','fuel','station','pump','tanker','canister','petrol','consumption','mileage',
  'inspection','insurance','license','driver','passenger','navigator','route','gps','map','radar',
  'accident','collision','braking','skid','drift','acceleration','overtaking','turn','traffic','marking',
  'service','repair','replacement','diagnostics','balancing','alignment','toe','painting','polishing','tuning',
  'sedan','hatchback','wagon','coupe','convertible','suv','crossover','minivan','pickup','van',
]

const brand = [
  'lada','uaz','gaz','moskvich','kamaz','zil','vaz','gazelle','niva','volga',
  'toyota','honda','nissan','mazda','suzuki','mitsubishi','subaru','lexus','infiniti','daihatsu',
  'ford','chevrolet','dodge','chrysler','jeep','lincoln','cadillac','buick','pontiac','saturn',
  'bmw','mercedes','audi','volkswagen','porsche','opel','maybach','smart','mini','skoda',
  'renault','peugeot','citroen','bugatti','alpine','dacia','simca','talbot','venturi','matra',
  'ferrari','lamborghini','maserati','alfa','fiat','lancia','abarth','pagani','pininfarina','bertone',
  'hyundai','kia','daewoo','ssangyong','genesis','asia','tico','damas','samsung','renault',
  'tesla','rivian','lucid','fisker','nikola','canoo','bollinger','lordstown','atlis','faraday',
  'volvo','saab','scania','daf','man','iveco','freightliner','kenworth','peterbilt','western',
  'international','mack','heno','faun','setra','neoplan','solaris','yutong','kinglong','byd',
  'yamaha','kawasaki','ducati','aprilia','ktm','husqvarna','gasgas','beta','sherco','tmracing',
  'bentley','morgan','caterham','ariel','noble','aston','martin','lister','tvr','ginetta',
  'rimac','pininfarina','faraday','zenvo','koenigsegg','hennessey','shelby','ssc','saleen','vega',
  'harley','indian','triumph','norton','bsa','royal','enfield','jawa','izh','ural',
  'acura','ram','gmc','holden','saab','seat','suzuki','isuzu','daihatsu','hino',
]

export const WORDS_EN: Word[] = [
  ...common.map((text) => ({ text, category: 'common' as const })),
  ...programming.map((text) => ({ text, category: 'programming' as const })),
  ...medical.map((text) => ({ text, category: 'medical' as const })),
  ...car.map((text) => ({ text, category: 'car' as const })),
  ...brand.map((text) => ({ text, category: 'brand' as const })),
]