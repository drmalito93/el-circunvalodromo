"""Lo que cambia de una region a otra. Se escoge con REGION=norte (la de siempre) o REGION=calera."""
import os
NOMBRE=os.environ.get('REGION','norte')
_C=[(4.8714959,-73.8884017),(4.870799,-73.8794097),(4.84009,-73.80804)]
TABLA=dict(
 norte=dict(hoja='n',origen=(4906500,2104500),via='NOR',de='the Autopista at Sesquilé',a='Alto de la Cuchilla',largo=44050,
  paso=[(5.0530,-73.8147),(5.0550,-73.8040),(5.0543571,-73.7938266),(5.0116632,-73.8102384),(4.9333717,-73.8324089),(4.9149582,-73.8525783),(4.8969729,-73.876935),(4.8758235,-73.8940479)]+_C,
  autopista=True,puentes=[(880,960),(25650,25760),(29705,29765)],alza=[(905,942,3.)],
  sec=[(0,'asfalto_dual',4.4),(1434,'asfalto_liso',3.1),(1720,'asfalto_liso',3.5),(3900,'asfalto_choachi',3.5),(17600,'asfalto_liso',3.5),(18950,'asfalto_choachi',3.5),(30600,'asfalto_liso',3.6),(32450,'asfalto_choachi',3.4)],
  sin_pueblo=1900,cercas=1000,flechas=1500,baranda=[(855,995)],paramo=40300,alto=43380,frailejones=39900,agua=1,sin_cuneta=[(0,17650)],
  lugares=[(330,1,0),(1500,1,1),(1880,1,1),(2250,-1,7),(3990,1,2),(3990,-1,1),(9000,1,6),(9600,-1,6),(13500,1,2),(17350,1,2),(19150,-1,2),(19150,1,3),(25000,1,3),(30350,1,3),(32600,1,4),(32650,-1,3),(39500,1,4),(43300,1,5),(43420,-1,5),(25100,-1,2)],
  avisos=[('SESQUILÉ','Guatavita - Guasca'),('SESQUILÉ','Salida 200 m'),('GUATAVITA','Laguna y embalse'),('GUASCA','Vía Sueva - Gachetá'),('ALTO DE LA CUCHILLA','Páramo'),('ALTO DE LA CUCHILLA','3.360 m s. n. m.'),('EMBALSE DE TOMINÉ','Mirador'),('AUTOPISTA NORTE','Tocancipá - Bogotá')]),
 calera=dict(hoja='c',antes=476,peaje=0,origen=(4899000,2083500),via='LCG',de='the toll at Patios, by La Calera and Guasca,',a='Alto de la Cuchilla',largo=48400,
  paso=[(4.66625,-74.0129),(4.6633926,-74.0106151),(4.715135,-73.9688277),(4.7207877,-73.9663076),(4.8238409,-73.9352936)]+_C,
  autopista=False,puentes=[],alza=[],sec=[(0,'asfalto_choachi',3.9),(8720,'asfalto_choachi',4.0),(10350,'asfalto_choachi',3.7),(23660,'asfalto_choachi',3.5),(34900,'asfalto_liso',3.6),(36290,'asfalto_choachi',3.4)],sin_pueblo=0,cercas=100,flechas=60,baranda=[],paramo=44143,alto=47223,frailejones=43743,agua=1,sin_cuneta=[(10400,23700)],
  lugares=[(420,1,0),(2300,1,1),(3000,-1,4),(5200,1,0),(8300,1,0),(8650,-1,4),(10600,1,2),(10700,-1,4),(12500,-1,0),(17050,1,2),(17120,1,3),(17600,-1,0),(23250,1,2),(23300,1,7),(23900,-1,0),(29000,1,2),(29100,-1,0),(34100,1,2),(36450,1,5),(36500,-1,0),(43350,1,5),(47130,1,6),(47270,-1,6)],
  avisos=[('LA CALERA','Guasca - Sopó'),('EMBALSE SAN RAFAEL','La Calera'),('GUASCA','Sueva - Gachetá'),('SOPÓ','Briceño - Autopista Norte'),('BOGOTÁ','Peaje de Patios'),('ALTO DE LA CUCHILLA','Páramo'),('ALTO DE LA CUCHILLA','3.360 m s. n. m.'),('GUATAVITA','Embalse de Tominé'),('PEAJE PATIOS','Vía Bogotá - La Calera')]),
 septima=dict(hoja='s',origen=(4885500,2085000),via='SEN',de='Calle 92 with Carrera Séptima',a='La Caro',largo=None,paso=[],autopista=False,puentes=[],alza=[],sec=[(0,'asfalto_gris',5)],
  sin_pueblo=0,cercas=100,flechas=0,baranda=[],paramo=10**9,alto=10**9,frailejones=10**9,agua=0,sin_cuneta=[],lugares=[(330,1,3),(2450,1,0),(3300,1,1),(4400,1,6),(8300,1,2),(9950,1,4),(11600,1,3),(16500,1,3),(20500,1,3),(17050,-1,7),(13500,-1,7),(11300,-1,4),(22700,1,7),(25200,1,7),(27500,1,2),(30600,1,7),(31900,1,6),(32900,1,1),(33900,1,0),(35800,1,5)],
  avisos=[('USAQUÉN','Calle 119'),('CALLE 127','Unicentro'),('CALLE 170','Autopista Norte'),('LA CARO','Chía - Zipaquirá'),('CALLE 183','San Antonio'),('CALLE 92','La Calera - Centro'),('CALLE 134','Los Cedros'),('BOGOTÁ','Carrera Séptima')]),
 tocancipa=dict(hoja='t',explanada=((10248.2,-6098.5),(-0.98086,0.19471),-10,33,-1.5,66,2569.45),origen=(4896500,2101500),via='TCN',de='the Autopista Norte at La Caro',a='Sesquilé',largo=None,paso=[],autopista=False,puentes=[],alza=[],sec=[(0,'asfalto_gris',5)],
  # Los avisos van en metros de Q: primero TCN y, desde 35550, TCS, que empieza en Sesquilé.
  sin_pueblo=0,cercas=100,flechas=10**9,baranda=[],paramo=10**9,alto=10**9,frailejones=0,agua=0,sin_cuneta=[],
  lugares=[(1500,1,0),(7100,1,1),(10900,1,2),(12300,1,1),(14100,1,3),(17200,1,3),(19300,1,4),(21400,1,8),(25600,1,9),(29250,1,10),(33100,1,9),(34700,1,11),(36100,1,5),(41000,1,10),(44800,1,3),(48300,1,5),(51118,1,5),(55318,1,7),(57318,1,1),(62618,1,5),(68918,1,6)],
  avisos=[('BRICEÑO','Tocancipá - Tunja'),('SOPÓ','La Calera - Guasca'),('ZIPAQUIRÁ','Briceño - Cajicá'),('TOCANCIPÁ','Gachancipá - Tunja'),('TUNJA','Gachancipá - Chocontá'),('BOGOTÁ','Chía - La Caro'),('LA CARO','Chía - Cajicá'),('BRICEÑO','Sopó - Zipaquirá'),('GACHANCIPÁ','Sesquilé - Tunja'),('SESQUILÉ','Guatavita - Tominé'),('PEAJE EL ROBLE','A 500 metros'),('GUATAVITA','Alto de la Cuchilla'),('PEAJE EL ROBLE','Vía Bogotá - Tunja')]),
 yerbabuena=dict(hoja='y',explanada=((4748.2,1901.5),(-0.98086,0.19471),-10,33,-1.5,66,2569.45),antes=0,peaje=15624,pend=.15,origen=(4891000,2093500),via='YER',de='the Autopista Norte at Castillo Marroquín, by Altos de Yerbabuena,',a='El Salitre',largo=None,
  # OpenStreetMap: pavimentada hasta el alto, destapada con 120 m de placa en la bajada y asfalto desde la via Codito - Sopo.
  paso=[(4.8500,-74.0300),(4.8500,-74.0300),(4.8651,-74.0238),(4.8602384,-73.9919243),(4.8629063,-73.9641103),(4.8355,-73.9348),(4.8238,-73.9350),(4.8229,-73.9300)],
  autopista=True,puentes=[],alza=[(990,1240,3.2)],paso_elevado=(950,1290),
  sec=[(0,'asfalto_dual',5.2),(1650,'asfalto_gris',2.9),(6976,'destapado',2.9),(9986,'cemento_piedra',2.9),(10110,'destapado',2.9),(10624,'asfalto_liso',3.2),(14290,'asfalto_choachi',3.6)],
  su=[(0,'a'),(6976,'dest'),(9986,'cem'),(10110,'dest'),(10624,'a')],
  sin_pueblo=1700,cercas=1720,flechas=1720,baranda=[],paramo=10**9,alto=10**9,frailejones=0,agua=0,sin_cuneta=[(0,1700),(10700,18200)],
  lugares=[(420,1,1),(1330,1,0),(1560,1,0),(1760,-1,5),(1720,1,4),(6900,1,2),(7060,-1,2),(10560,1,4),(10700,-1,0),(14180,1,4),(14420,-1,0),(15500,1,4),(16900,1,4),(17560,1,6),(17300,-1,3)],
  avisos=[('ALTOS DE YERBABUENA','Sopó - La Calera'),('LA CARO','Castillo Marroquín'),('ALTO DE YERBABUENA','3.000 m s. n. m.'),('SOPÓ','Autopista Norte'),('EL SALITRE','La Calera - Guasca'),('AUTOPISTA NORTE','Bogotá - Tunja'),('GUASCA','La Calera'),('PEAJE SOPÓ - SALITRE','Vía La Calera - Sopó')]),
)
R_=TABLA[NOMBRE];E0,N0=R_['origen']
# En calera las estaciones de esta tabla se cuentan desde el peaje; la via empieza antes, del lado de Bogota.
D_=R_.get('antes',0)
if D_:
    for k in('sin_pueblo','cercas','flechas','paramo','alto','frailejones'):R_[k]+=D_
    R_['sec']=[(a+D_ if a else 0,b,c) for a,b,c in R_['sec']];R_['lugares']=[(a+D_,b,c) for a,b,c in R_['lugares']];R_['sin_cuneta']=[(a+D_,b+D_) for a,b in R_['sin_cuneta']]
CARPETA='/circunvalar/%s/'%NOMBRE
