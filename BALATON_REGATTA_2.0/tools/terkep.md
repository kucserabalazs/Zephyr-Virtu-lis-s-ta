# A JÁTÉK TÉRKÉPE – minden fájl legfelső szintű nevei (a közös G osztály tagjai). Formátum: név(paraméterek) = függvény; név = mező/konstans.
## 01-mag.js (1 darab)
fv: canvasTex(w,h,draw,opt), mergeGeoms(list), rodBetween(a,b,r,mat,parent,seg), rodGeom(a,b,r,seg), labelSprite(lines,opt), audioStart(spec), audioStop(), sp3(wp,busName,ref), horn(dur,vol,wp), hapt(v,ms), uiSnd(kind), flap(vol), winch()
mezők: T, THREE, D2R, R2D, TAU, clamp=(v,a,b)=>, lerp=(a,b,k)=>, wrapA=(a)=>, smooth=(k)=>, rand=(()=>, rr=(a,b)=>, W, GM_ON=()=>, BACK_T, BACK_S, std=(o)=>, basic=(o)=>, sprM=(o)=>, mesh=(g,m,parent)=>, M4=(x,y,z,ry,rx,rz,sx,sy,sz)=>, AU

## 02-kornyezet.js (1 darab)
fv: cloudTexture(), makeSky(parent), makePhotoSky(parent,oldSky,water), waveAt(x,z,t), makeWater(parent,opt), shoreTexture(), makeShores(parent)
mezők: SUN, FOTO_EG, WAVES, WIND_DIR

## 03-hajo.js (2 darab)
fv: teakTex(), nonslipTex(), sailTex(o), sailDetail(g,w,h,main), sailWindow(g,w,h,cols,v0,v1,tape), jibTex(o), spinTex(cols), spinArtTex(logo), nameTex(name,col), hullShape(u), hullPoint(u,th,side), hullTex(o), buildHull(o), buildDeck(detail,lng), sailGeom(nu,nv), lodInit(g), lodApply(g,camObj), sailShade(g), makeBoat(o), makeWake(parent,width), makeBuoy(color,h), makeMotorYacht(o), makeCommittee()
mezők: TEXC, HULL, CK, _a, _b, _c, _n, _p, _lodV, _lodC, _lodS

## 04-regatta.js (1 darab)
fv: polar(twaDeg,spin), buildRegatta(), regLabel(st,on), legTarget(st), regTick(dt), regRestart(), regStatus(), regPanel(P), regHud(H)
mezők: KN, REG, BOATS

## 05-vitorlazas.js (1 darab)
fv: buildSail(), tillerFromRay(src), sailTick(dt), drawInstruments(), pointOfSail(twa), sailPanel(P), sailHud(H), makeFerry(), makeGulls(parent)
mezők: SAIL, TWS, WIND_FROM, fwd=(b)=>, _pl, _ray, _hit, PTS, BRG

## 05b-vr-verseny.js (4 darab)
fv: vrCourse(lvl), vrCockpit(boat), vrMatcap(kind), vrBake(root), buildVRace(), buildCourseMarks(env), drawRoundSign(M,exitRel,n,dist), courseTick(dt,tgt,from,isGate,rounding), vrDiffNext(), vrChampLoad(), vrChampSave(), vrChampTable(), vrChampNew(), vrTutTick(dt), vrSetup(lvl), wheelAngleOf(w,p), vrGrab(w,src,key,ray), vrDrag(w,src), fistNew(h,x,ax,az), fistShift(G,d), fistAgo(G,sec), fistTrack(G,x,fresh,dt), fistMoved(G,min), fistRough(G), fistTakeover(O,M), wheelRelease(h), vrRelease(), vrGripHand(w,key,b), heelCs(awa), heelEq(awa,aws), vrHydR(v), vrRIconBuild(i), vrRIconTick(gateNow,dl), vrMarkO(i), vrRoundCheck(o,i), vrTackState(o), vrAstern(a,b), vrHullGap(a,b), vrRule(a,b), vrGiveWay(a,o), vrVoxLoad(), vrHail(txt), vrTick(dt), finL(), finMid(), lineSide(o), vrFoulInfo(bad,other,n), vrFoulMe(r,n), vrFoulRiv(r,n), vrFoulDom(show), vrFoulBoard(pos), inGate(o), crossLine(o), vrSfx(dt,aws), vrSlam(), vrApplause(sec), cbHorn(d,v), vrTick2(strong), beep(), vrRivalTick(r,dt), vrFinish(), vrPlace(), vrLegPath(A,B,wf), vrHint(S,tg,dT,relT,gate,finNow), vrChartOld(), vrInstruments(), vrPanel(P), vrSteerMode(), vrSigns(), vrSeat(), vrWrist(), vrHud(H)
mezők: VRR, VR_SC, VR_RIV, VR_TPL, vrRng=(seed)=>, vfwd=(b)=>, VRB, VR_DIFF, vrDiff=()=>, VR_TUT, _wv, _wc, _tz, _ty, _wb, FIST, fistA=(dt,fc)=>, WA_MAX, HEEL_KR, vrWave=(x,z)=>, VR_HYD, VR_SPD, vrStb=(b)=>, VR_RRS, VR_R14, vrNm=(o)=>, vrTwa=(o)=>, VR_VOX, _qI, mmss=(t)=>

## 05bz-csalad.js (3 darab)
fv: 
mezők: amp, m, curve, segs, radial, g, pos, n, aT, aPhase, aLen, len, phase, frames, tipW, flat, pts, p, dir, steps, step, out, R, sc, group, col, geos, capMat, hairMat, cap=(thetaMax,front=.32,k=1.0,back=null)=>, front, k, back, add=(pts,w,o={})=>, o, hairline=(ph)=>, S, c, dark, light, lg, t, sh, geo, poly, distEdge=(x,y)=>, maxd, N, L, sway, ymin, ymax, me, fr

## 05c-verseny-hajok.js (3 darab)
fv: boatCls(id), hullMaskSet(mat,groups), softSail(o), dinghySailTex(o), zephyrVestTex(), famStd(root), bananaHat(head), famFreeze(c,keepHead), makeFamPerson(o), makePerson(o), posePerson(g,dt,o), dinghyHull(o), dinghyRudder(H,o), makeFinn(o), make420(o), makeRaft(o), makeFlamingo(o), makeClassBoat(id,o)
mezők: JOLLE_L, BOATCLS, BOAT_ORDER, bsst2=(a,b,x)=>, _hmP, _hmF, SKIN, HAIR, _zvTex, famN, tabLerp=(T2,x)=>

## 05d-verseny-bovites.js (1 darab)
fv: vrProfile(), vrProfileSave(p), vrClsId(), vrCs(), vrClassPre(), vrRivalModel(o,i), vrClassBuild(), vrClassTick(dt), vrHeelView(), vrClsSpd(twa), vrStartPlace(C), vrRivalPreTarget(r), vrLavGen(C), vrLavK(x,z), vrLavTick(dt), vrYachtCrew(g,n,seed), vrSpectBuild(env), vrSpectPlace(C), vrSpectGap(o,q), vrSpeak(txt), vrSpectHit(q,who), vrSpectTick(dt), vrLegSpeed(twaDeg,C), vrIdealTime(C), vrLimitSet(C), vrRemain(o), vrSkip(), vrExtTick(dt)
mezők: _sv, _rq, _rp, _rz, VR_SHOUT

## 05e-verseny-tajekoztato.js (1 darab)
fv: uiRR(g,x,y,w,h,r), uiFit(g,txt,max,fs,wt), uiWrap(g,txt,x,y,max,lh,maxLines), uiBoard(o), uiCloseAll(), uiTickAll(dt), uiImg(src), uiLite(hex,k), uiEmo(t), uiIcon(g,k,cx,cy,s,col), uiPanorama(g,x,y,w,h), uiFrame(B,g,title,sub), uiCard(g,x,y,w,h,o), uiH(g,t,x,y,ic,mw), uiChip(g,x,y,w,h,txt,col,on), vrSeriesLoad(), vrSeriesSave(), vrSeriesAdd(), vrSeriesTable(ser), vrTrophies(), vrTrophyAward(tab), uiCup(g,x,y,s,place), vrCourseLegs(C), drawCoursePlan(g,C,x,y,w,h,t), drawCourse3D(g,C,x,y,w,h,t), vrBriefOpen(), vrLimitSetC(C), vrBriefClose(), vrBriefTick(dt), drawBrief(B,g), drawSeries(B,g,ser,fin), vrToHarbor()
mezők: UIB, UIF, UIBG, UI_EMO

## 05f-verseny-kikoto.js (1 darab)
fv: buildHarbor(), hbDecor(env), hbAmbience(dt), hbTick(dt), hbPanel(P), hbHud(H), hbGo(tut,lvl,force,night), hbNearBoat(o), hbTurn(a), hbStep(dir), hbStick(ax,ay), hbWrist(), hbPreview(id), hbMenu(), hbBoard(page), hbDraw(B,g), hbDrawProfile(B,g), hbPhoto(), hbRebuildBoats(), hbDrawTrophy(B,g)
mezők: HB, KB_ROWS

## 05g-verseny-halozat.js (1 darab)
fv: netId(), netEnabled(), netStart(), netStop(), netPost(m), netActive(), netKnownSave(p), netRecv(m), vrNetTick(dt), netGroupSend(mem,priv), netGroupStart(m,self), vrNetSetup0(ST), vrNetSetup(ST), netState(m), vrNetRemoteTick(r,dt), vrNetLeaveRace(), netInvShow(), hbDrawNet(B,g)
mezők: NET

## 05h-verseny-ejszaka.js (1 darab)
fv: vrNightPref(), vrIsNight(lvl), glowTex(), glowSprite(col,sz), vrNightBuild(), vrNightShore(), vrNightTint(on), vrNightSet(on,C), vrNightTick(dt)
mezők: NGT, NIGHT_TINT, _cw, _lw, _lc

## 05i-balaton-adat.js (3 darab)
fv: 
mezők: BAL_M, BAL_HB, BAL_CB

## 05j-verseny-balaton.js (2 darab)
fv: balXY(lat,lon), balLL(x,z), balData(), balInLake(x,z), balHgt(x,z), balPeaks(), balPeakAt(x,z), balCls(x,z), balComp(d), balHash(a,b), balShorePt2(lat,lon), balShorePt(lat,lon), vrVenue(lvl), balHarborCentre(), vrShoresBuild(far), vrWet(x,z), vrShoresSet(C,venue), balVertY(cx,cz,an,r), balGround(wx,wz), balGroundMin(wx,wz,rad), balPlace(cx,cz,x,z,y), balHazeK(d), balTerrain(G,cx,cz,o), balMat(), balMatL(), balBake(parts,hz,mat,G), balPut(L,cx,cz,wx,wz,gy,sc), balTowns(G,cx,cz,NL,NS,venue), glowSpriteW(col,sz), balLandmarks(G,cx,cz,NL), balTrees(G,cx,cz,Rm), stmBasin(lat,lon), stmStations(), stmFetch(), stmFromWind(tws), stmLevels(C,venue), stmWind(C,venue), stmBuild(G,cx,cz,venue), stmPeriods(), stmTick(dt,night), stmText(short), balMapImg(), drawBalMap(g,x,y,w,h,o)
mezők: BAL_O, BAL_KX, BAL_KY, BAL, bsst=(a,b,x)=>, BAL_PEAKS, BAL_CURV, BAL_TOWNS, BAL_HARBORS, VENUES, BAL_HAZE, BM4=(x,y,z,ry,s)=>, BAL_LM, _bglT, STM, STM_L1, STM_L2, STM_BN, STM_ST, STM_MID, BMAP

## 05k-verseny-optim.js (1 darab)
fv: msSig(o), msNSig(o), msOk(o), msStart(root,delay), msSnap(), msReset(), msDissolve(G), msTick(dt), msKey(o), msMerge(list,stat)
mezők: MS

## 05l-verseny-gombok.js (1 darab)
fv: vrBtnTex(label,sub,col,tw), vrPodBtns(parent,w,y,z,hk), vrBtnTick(dt), vrPause(on), vrPauseBoard(on), vrPauseToggle(), vrResumeCal(), vrPausedTick(dt), vrCalibrate(), vrCalApply(), vrRaceMenu(on), vrRecSail(OS), vrRecTick(dt), vrReplay(on), vrRepCam(P,S,dt), vrReplayTick(dt)
mezők: VBTN, _YAX, REC_OWN, REC_RIV, REP_CAMS

## 05m-fiok.js (1 darab)
fv: acctInit(), acctApi(r,body), acctSet(tok,fiok), acctRedraw(), acctLocalOnly(email,nev), acctRegister(email,nev,pw), acctLogin(email,pw), acctVerify(code), acctLogout(), acctPull(adat), acctPack(), acctSync(), acctSyncNow(), acctLogRace(row), acctStatus()
mezők: ACCT, ACCT_KEYS

## 05n-bsvr-menu.js (1 darab)
fv: wzLoad(), wzSave(), wzBuild(root), wzModel(id), wzShow(on), wzGo(step), wzTick(dt), wzFrame(B,g,step,title,sub), wzPanel(g,x,y,w,h,on), wzRow(B,g,y,label,opts,cur,set,note), wzDraw(B,g), drawPreBrief(B,g,C,ven,night,x,y,plan), vrLimitOf(C), wzNight(lvl), wzPlan(), wzApply(), wzStart(), wzStartTut(), vrPreBrief(lvl), hbWalk(on), hbTpSurf(env,x,z,w,d,y,pad), hbDrawWalk(B,g), wzDrawAcct(B,g), wzField(B,g,x,y,w,label,val,on,fn), wzKbd(B,g,y0)
mezők: WZ_STEPS, AK, AK_ROWS

## 05na-fotok.js (1 darab)
fv: 
mezők: FOTO

## 05o-oktatas.js (2 darab)
fv: sWater(g,t), sBoat(g,x,y,a,col,boom,s,flap), sWind(g,x,y,a,t,lab), sBuoy(g,x,y,n,t), sAlong(P,u), sCurve(pts,n), sPart(P,u), sBubble(g,x,y,txt,col), sSwim(g,x,y,t,s), sRing(g,x,y,s), sMan(g,P,col,skin), schoolBuild(env), roomOut(), roomLessons(id), roomStaticTex(h), roomsBuild(env), figMake(k,full), figDrop(f), roomFigs(R,on), figSit(f,seatY), roomDraw(R), bookDraw(R), bookClick(R,hh), bookFlip(R,dir), vHash(s), vManifest(), vFile(id,txt), vBuf(url), vSynth(txt,R,durHint), roomHush(), vPlay(R,buf), roomGreet(R), roomPre(R), roomSpeak(R), roomGo(R,i,start), roomPause(R), roomSit(R), roomStand(), roomBar(), roomLB(R), roomDock(B), schoolLeave(toCourse), hbSchool(), roomEnter(R), roomExit(R), roomAt(p), schoolTick(dt)
mezők: SCH_BOX, SN, SR, SS, SG, SW, SGR, kL=(g,pts,col,w,dash,off)=>, kT=(g,s,x,y,sz,col,al,wt)=>, sCirc=(g,x,y,r,fill,stroke,w)=>, kEase=(u)=>, cl01, kSeg, lerpP=(A,B,k)=>, LIE, SIDE, LESSONS, SCH, ROOMS, SEC_C, TEACH_N, GREET, roomDur=(R,i)=>, BOOK_L, BOOK_R, BOOK_N, VOX, VMAN, vText=(L)=>

## 05p-kikoto-part.js (1 darab)
fv: landTerr(x,z), landShore(x), landY(x,z), landGrassK(x,z), harborLand(env), LAND_NEAR(x,z,m), LAND_NOGRASS(x,z), landWalkY(x,z)
mezők: LAND, LAND_T, landPromZ=(x)=>

## 05q-hazak.js (2 darab)
fv: icsFlag(g,f,w,h), houseFlag(G,h,x,y,z,H), houseSign(h), houseLantern(G,x,y,z), cabinBuild(G,o), houseFound(G,B,F), houseSteps(G,x,z,F,dirZ), housesBuild(env), houseFloor(h), houseOne(G,h), poster(G,lines,col,x,y,z,ry,w), shelf(G,x,y,z,ry,w,mat), firstAidProps(G,h,C), natureProps(G,h,C), knotProps(G,h,C), zvTex(n), zVest(parent,kind,w,hh,R,x,y,z,ry), zMannequin(parent,kind,x,z,F,ry), vestProps(G,h,C), stormProps(G,h,C), stormTower(G,h,C), csardaBuild(G,h), lighthouseBuild(G,h), housePaths(env), harborMap(env), hzInnerSplit(), hzInnerTick(), houseTick(dt)
mezők: HOUSES, HOUSES_FOOT, HZ, xMid=(B)=>, zMid=(B)=>, ZV_IMG

## 05qa-izek-belso.js (1 darab)
fv: izekBelso(G,h)
mezők: 

## 05qb-termeszet-belso.js (1 darab)
fv: termeszetBelso(G,h,C)
mezők: 

## 05r-leckek.js (1 darab)
fv: 
mezők: dBg=(g,c0,c1)=>, dSun=(g,x,y,r,t)=>, dCloud=(g,x,y,s,col)=>, dFish=(g,x,y,s,col,dir,t)=>, dRope=(g,P,u,col)=>, dBowl=(g,x,y,soup,steam,t)=>, dBottle=(g,x,y,col,lab,h)=>, dZVest=(g,x,y,s,col,life)=>, SAY_FIN=(n)=>, LX_ELS, LX

## 05s-mozgas.js (1 darab)
fv: locCfg(), locSet(k,v), locActive(), locFloor(x,z), locDoor(h), locDoorOk(h,x,z), locWallD(p,B), locBlocked(p,q), locHeadOff(), locP(), locJump(x,z), locMove(dx,dz), locTurn(a,smooth), locCamObj(), locBlink(ms), locVig(target,dt), locFxTick(dt), locAimObj(), locAimHide(), locAim(S0,key), locAimGo(), locHoverRing(), locRight(ax,ay,S0,dt), locHands(), locKeysInit(), locJoy(), locHelp(force), locHelpClose(), locMenu(), locTick(dt)
mezők: LOC, locIn=(p,B,m)=>, _lm4, _lv, _locKeysOn

## 05t-rajt.js (1 darab)
fv: hbStation(env), hbStationTick(dt), hbToStation(), hbStationGo()
mezők: STN

## 05u-kikoto-diszlet.js (1 darab)
fv: hbPolish(env), F_STN()
mezők: 

## 05v-felhok-haza.js (2 darab)
fv: cldRnd(seed), cPuff(g,x,y,r,c0,c1,c2,k), cSoft(g,x,y,rx,ry,rgb,a), cShadeV(g,w,y0,y1,col), cShadeH(g,x0,x1,h,col), cCut(g,w,y), cTurrets(rnd,cx,base,hw,top,nT,rB), cTbTower(rnd,cx,base,hw,top,rB), cBody(g,rnd,P,o), cldPaint(kind,w,h,seed), vhBg(key,paint), vhSky(g,c0,c1,y1), vhSun(g,x,y,r,a), vhLake(g,y0,mood), vhShore(g,y0,dark), vhSail(g,x,y,s,heel,col), vhLamp(g,x,y,s,t,per,lab), vhBolt(g,x0,y0,y1,seed,a), vhRain(g,x0,x1,y0,y1,t,k,ang), vhSpray(g,x0,x1,ySurf,hgt,t,dens,dir), vhWaves(g,y,amp,t,col,col2,sp), vhBadge(g,x,y,lvl,txt,w), vhSwimmer(g,x,y,s,t,face), vhArrow(g,x0,y0,x1,y1,col,w), vhTag(g,s,x,y,sz,col,bg,al), vhCloud(g,kind,x,y,w,h,seed,a), vhBaro(g,cx,cy,R,hpa,ref), vhBaroCurve(u), chPlane(G,tex,w,h,x,y,z,ry), chFramed(G,tex,w,h,x,y,z,ry,frameCol), chGauge(G,tex,r,x,y,z,ry), chBaroTex(hpa,ref), chThermoTex(kind), chAtlasTex(), chBeaufortTex(), chMapDraw(g,t), chLightningTex(), chSprayTex(), chRoseTex(), chCloudGeo(n,sx,sy,seed), cloudHouseBuild(G,h,C), cloudHouseTick(dt)
mezők: CLD, CLD_SOFT, CLD_W, CLD_P, VH, VH_SKY=(g)=>, LX_VIH, CH

## 05w-csomozohaz.js (1 darab)
fv: knCurve(P,n), knReef(granny), knPrep(K), knDraw(g,K,cx,cy,s,u,mode), knFit(K,x,y,w,h), knBg(g,title), khRopeTex(col), khTube(P,r,col,parent,seg,closed), khKnot(K,parent,x,y,sc,colOver), khTurks(R,H,p,q,r,col,parent), khMonkey(R,r,col,parent), knotHouseBuild(G,h,C), knotHouseTick(dt)
mezők: KNOT, knMap=(P,f)=>, CLOVE, BOWL_SMALL, BOWL_END, KN_COL, knU=(t,per)=>, LX_CSO, KH

## 05x-verseny-viz.js (1 darab)
fv: rwWaves(tws,wdirTo,seed), rwHeight(x,z,t), rwSlope(x,z,t), rwRipTex(), rwFieldInit(C,seed), rwFieldDraw(t), rwFieldAt(x,z), rwWindAt(x,z), makeRaceWater(parent,opt), rwSync(mat), rwRaceInit(C), rwUpdate(dt), rwWake(parent,width), rwSprayTex(), rwSprayBuild(parent), rwSprayEmit(P,x,y,z,vx,vy,vz,size,grow,kind,alpha,life,hx,hz,hb,hv), rwSprayFlush(P), rwSprayTick(dt)
mezők: RW, RW_G

## 05y-verseny-muszer.js (1 darab)
fv: muFit(g,txt,maxW,px,w), muPill(g,x,y,w,h,r,fill,stroke,lw), vrChart()
mezők: MU

## 05z-verseny-reszletek.js (1 darab)
fv: vrHairTex(), vrHairBuild(hg,style,color), vrBuoyShade(hex,k), vrBuoyTex(col,label,ring), vrBuoyWashTex(), vrRaceBuoy(kind,num,H,opt), vrBuoyWind(g,wf), rwHullP(id), rwHullMotion(st,x,z,b,L,B,dt,P), rwFloatHull(o,L,B,dt,P), rwFloatOne(o,L,B,kT,rate,dt,lean), rwFloatTick(dt), rwDrape(m,off)
mezők: _hb, _hs, _hf, _ht, _hu, _hd, _hq, HM_HEAVY, HM_LIGHT, HM_RAFT, HM_FLOAT

## 05za-verseny-vihar.js (1 darab)
fv: stNoiseTex(), vrStormBuild(), stBoltShape(B,a0,eTop,eBot,wk), vrStormSet(on,C), stStormTex(cells,lx,lvl), stThunder(delay,pan,gain,crack), vrStormTick(dt,U), vrNavReflTick(), vrNightDefLights(on)
mezők: STORM, ST_VS, _stv, _stq, _stf, _str, _nrP, _nrC, _nrCol

## 05zb-uj-palyak.js (1 darab)
fv: vrIsNew(lvl), vrVenueNew(lvl), vrCourseNew(lvl), vrMarksPrep(C), vrMkHow(m), vrMkName(m,i), vrGateCheck(o,i,m), lmShade(geo,col), lmGoldMat(), lmGoldNightMat()
mezők: VENUES2, VR_NEW, VR_NEW_IDS, _lmGold, _lmGoldN

## 05zc-kekszalag.js (1 darab)
fv: kekVenue(si), kekLegT(si,wf,kn), kekWinds(), kekWind(si), kekWindRaw(si), kekCourse(si), kekGradK(x,z), kekBegin(lvl), kekEnd(), kekPreSetup(lvl), kekSetupHook(C), kekGapPos(g,C,lat), kekStageDone(), kekNext(), kekRank(), kekTick(dt), kekBoard(on), kekFleetBuild(), kekFleetPlace(C,si), kekFleetTick(dt), kekFleetDraw(), kekTod(tod), kekSkyBuild(), kekSkyVals(k), kekSkySet(mode), kekDefLights(k), kekSkyEnforce(), kekSkyReset(), kekTint(k), drawKekBrief(B,g,x,y,fun,cur), kekMapDraw(g,x,y,w,h,t)
mezők: KEK_ST, KEK, KEK_GW, kekIs=(lvl)=>, KEK_IDEAL, kekEffKn=(w)=>, kekHms=(t)=>, KEK_HULL, KEK_NAMES, _km, _kq, _kp, _ks, _ke, _km2, _kc, KEK_SUN, KEK_TODN

## 05zd-kalibralas.js (1 darab)
fv: calHead(), calActive(), vrSeatDrop(), vrSeatLift(), calPosture(), vrRootPlace(dt), vrCalStart(why), vrCalBegin(), vrCalRestore(), calSession(), vrCalEnd(ok), calCapture(h), vrCalTick(dt), vrCalBoard(on), calDraw(B,g)
mezők: CAL_STILL, CAL_VERIFY, CAL_OK, CAL_MAXW, CAL_RETRY, CALS, CAL_V, CAL_W, CAL_TOL, CAL_TOLA, CAL_TOLY, CAL_SIT, CAL_EYE_ST, calM=(v)=>

## 07-vezerlo.js (1 darab)
fv: addLights(sunDir,soft), faceYaw(target), makePanel(), placePill(), placePanel(fresh), makeHud(), pick2D(e), on2DMove(e), on2DDown(e), on2DUp(e), onKey(e,v), lodBuild(fn), finishOpen(), fovAdapt(dt)
mezők: PW, PH, P2, ray2, ndc, kd=(e)=>, ku, saved
